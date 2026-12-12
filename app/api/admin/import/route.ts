import { NextResponse } from "next/server";
import { and, eq, inArray } from "drizzle-orm";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { db } from "@/lib/db";
import { exams, questions } from "@/lib/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { contentHash, importQuestions, validateQuestion } from "@/lib/seed/importer";
import { rowToQuestion } from "@/lib/import-rows";

const MAX_ROWS = 2000;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || !(await can(user, "import", "add"))) return NextResponse.json({ error: "You do not have permission to import." }, { status: 403 });

  try {
    const formData = await request.formData();
    const examSlug = String(formData.get("examSlug") ?? "nclex-rn");
    const dryRun = formData.get("dryRun") === "on" || formData.get("dryRun") === "true";
    const file = formData.get("file") as File | null;
    const rawJson = String(formData.get("rawJson") ?? "").trim();
    const [exam] = await db.select().from(exams).where(eq(exams.slug, examSlug)).limit(1);
    if (!exam) return NextResponse.json({ error: "Unknown examination course" }, { status: 400 });

    let rawRows: Record<string, unknown>[] = [];
    if (rawJson) {
      const parsed = JSON.parse(rawJson);
      rawRows = Array.isArray(parsed) ? parsed : [parsed];
    } else if (file && file.size) {
      const name = file.name.toLowerCase();
      if (name.endsWith(".json")) {
        const parsed = JSON.parse(await file.text());
        rawRows = Array.isArray(parsed) ? parsed : [parsed];
      } else if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
        const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
        // Use the "Questions" sheet when present (our template), else the first sheet.
        const sheet = wb.Sheets["Questions"] ?? wb.Sheets[wb.SheetNames[0]!];
        rawRows = sheet ? (XLSX.utils.sheet_to_json(sheet, { defval: "" }) as Record<string, unknown>[]) : [];
      } else {
        rawRows = Papa.parse<Record<string, unknown>>(await file.text(), { header: true, skipEmptyLines: true }).data;
      }
    } else {
      return NextResponse.json({ error: "Choose a file or paste JSON." }, { status: 400 });
    }
    // Template example rows are marked and skipped.
    rawRows = rawRows.filter((r) => String(r.example ?? "").toLowerCase() !== "yes");
    if (rawRows.length > MAX_ROWS) return NextResponse.json({ error: `Up to ${MAX_ROWS} rows per file. Split the file and try again.` }, { status: 400 });

    const candidates = rawRows.map((r) => rowToQuestion(r, exam.slug));

    if (dryRun) {
      const invalid: { index: number; reason: string }[] = [];
      const ok: number[] = [];
      candidates.forEach((q, i) => {
        const errs = validateQuestion(q);
        if (errs.length) invalid.push({ index: i, reason: errs.join("; ") });
        else ok.push(i);
      });
      const hashes = ok.map((i) => contentHash(candidates[i]!));
      const seen = hashes.length ? new Set((await db.select({ h: questions.contentHash }).from(questions).where(and(eq(questions.examId, exam.id), inArray(questions.contentHash, hashes)))).map((r) => r.h)) : new Set();
      const inFile = new Set<string>();
      let duplicates = 0;
      for (const h of hashes) {
        if (seen.has(h) || inFile.has(h)) duplicates++;
        inFile.add(h);
      }
      const types: Record<string, number> = {};
      for (const i of ok) types[candidates[i]!.type] = (types[candidates[i]!.type] ?? 0) + 1;
      return NextResponse.json({ dryRun: true, totalRows: candidates.length, created: ok.length - duplicates, duplicates, invalid, types });
    }

    const report = await importQuestions(exam, candidates, { status: "draft", source: "import", createdBy: user.id });
    return NextResponse.json({
      totalRows: candidates.length,
      created: report.created,
      duplicates: report.duplicates,
      invalid: report.invalid.map((x) => ({ index: x.index, reason: x.errors.join("; ") })),
    });
  } catch (e) {
    return NextResponse.json({ error: `Could not read the file: ${(e as Error).message}` }, { status: 400 });
  }
}
