import "server-only";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { examCategories, exams } from "@/lib/db/schema";
import { examMenuType, type ExamMenuType } from "@/components/exam-menu";

/** The course for a /exam/[slug] page plus its sidebar menu type (licensing, coursework or english). */
export async function courseFor(slug: string): Promise<{ id: number; slug: string; name: string; shortName: string; type: ExamMenuType }> {
  const [row] = await db
    .select({ id: exams.id, slug: exams.slug, name: exams.name, shortName: exams.shortName, categorySlug: examCategories.slug })
    .from(exams)
    .innerJoin(examCategories, eq(examCategories.id, exams.categoryId))
    .where(eq(exams.slug, slug))
    .limit(1);
  if (!row) notFound();
  return { id: row.id, slug: row.slug, name: row.name, shortName: row.shortName, type: examMenuType(row) };
}
