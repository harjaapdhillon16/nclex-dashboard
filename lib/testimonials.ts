import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { settings } from "@/lib/db/schema";

/** A learner quote shown on the landing page. Stored as a list in the settings table under "testimonials". */
export type Testimonial = {
  id: string;
  name: string;
  role: string; // e.g. "Passed NCLEX-RN, 2026"
  quote: string;
  rating: number; // 1..5
  published: boolean;
};

export const TESTIMONIALS_KEY = "testimonials";

export async function getTestimonials(opts: { publishedOnly?: boolean } = {}): Promise<Testimonial[]> {
  const [row] = await db.select().from(settings).where(eq(settings.key, TESTIMONIALS_KEY)).limit(1);
  const list = Array.isArray(row?.value) ? (row.value as Partial<Testimonial>[]) : [];
  const clean = list
    .filter((t) => t && typeof t.id === "string" && typeof t.quote === "string")
    .map((t) => ({
      id: t.id!,
      name: String(t.name ?? ""),
      role: String(t.role ?? ""),
      quote: String(t.quote ?? ""),
      rating: Math.min(5, Math.max(1, Math.round(Number(t.rating) || 5))),
      published: t.published !== false,
    }));
  return opts.publishedOnly ? clean.filter((t) => t.published && t.quote.trim()) : clean;
}

export async function saveTestimonials(list: Testimonial[]) {
  await db
    .insert(settings)
    .values({ key: TESTIMONIALS_KEY, value: list, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value: list, updatedAt: new Date() } });
}
