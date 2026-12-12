"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/security";
import { getTestimonials, saveTestimonials, type Testimonial } from "@/lib/testimonials";

function read(formData: FormData): Omit<Testimonial, "id"> {
  return {
    name: String(formData.get("name") ?? "").trim().slice(0, 80),
    role: String(formData.get("role") ?? "").trim().slice(0, 120),
    quote: String(formData.get("quote") ?? "").trim().slice(0, 800),
    rating: Math.min(5, Math.max(1, Number(formData.get("rating")) || 5)),
    published: formData.get("published") === "on",
  };
}

function done() {
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function addTestimonialAction(formData: FormData) {
  const admin = await requirePermission("testimonials", "add");
  const t = { id: randomUUID(), ...read(formData) };
  if (!t.name || !t.quote) redirect("/admin/testimonials?error=missing");
  const list = await getTestimonials();
  await saveTestimonials([...list, t]);
  await audit(admin.id, "testimonial.create", "testimonial", t.id, { name: t.name });
  done();
}

export async function updateTestimonialAction(formData: FormData) {
  const admin = await requirePermission("testimonials", "edit");
  const id = String(formData.get("id") ?? "");
  const patch = read(formData);
  if (!patch.name || !patch.quote) redirect("/admin/testimonials?error=missing");
  const list = await getTestimonials();
  await saveTestimonials(list.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  await audit(admin.id, "testimonial.update", "testimonial", id, { published: patch.published });
  done();
}

export async function deleteTestimonialAction(formData: FormData) {
  const admin = await requirePermission("testimonials", "delete");
  const id = String(formData.get("id") ?? "");
  const list = await getTestimonials();
  await saveTestimonials(list.filter((t) => t.id !== id));
  await audit(admin.id, "testimonial.delete", "testimonial", id, {});
  done();
}

export async function moveTestimonialAction(formData: FormData) {
  await requirePermission("testimonials", "edit");
  const id = String(formData.get("id") ?? "");
  const dir = formData.get("dir") === "up" ? -1 : 1;
  const list = await getTestimonials();
  const i = list.findIndex((t) => t.id === id);
  const j = i + dir;
  if (i >= 0 && j >= 0 && j < list.length) {
    [list[i], list[j]] = [list[j]!, list[i]!];
    await saveTestimonials(list);
  }
  done();
}
