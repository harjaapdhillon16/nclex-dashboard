"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { examPapers, questions, type PaperRule } from "@/lib/db/schema";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/security";

const at = (v: FormDataEntryValue | null) => (String(v ?? "").trim() ? new Date(String(v)) : null);
const num = (v: FormDataEntryValue | null) => (String(v ?? "").trim() === "" ? null : Number(v));
const done = (id: number, hash = "") => {
  revalidatePath("/admin/papers");
  revalidatePath(`/admin/papers/${id}`);
  revalidatePath("/", "layout");
  redirect(`/admin/papers/${id}?saved=1${hash}`);
};
async function load(id: number) {
  const [p] = await db.select().from(examPapers).where(eq(examPapers.id, id)).limit(1);
  if (!p) redirect("/admin/papers");
  return p;
}

export async function createPaperAction(formData: FormData) {
  const user = await requirePermission("exams", "add");
  const title = String(formData.get("title") ?? "").trim();
  const examId = Number(formData.get("examId"));
  if (!title || !examId) redirect("/admin/papers?error=required");
  const [row] = await db.insert(examPapers).values({ title, examId, createdBy: user.id, timeLimitMin: 60 }).returning({ id: examPapers.id });
  await audit(user.id, "paper.create", "exam_paper", row.id, { title });
  redirect(`/admin/papers/${row.id}`);
}

export async function savePaperSettingsAction(formData: FormData) {
  const user = await requirePermission("exams", "edit");
  const id = Number(formData.get("id"));
  const p = await load(id);
  const showResults = ["immediately", "after_close", "never"].includes(String(formData.get("showResults"))) ? String(formData.get("showResults")) : "immediately";
  let mode = ["exam", "timed", "tutor"].includes(String(formData.get("mode"))) ? String(formData.get("mode")) : "exam";
  if (showResults !== "immediately" && mode === "tutor") mode = "exam"; // tutor mode reveals answers as you go
  const closesAt = at(formData.get("closesAt"));
  await db
    .update(examPapers)
    .set({
      title: String(formData.get("title") ?? "").trim() || p.title,
      description: String(formData.get("description") ?? "").trim() || null,
      instructions: String(formData.get("instructions") ?? "").trim() || null,
      selection: formData.get("selection") === "rules" ? "rules" : "fixed",
      mode,
      timeLimitMin: num(formData.get("timeLimitMin")),
      shuffleQuestions: formData.get("shuffleQuestions") === "on",
      shuffleOptions: formData.get("shuffleOptions") === "on",
      negativeMark: Math.min(1, Math.max(0, Number(formData.get("negativeMark")) || 0)),
      passPercent: num(formData.get("passPercent")),
      maxAttempts: num(formData.get("maxAttempts")),
      opensAt: at(formData.get("opensAt")),
      closesAt,
      showResults: showResults === "after_close" && !closesAt ? "never" : showResults,
      showRationale: formData.get("showRationale") === "on",
      access: formData.get("access") === "paid" ? "paid" : "all",
      displayOrder: Number(formData.get("displayOrder")) || 0,
      updatedAt: new Date(),
    })
    .where(eq(examPapers.id, id));
  await audit(user.id, "paper.update", "exam_paper", id, {});
  done(id);
}

export async function setPaperStatusAction(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = String(formData.get("status"));
  const user = await requirePermission("exams", status === "published" ? "publish" : status === "trashed" ? "delete" : "edit");
  const p = await load(id);
  if (status === "published") {
    const count = p.selection === "rules" ? p.rules.reduce((a, r) => a + r.count, 0) : p.questionIds.length;
    if (!count) redirect(`/admin/papers/${id}?error=empty`);
  }
  await db.update(examPapers).set({ status, updatedAt: new Date() }).where(eq(examPapers.id, id));
  await audit(user.id, `paper.${status}`, "exam_paper", id, {});
  if (status === "trashed") {
    revalidatePath("/admin/papers");
    redirect("/admin/papers?trashed=1");
  }
  done(id);
}

