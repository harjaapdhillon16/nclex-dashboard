"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { exams, questions } from "@/lib/db/schema";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/security";
import { aiEnabled } from "@/lib/ai";
import { langName, rebuild, translateQuestion, walk, type QuestionTranslation, type Translations } from "@/lib/translate";

const MAX_BATCH = 10;

/** AI-translates the ticked questions (missing or outdated) into one language. */
export async function bulkTranslateAction(formData: FormData) {
  const user = await requirePermission("translations", "add");
  const lang = String(formData.get("lang") ?? "");
  const back = String(formData.get("back") ?? "/admin/translations");
  const ids = formData.getAll("qid").map(Number).filter(Boolean).slice(0, MAX_BATCH);
  const sep = back.includes("?") ? "&" : "?";
  if (!lang || !ids.length) redirect(`${back}${sep}msg=none`);
  if (!aiEnabled()) redirect(`${back}${sep}msg=noai`);
  const rows = await db.select().from(questions).where(inArray(questions.id, ids));
  const examRows = await db.select({ id: exams.id, name: exams.name }).from(exams);
  const examName = new Map(examRows.map((e) => [e.id, e.name]));
  let ok = 0;
  let failed = 0;
  // Small batches in parallel keep the request inside the Worker time limit.
  for (let i = 0; i < rows.length; i += 5) {
    const part = await Promise.all(rows.slice(i, i + 5).map((q) => translateQuestion(q, [langName(lang)], examName.get(q.examId) ?? "nursing exam")));
    for (const r of part) {
      ok += r.done.length;
      failed += r.failed.length;
    }
  }
  await audit(user.id, "translation.bulk", "question", ids.join(","), { lang, ok, failed });
  revalidatePath("/admin/translations");
  redirect(`${back}${sep}msg=done&ok=${ok}&failed=${failed}`);
}

/** Saves a hand-edited translation and marks it reviewed. */
export async function saveTranslationAction(formData: FormData) {
  const user = await requirePermission("translations", "edit");
  const id = Number(formData.get("id"));
  const lang = String(formData.get("lang") ?? "");
  const [q] = await db.select().from(questions).where(eq(questions.id, id)).limit(1);
  if (!q || !lang) redirect("/admin/translations");
  const field = (k: string) => String(formData.get(`f:${k}`) ?? "");
  const contentPaths: Record<string, string> = {};
  walk(q.content, "content", contentPaths);
  const contentMap: Record<string, string> = {};
  for (const k of Object.keys(contentPaths)) contentMap[k] = field(k) || contentPaths[k]!;
  const oePaths: Record<string, string> = {};
  walk(q.optionExplanations ?? {}, "oe", oePaths);
  const oeMap: Record<string, string> = {};
  for (const k of Object.keys(oePaths)) oeMap[k] = field(k) || oePaths[k]!;
  const extras = (q.extras ?? {}) as Record<string, unknown>;
  const prev = ((extras.translations as Translations) ?? {})[lang];
  const tExtras: Record<string, string> = {};
  for (const [k, v] of Object.entries(extras)) if (k !== "translations" && typeof v === "string" && v.trim()) tExtras[k] = field(`extras.${k}`) || v;
  const approve = formData.get("approve") === "on";
  const t: QuestionTranslation = {
    language: prev?.language ?? langName(lang),
    stem: field("stem") || q.stem,
    scenario: q.scenario ? field("scenario") || q.scenario : null,
    rationale: field("rationale") || q.rationale,
    content: rebuild(q.content, "content", contentMap),
    optionExplanations: q.optionExplanations ? (rebuild(q.optionExplanations, "oe", oeMap) as Record<string, string>) : null,
    extras: tExtras,
    at: new Date().toISOString(),
    sourceVersion: q.version,
    status: approve ? "reviewed" : "machine",
    reviewedBy: approve ? user.id : undefined,
    reviewedAt: approve ? new Date().toISOString() : undefined,
  };
  const [fresh] = await db.select({ extras: questions.extras }).from(questions).where(eq(questions.id, id)).limit(1);
  const cur = (fresh?.extras ?? {}) as Record<string, unknown>;
  await db.update(questions).set({ extras: { ...cur, translations: { ...((cur.translations as Translations) ?? {}), [lang]: t } } }).where(eq(questions.id, id));
  await audit(user.id, approve ? "translation.review" : "translation.edit", "question", id, { lang });
  revalidatePath("/admin/translations");
  redirect(`/admin/translations/${id}?lang=${lang}&saved=1`);
}

/** Marks a translation as checked without editing it. */
export async function markReviewedAction(formData: FormData) {
  const user = await requirePermission("translations", "approve");
  const id = Number(formData.get("id"));
  const lang = String(formData.get("lang") ?? "");
  const back = String(formData.get("back") ?? "/admin/translations");
  const [q] = await db.select().from(questions).where(eq(questions.id, id)).limit(1);
  const cur = (q?.extras ?? {}) as Record<string, unknown>;
  const all = (cur.translations as Translations) ?? {};
  if (q && all[lang]) {
    all[lang] = { ...all[lang]!, status: "reviewed", reviewedBy: user.id, reviewedAt: new Date().toISOString(), sourceVersion: q.version };
    await db.update(questions).set({ extras: { ...cur, translations: all } }).where(eq(questions.id, id));
    await audit(user.id, "translation.review", "question", id, { lang });
  }
  revalidatePath("/admin/translations");
  redirect(back);
}
