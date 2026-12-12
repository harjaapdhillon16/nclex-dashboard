import * as XLSX from "xlsx";
import { and, asc, eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, taxonomy } from "@/lib/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { DIFFICULTIES, QUESTION_TYPE_LABELS, type QuestionType } from "@/lib/questions/types";
import { IMPORT_COLUMNS, TEMPLATE_ROWS, TEMPLATE_TYPES } from "@/lib/import-rows";

const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

/** Import templates: ?type=mcq|…|all &format=xlsx|csv|json &exam=slug (adds the course's valid units, subjects and topics). */
export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!(await can(user, "import", "view"))) return new Response("Forbidden", { status: 403 });
  const url = new URL(req.url);
  const type = url.searchParams.get("type") ?? "all";
  const format = url.searchParams.get("format") ?? "xlsx";
  const types = type === "all" ? TEMPLATE_TYPES : TEMPLATE_TYPES.filter((t) => t === type);
  const rows = types.map((t) => ({ example: "yes", ...TEMPLATE_ROWS[t] }));
  const name = `import-template-${type}`;

  if (format === "json") {
    return new Response(JSON.stringify(rows.map(({ example: _e, ...r }) => { void _e; return r; }), null, 2), { headers: { "content-type": "application/json", "content-disposition": `attachment; filename="${name}.json"` } });
  }
  const cols = ["example", ...IMPORT_COLUMNS];
  if (format === "csv") {
    const lines = [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell((r as Record<string, string>)[c])).join(","))];
    return new Response(lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${name}.csv"` } });
  }

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows, { header: cols }), "Questions");
  const help = [
    ["How to use this template"],
    ["1. Add your questions as new rows on the Questions sheet. Rows with example = yes are skipped, so you can keep or delete them."],
    ["2. type: one of the codes in the Formats list below. difficulty: easy, moderate, difficult, advanced or challenge."],
    ["3. Options go in optA…optH. correct: the letter (c), several letters for select-all (a,c,d), true/false, a number for calculations, or the order (b,a,c,d)."],
    ["4. explanationA…H are optional per-option explanations. tags: comma-separated."],
    ["5. Matrix, cloze, bow-tie, hotspot and drag-and-drop use contentJson and answerJson. Copy the example row and change the text."],
    ["6. Upload on Admin → Import & export. Tick “Check only” first to see problems without importing. Everything imports as a draft."],
    [],
    ["Formats", "Code"],
    ...TEMPLATE_TYPES.map((t) => [QUESTION_TYPE_LABELS[t as QuestionType], t]),
    [],
    ["Difficulty"],
    ...DIFFICULTIES.map((d) => [d]),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(help), "Instructions");
  const slug = url.searchParams.get("exam");
  const [exam] = slug ? await db.select({ id: exams.id }).from(exams).where(eq(exams.slug, slug)).limit(1) : [];
  if (exam) {
    const tax = await db.select({ kind: taxonomy.kind, name: taxonomy.name }).from(taxonomy).where(and(eq(taxonomy.examId, exam.id), inArray(taxonomy.kind, ["category", "subject", "system", "topic"]))).orderBy(asc(taxonomy.kind), asc(taxonomy.name));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(tax.map((t) => ({ column: t.kind, value: t.name }))), "Valid names");
  }
  const buf = XLSX.write(wb, { type: "array", bookType: "xlsx" }) as ArrayBuffer;
  return new Response(buf, { headers: { "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "content-disposition": `attachment; filename="${name}.xlsx"` } });
}