export async function duplicatePaperAction(formData: FormData) {
  const user = await requirePermission("exams", "add");
  const p = await load(Number(formData.get("id")));
  const { id: _old, createdAt: _c, updatedAt: _u, ...rest } = p;
  void _old; void _c; void _u;
  const [row] = await db.insert(examPapers).values({ ...rest, title: `${p.title} (copy)`, status: "draft", createdBy: user.id }).returning({ id: examPapers.id });
  await audit(user.id, "paper.duplicate", "exam_paper", row.id, { from: p.id });
  redirect(`/admin/papers/${row.id}`);
}

/* ---- fixed question list ---- */
export async function addPaperQuestionsAction(formData: FormData) {
  const user = await requirePermission("exams", "edit");
  const id = Number(formData.get("id"));
  const p = await load(id);
  const add = formData.getAll("qid").map(Number).filter(Boolean);
  const valid = add.length ? (await db.select({ id: questions.id }).from(questions).where(and(inArray(questions.id, add), eq(questions.examId, p.examId)))).map((r) => r.id) : [];
  const next = [...p.questionIds, ...valid.filter((q) => !p.questionIds.includes(q))].slice(0, 500);
  await db.update(examPapers).set({ questionIds: next, updatedAt: new Date() }).where(eq(examPapers.id, id));
  await audit(user.id, "paper.questions.add", "exam_paper", id, { added: next.length - p.questionIds.length });
  const back = String(formData.get("back") ?? "");
  revalidatePath(`/admin/papers/${id}`);
  redirect(back || `/admin/papers/${id}#questions`);
}

export async function changePaperQuestionAction(formData: FormData) {
  await requirePermission("exams", "edit");
  const id = Number(formData.get("id"));
  const p = await load(id);
  const qid = Number(formData.get("qid"));
  const op = String(formData.get("op"));
  const list = [...p.questionIds];
  const i = list.indexOf(qid);
  if (op === "remove" && i >= 0) list.splice(i, 1);
  if (op === "clear") list.length = 0;
  if ((op === "up" && i > 0) || (op === "down" && i >= 0 && i < list.length - 1)) {
    const j = op === "up" ? i - 1 : i + 1;
    [list[i], list[j]] = [list[j]!, list[i]!];
  }
  await db.update(examPapers).set({ questionIds: list, updatedAt: new Date() }).where(eq(examPapers.id, id));
  revalidatePath(`/admin/papers/${id}`);
  redirect(`/admin/papers/${id}#questions`);
}

/* ---- rules (blueprint) ---- */
export async function savePaperRulesAction(formData: FormData) {
  const user = await requirePermission("exams", "edit");
  const id = Number(formData.get("id"));
  await load(id);
  const n = Number(formData.get("ruleCount")) || 0;
  const rules: PaperRule[] = [];
  for (let i = 0; i < n + 1; i++) {
    if (formData.get(`r${i}.remove`) === "on") continue;
    const count = Number(formData.get(`r${i}.count`)) || 0;
    if (count <= 0) continue;
    const g = (k: string) => Number(formData.get(`r${i}.${k}`)) || undefined;
    const s = (k: string) => String(formData.get(`r${i}.${k}`) ?? "").trim() || undefined;
    rules.push({ categoryId: g("categoryId"), subjectId: g("subjectId"), topicId: g("topicId"), difficulty: s("difficulty"), type: s("type"), count: Math.min(250, count) });
  }
  await db.update(examPapers).set({ rules, updatedAt: new Date() }).where(eq(examPapers.id, id));
  await audit(user.id, "paper.rules", "exam_paper", id, { rules: rules.length });
  done(id, "#questions");
}

/** Shows held-back results to students now (updates the paper and every attempt already taken). */
export async function releaseResultsAction(formData: FormData) {
  const user = await requirePermission("exams", "publish");
  const id = Number(formData.get("id"));
  await db.update(examPapers).set({ showResults: "immediately", updatedAt: new Date() }).where(eq(examPapers.id, id));
  await db.execute(sql`update tests set config = jsonb_set(config, '{showResults}', '"immediately"') where kind = 'paper' and (config->>'paperId')::int = ${id}`);
  await audit(user.id, "paper.release_results", "exam_paper", id, {});
  revalidatePath(`/admin/papers/${id}/report`);
  redirect(`/admin/papers/${id}/report?released=1`);
}
