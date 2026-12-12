"use server";

import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { examPapers, exams } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { startPaper } from "@/lib/papers";

export async function startPaperAction(formData: FormData) {
  const user = await requireUser();
  const id = Number(formData.get("paperId"));
  const [p] = await db.select().from(examPapers).where(and(eq(examPapers.id, id), eq(examPapers.status, "published"))).limit(1);
  const [exam] = p ? await db.select({ slug: exams.slug }).from(exams).where(eq(exams.id, p.examId)).limit(1) : [];
  if (!p || !exam) redirect("/dashboard");
  const access = await getAccess(user);
  const r = await startPaper(user.id, p, access.hasFullAccess);
  if (!r.ok) redirect(r.reason === "paid" ? `/plans?locked=paper` : `/exam/${exam.slug}/papers?error=${r.reason}&paper=${p.id}`);
  redirect(`/test/${r.testId}`);
}
