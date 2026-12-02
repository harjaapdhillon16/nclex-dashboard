"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  caseStudies,
  exams,
  flashcards,
  medicalImages,
  plans,
  questions,
  questionVersions,
  settings,
  studyMaterials,
  taxonomy,
  users,
  type QuestionStatus,
  type Role,
} from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { audit } from "@/lib/security";
import { contentHash, importCaseStudy, importQuestions, TaxonomyResolver, validateQuestion } from "@/lib/seed/importer";
import type { Difficulty, QuestionType, SeedCaseStudy, SeedQuestion } from "@/lib/questions/types";
import { FIGURE_BY_KEY } from "@/lib/medical-figures/registry";
import { extendTrial, getAccessConfig } from "@/lib/access";

function refreshAdmin() {
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  revalidatePath("/admin/questions");
  revalidatePath("/admin/content");
  revalidatePath("/admin/media");
  revalidatePath("/admin/courses");
  revalidatePath("/admin/taxonomy");
  revalidatePath("/admin/people");
}

function safeJson<T>(raw: FormDataEntryValue | null, fallback: T): T | null {
  const text = String(raw ?? "").trim();
  if (!text) return fallback;
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

const OPTION_TYPES: QuestionType[] = ["mcq", "sata", "multiple_response", "trend"];

const ALLOWED_UPLOADS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "application/pdf": "pdf",
};

/** Stores a small admin upload under public/uploads and returns its public URL. */
async function saveUpload(file: FormDataEntryValue | null, folder: "questions" | "media" | "materials"): Promise<string | null> {
  if (!file || typeof file === "string") return null;
  const upload = file as File;
  if (typeof upload.arrayBuffer !== "function" || upload.size === 0) return null;
  if (upload.size > 6 * 1024 * 1024) return null;
  const ext = ALLOWED_UPLOADS[upload.type];
  if (!ext) return null;
  if (folder === "materials" ? ext !== "pdf" : ext === "pdf") return null;
  const dir = path.join(process.cwd(), "public", "uploads", folder);
  await mkdir(dir, { recursive: true });
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(dir, name), Buffer.from(await upload.arrayBuffer()));
  return `/uploads/${folder}/${name}`;
}

/**
 * One save path for both "new question" and "edit question". Basic MCQ/SATA items
 * use the option builder; every other format gets an advanced JSON editor so the
 * whole schema is reachable without shipping a bespoke form per item type.
 */
export async function saveQuestionAction(formData: FormData) {
  const user = await requireUser(["admin", "reviewer", "instructor"]);
  const id = Number(formData.get("id")) || 0;
  const examSlug = String(formData.get("examSlug") ?? "nclex-rn");
  const [exam] = await db.select().from(exams).where(eq(exams.slug, examSlug)).limit(1);
  if (!exam) redirect("/admin/questions?error=exam");

  const type = String(formData.get("type") ?? "mcq") as QuestionType;
  const difficulty = (String(formData.get("difficulty") ?? "moderate") as Difficulty) || "moderate";
  const requestedStatus = String(formData.get("status") ?? "draft") as QuestionStatus;
  const status = user.role === "admin" ? requestedStatus : requestedStatus === "published" ? "draft" : requestedStatus;
  const stem = String(formData.get("stem") ?? "").trim();
  const rationale = String(formData.get("rationale") ?? "").trim();
  const topic = String(formData.get("topic") ?? "").trim() || "Clinical Judgment";
  const category = String(formData.get("category") ?? "").trim() || undefined;
  const subject = String(formData.get("subject") ?? "").trim() || undefined;
  const system = String(formData.get("system") ?? "").trim() || undefined;
  const subtopic = String(formData.get("subtopic") ?? "").trim() || undefined;
  const scenario = String(formData.get("scenario") ?? "").trim() || undefined;
  const uploadedImage = await saveUpload(formData.get("imageFile"), "questions");
  const imageUrl = uploadedImage ?? (String(formData.get("imageUrl") ?? "").trim() || undefined);
  const extraImages = String(formData.get("imageUrls") ?? "")
    .split(/\r?\n/)
    .map((u) => u.trim())
    .filter(Boolean);
  const imageUrls = [...new Set([imageUrl, ...extraImages].filter((u): u is string => !!u))];
  const clinicalConcept = String(formData.get("clinicalConcept") ?? "").trim() || undefined;
  const clinicalSetting = String(formData.get("clinicalSetting") ?? "").trim() || undefined;
  const references = String(formData.get("references") ?? "").trim() || undefined;
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const patientRaw = String(formData.get("patientJson") ?? "").trim();
  const exhibitRaw = String(formData.get("exhibitJson") ?? "").trim();
  const patient = patientRaw ? safeJson<Record<string, unknown>>(patientRaw, {}) : null;
  const exhibit = exhibitRaw ? safeJson<Record<string, unknown>>(exhibitRaw, {}) : null;
  if ((patientRaw && !patient) || (exhibitRaw && !exhibit)) redirect(`/admin/questions${id ? `/${id}` : "/new"}?error=json`);

  if (!stem || !rationale) redirect(`/admin/questions${id ? `/${id}` : "/new"}?error=required`);

  let content: unknown;
  let answer: unknown;
  let optionExplanations: Record<string, string> | undefined;

  if (OPTION_TYPES.includes(type)) {
    const rows = Array.from({ length: 8 }, (_, i) => ({
      id: String.fromCharCode(97 + i),
      text: String(formData.get(`optionText${i}`) ?? "").trim(),
      explanation: String(formData.get(`optionExplanation${i}`) ?? "").trim(),
    })).filter((o) => o.text);
    if (rows.length < 2) redirect(`/admin/questions${id ? `/${id}` : "/new"}?error=options`);
    content = { options: rows.map(({ id: oid, text }) => ({ id: oid, text })) };
    optionExplanations = Object.fromEntries(rows.filter((o) => o.explanation).map((o) => [o.id, o.explanation]));
    if (type === "mcq") {
      const correct = String(formData.get("correctSingle") ?? "a").trim() || "a";
      answer = { correct };
    } else {
      const correct = formData.getAll("correctMulti").map((v) => String(v).trim()).filter(Boolean);
      answer = { correct: correct.length ? correct : ["a"] };
    }
  } else if (type === "numeric") {
    const value = Number(formData.get("numericValue") ?? 0);
    const tolerance = Math.abs(Number(formData.get("numericTolerance") ?? 0.5) || 0.5);
    const unit = String(formData.get("numericUnit") ?? "").trim() || undefined;
    const decimals = Number(formData.get("numericDecimals") ?? 1) || 0;
    content = { unit, decimals };
    answer = { value: Number.isFinite(value) ? value : 0, tolerance };
  } else {
    const c = safeJson<unknown>(formData.get("contentJson"), null);
    const a = safeJson<unknown>(formData.get("answerJson"), null);
    if (c === null || a === null) redirect(`/admin/questions${id ? `/${id}` : "/new"}?error=json`);
    content = c;
    answer = a;
    const oeRaw = String(formData.get("optionExplanationsJson") ?? "").trim();
    const oe = oeRaw ? safeJson<Record<string, string>>(oeRaw, {}) : null;
    if (oeRaw && !oe) redirect(`/admin/questions${id ? `/${id}` : "/new"}?error=json`);
    optionExplanations = oe ?? undefined;
  }

  const extras = {
    whyCorrect: String(formData.get("whyCorrect") ?? "").trim() || undefined,
    priorityAction: String(formData.get("priorityAction") ?? "").trim() || undefined,
    safety: String(formData.get("safety") ?? "").trim() || undefined,
    assessmentFindings: String(formData.get("assessmentFindings") ?? "").trim() || undefined,
    interventions: String(formData.get("interventions") ?? "").trim() || undefined,
    education: String(formData.get("education") ?? "").trim() || undefined,
    strategy: String(formData.get("strategy") ?? "").trim() || undefined,
    keyTakeaway: String(formData.get("keyTakeaway") ?? "").trim() || undefined,
    diseaseProcess: String(formData.get("diseaseProcess") ?? "").trim() || undefined,
    labs: String(formData.get("labsTeaching") ?? "").trim() || undefined,
    medications: String(formData.get("medicationsTeaching") ?? "").trim() || undefined,
  };

  const seed: SeedQuestion = {
    exam: exam.slug,
    category,
    subject,
    system,
    topic,
    subtopic,
    type,
    difficulty,
    stem,
    scenario,
    patient: patient ?? undefined,
    exhibit: exhibit ?? undefined,
    content: content as SeedQuestion["content"],
    answer: answer as SeedQuestion["answer"],
    rationale,
    optionExplanations,
    extras,
    clinicalConcept,
    clinicalSetting,
    tags,
    imageUrl,
    imageUrls,
    references,
  } as SeedQuestion;

  const errors = validateQuestion(seed);
  if (errors.length) redirect(`/admin/questions${id ? `/${id}` : "/new"}?error=validation`);

  const resolver = new TaxonomyResolver(exam);
  const tax = await resolver.resolve({ category, subject, system, topic, subtopic });

  if (id) {
    const [existing] = await db.select().from(questions).where(eq(questions.id, id)).limit(1);
    if (!existing) redirect("/admin/questions?error=missing");
    const nextVersion = existing.version + 1;
    const [updated] = await db
      .update(questions)
      .set({
        examId: exam.id,
        ...tax,
        type,
        difficulty,
        stem,
        scenario: scenario ?? null,
        patient: patient ?? null,
        exhibit: exhibit ?? null,
        content,
        answer,
        rationale,
        optionExplanations: optionExplanations ?? null,
        extras,
        clinicalConcept: clinicalConcept ?? null,
        clinicalSetting: clinicalSetting ?? null,
        tags,
        references: references ?? null,
        imageUrl: imageUrl ?? null,
        imageUrls,
        status,
        version: nextVersion,
        contentHash: contentHash(seed),
        approvedAt: status === "published" || status === "approved" ? existing.approvedAt ?? new Date() : existing.approvedAt,
        updatedAt: new Date(),
      })
      .where(eq(questions.id, id))
      .returning();
    await db.insert(questionVersions).values({
      questionId: id,
      version: nextVersion,
      snapshot: updated,
      editedBy: user.id,
      note: "Edited in the admin question editor",
    });
    await audit(user.id, "question.update", "question", id, { status, type });
  } else {
    const out = await importQuestions(exam, [seed], { status, source: "manual", createdBy: user.id });
    if (!out.created) redirect("/admin/questions/new?error=duplicate");
    await audit(user.id, "question.create", "question", exam.slug, { topic, type, status });
  }

  refreshAdmin();
  redirect("/admin/questions?saved=1");
}

export async function saveMaterialAction(formData: FormData) {
  const user = await requireUser(["admin", "reviewer", "instructor"]);
  const id = Number(formData.get("id")) || 0;
  const examId = Number(formData.get("examId"));
  if (!examId) redirect("/admin/content?error=exam");
  const [exam] = await db.select().from(exams).where(eq(exams.id, examId)).limit(1);
  if (!exam) redirect("/admin/content?error=exam");
  const title = String(formData.get("title") ?? "").trim();
  if (!title) redirect("/admin/content?error=required");
  const topicName = String(formData.get("topic") ?? "").trim();
  const { topicId } = topicName ? await new TaxonomyResolver(exam).resolve({ topic: topicName }) : { topicId: null };
  const uploadedResource = await saveUpload(formData.get("materialFile"), "materials");
  const values = {
    examId,
    topicId,
    kind: String(formData.get("kind") ?? "notes"),
    title,
    summary: String(formData.get("summary") ?? "").trim() || null,
    body: String(formData.get("body") ?? "").trim() || null,
    url: uploadedResource ?? (String(formData.get("url") ?? "").trim() || null),
    durationMinutes: Number(formData.get("durationMinutes")) || null,
    status: String(formData.get("status") ?? "published"),
  };
  if (id) {
    await db.update(studyMaterials).set(values).where(eq(studyMaterials.id, id));
    await audit(user.id, "material.update", "study_material", id, { title });
  } else {
    const [row] = await db.insert(studyMaterials).values({ ...values, createdBy: user.id }).returning({ id: studyMaterials.id });
    await audit(user.id, "material.create", "study_material", row.id, { title });
  }
  refreshAdmin();
  redirect("/admin/content?saved=material#materials");
}

export async function deleteMaterialAction(formData: FormData) {
  const user = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  if (id) {
    await db.delete(studyMaterials).where(eq(studyMaterials.id, id));
    await audit(user.id, "material.delete", "study_material", id);
  }
  refreshAdmin();
  redirect("/admin/content#materials");
}

export async function saveFlashcardAction(formData: FormData) {
  const user = await requireUser(["admin", "reviewer", "instructor"]);
  const id = Number(formData.get("id")) || 0;
  const examId = Number(formData.get("examId"));
  const front = String(formData.get("front") ?? "").trim();
  const back = String(formData.get("back") ?? "").trim();
  if (!examId || !front || !back) redirect("/admin/content?error=required");
  const [exam] = await db.select().from(exams).where(eq(exams.id, examId)).limit(1);
  if (!exam) redirect("/admin/content?error=exam");
  const topicName = String(formData.get("topic") ?? "").trim();
  const { topicId } = topicName ? await new TaxonomyResolver(exam).resolve({ topic: topicName }) : { topicId: null };
  const values = {
    examId,
    topicId,
    front,
    back,
    status: String(formData.get("status") ?? "published"),
  };
  if (id) {
    await db.update(flashcards).set(values).where(eq(flashcards.id, id));
    await audit(user.id, "flashcard.update", "flashcard", id);
  } else {
    const [row] = await db.insert(flashcards).values(values).returning({ id: flashcards.id });
    await audit(user.id, "flashcard.create", "flashcard", row.id);
  }
  refreshAdmin();
  redirect("/admin/content?saved=flashcard#flashcards");
}

export async function deleteFlashcardAction(formData: FormData) {
  const user = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  if (id) {
    await db.delete(flashcards).where(eq(flashcards.id, id));
    await audit(user.id, "flashcard.delete", "flashcard", id);
  }
  refreshAdmin();
  redirect("/admin/content#flashcards");
}

export async function saveMedicalImageAction(formData: FormData) {
  const user = await requireUser(["admin", "reviewer", "instructor"]);
  const id = Number(formData.get("id")) || 0;
  const examId = Number(formData.get("examId"));
  const [exam] = await db.select().from(exams).where(eq(exams.id, examId)).limit(1);
  if (!exam) redirect("/admin/media?error=exam");
  const title = String(formData.get("title") ?? "").trim();
  const figureKey = String(formData.get("figureKey") ?? "").trim() || null;
  const uploadedImage = await saveUpload(formData.get("imageFile"), "media");
  const imageUrl = uploadedImage ?? (String(formData.get("imageUrl") ?? "").trim() || null);
  if (!title || (!figureKey && !imageUrl)) redirect("/admin/media?error=required");
  if (figureKey && !FIGURE_BY_KEY[figureKey]) redirect("/admin/media?error=figure");
  const values = {
    examId,
    figureKey,
    imageUrl,
    category: String(formData.get("category") ?? "Clinical illustrations").trim() || "Clinical illustrations",
    title,
    summary: String(formData.get("summary") ?? "").trim() || null,
    body: String(formData.get("body") ?? "").trim() || null,
    altText: String(formData.get("altText") ?? "").trim() || FIGURE_BY_KEY[figureKey ?? ""]?.alt || title,
    credit: String(formData.get("credit") ?? "").trim() || "Original illustration created for QREXq",
    tags: String(formData.get("tags") ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    status: String(formData.get("status") ?? "published"),
    displayOrder: Number(formData.get("displayOrder")) || 0,
  };
  try {
    if (id) {
      await db.update(medicalImages).set(values).where(eq(medicalImages.id, id));
      await audit(user.id, "image.update", "medical_image", id, { title });
    } else {
      const [row] = await db.insert(medicalImages).values(values).returning({ id: medicalImages.id });
      await audit(user.id, "image.create", "medical_image", row.id, { title });
    }
  } catch {
    redirect("/admin/media?error=duplicate");
  }
  refreshAdmin();
  redirect("/admin/media?saved=1");
}

export async function deleteMedicalImageAction(formData: FormData) {
  const user = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  if (id) {
    await db.delete(medicalImages).where(eq(medicalImages.id, id));
    await audit(user.id, "image.delete", "medical_image", id);
  }
  refreshAdmin();
  redirect("/admin/media");
}

export async function saveExamAction(formData: FormData) {
  const user = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const shortName = String(formData.get("shortName") ?? "").trim();
  if (!id || !name || !shortName) redirect("/admin/courses?error=required");
  const status = String(formData.get("status") ?? "published");
  await db
    .update(exams)
    .set({
      name,
      shortName,
      description: String(formData.get("description") ?? "").trim() || null,
      status,
      durationMinutes: Math.max(5, Number(formData.get("durationMinutes")) || 180),
      mockQuestionCount: Math.max(1, Number(formData.get("mockQuestionCount")) || 100),
      updatedAt: new Date(),
    })
    .where(eq(exams.id, id));
  await audit(user.id, "course.update", "exam", id, { name, status });
  refreshAdmin();
  redirect("/admin/courses?saved=1");
}

export async function deleteExamAction(formData: FormData) {
  const user = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  const confirmation = String(formData.get("confirm") ?? "").trim();
  if (!id || confirmation !== "DELETE") redirect("/admin/courses?error=confirm");
  const [exam] = await db.select().from(exams).where(eq(exams.id, id)).limit(1);
  if (!exam) redirect("/admin/courses");
  await db.delete(exams).where(eq(exams.id, id));
  await audit(user.id, "course.delete", "exam", id, { slug: exam.slug });
  refreshAdmin();
  redirect("/admin/courses?deleted=1");
}

export async function saveTaxonomyAction(formData: FormData) {
  const user = await requireUser(["admin", "reviewer"]);
  const mode = String(formData.get("mode") ?? "create");
  if (mode === "delete") {
    if (user.role !== "admin") redirect("/admin/taxonomy?error=forbidden");
    const id = Number(formData.get("id"));
    if (id) {
      const children = await db.select({ id: taxonomy.id }).from(taxonomy).where(eq(taxonomy.parentId, id)).limit(1);
      if (children.length) redirect("/admin/taxonomy?error=children");
      await db.delete(taxonomy).where(eq(taxonomy.id, id));
      await audit(user.id, "taxonomy.delete", "taxonomy", id);
    }
    refreshAdmin();
    redirect("/admin/taxonomy");
  }
  const examId = Number(formData.get("examId"));
  const kind = String(formData.get("kind") ?? "topic");
  const name = String(formData.get("name") ?? "").trim();
  if (!examId || !name) redirect("/admin/taxonomy?error=required");
  const values = {
    examId,
    kind,
    name,
    parentId: Number(formData.get("parentId")) || null,
    weight: formData.get("weight") ? Number(formData.get("weight")) : null,
    status: String(formData.get("status") ?? "active"),
  };
  const id = Number(formData.get("id")) || 0;
  if (id) {
    await db.update(taxonomy).set(values).where(eq(taxonomy.id, id));
    await audit(user.id, "taxonomy.update", "taxonomy", id, { name });
  } else {
    const [row] = await db.insert(taxonomy).values(values).returning({ id: taxonomy.id });
    await audit(user.id, "taxonomy.create", "taxonomy", row.id, { name });
  }
  refreshAdmin();
  redirect(`/admin/taxonomy?exam=${examId}${id ? "&saved=1" : ""}`);
}

export async function updateUserAccessAction(formData: FormData) {
  const admin = await requireUser(["admin"]);
  const userId = String(formData.get("userId"));
  const role = String(formData.get("role") ?? "student") as Role;
  const status = String(formData.get("status") ?? "active");
  const subscriptionStatus = String(formData.get("subscriptionStatus") ?? "free");
  const trialDays = Number(formData.get("trialDays")) || 0;
  if (trialDays > 0) {
    await extendTrial(userId, trialDays);
  }
  await db.update(users).set({ role, status, subscriptionStatus }).where(eq(users.id, userId));
  await audit(admin.id, "user.update_access", "user", userId, { role, status, subscriptionStatus, trialDays });
  refreshAdmin();
  redirect("/admin/people?saved=1");
}

export async function updateAccessSettingsAction(formData: FormData) {
  const admin = await requireUser(["admin"]);
  const current = await getAccessConfig();
  const trialDays = Math.max(1, Math.min(60, Number(formData.get("trialDays")) || current.trialDays));
  const freeQuestionsPerDay = Math.max(5, Math.min(500, Number(formData.get("freeQuestionsPerDay")) || current.freeQuestionsPerDay));
  await db
    .insert(settings)
    .values({ key: "access", value: { trialDays, freeQuestionsPerDay }, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value: { trialDays, freeQuestionsPerDay }, updatedAt: new Date() } });
  const paymentsEnabled = formData.get("paymentsEnabled") === "on";
  await db
    .insert(settings)
    .values({ key: "payments", value: { enabled: paymentsEnabled, provider: null }, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value: { enabled: paymentsEnabled, provider: null }, updatedAt: new Date() } });
  const readinessMin = Math.max(85, Math.min(150, Number(formData.get("readinessMin")) || 85));
  const readinessMax = Math.max(readinessMin, Math.min(150, Number(formData.get("readinessMax")) || 150));
  const readinessMinutes = Math.max(60, Math.min(480, Number(formData.get("readinessMinutes")) || 300));
  const readinessInstructions = String(formData.get("readinessInstructions") ?? "").trim();
  const mockInstructions = String(formData.get("mockInstructions") ?? "").trim();
  await db
    .insert(settings)
    .values({ key: "readiness", value: { min: readinessMin, max: readinessMax, minutes: readinessMinutes }, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value: { min: readinessMin, max: readinessMax, minutes: readinessMinutes }, updatedAt: new Date() } });
  if (readinessInstructions || mockInstructions) {
    await db
      .insert(settings)
      .values({ key: "instructions", value: { readiness: readinessInstructions, mock: mockInstructions }, updatedAt: new Date() })
      .onConflictDoUpdate({ target: settings.key, set: { value: { readiness: readinessInstructions, mock: mockInstructions }, updatedAt: new Date() } });
  }
  await audit(admin.id, "settings.access", "settings", "access", { trialDays, freeQuestionsPerDay, paymentsEnabled, readinessMin, readinessMax, readinessMinutes });
  refreshAdmin();
  redirect("/admin/settings?saved=1");
}

export async function savePlanAction(formData: FormData) {
  const admin = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const priceCents = Math.max(0, Math.round(Number(formData.get("priceDollars") ?? 0) * 100) || 0);
  if (!id || !name) redirect("/admin/settings?error=plan");
  await db
    .update(plans)
    .set({
      name,
      description: String(formData.get("description") ?? "").trim() || null,
      priceCents,
      interval: String(formData.get("interval") ?? "month"),
      active: formData.get("active") === "on",
    })
    .where(eq(plans.id, id));
  await audit(admin.id, "plan.update", "plan", id, { name, priceCents });
  refreshAdmin();
  redirect("/admin/settings?saved=plan");
}

export async function saveCaseStudyAction(formData: FormData) {
  const user = await requireUser(["admin", "reviewer", "instructor"]);
  const id = Number(formData.get("id")) || 0;
  const examId = Number(formData.get("examId"));
  const [exam] = await db.select().from(exams).where(eq(exams.id, examId)).limit(1);
  if (!exam) redirect("/admin/cases?error=exam");
  const status = String(formData.get("status") ?? "draft") as QuestionStatus;
  if (id) {
    const title = String(formData.get("title") ?? "").trim();
    const summary = String(formData.get("summary") ?? "").trim();
    if (!title || !summary) redirect("/admin/cases?error=required");
    await db
      .update(caseStudies)
      .set({ title, summary, difficulty: String(formData.get("difficulty") ?? "moderate"), status, updatedAt: new Date() })
      .where(eq(caseStudies.id, id));
    await audit(user.id, "case.update", "case_study", id, { title, status });
  } else {
    const raw = String(formData.get("caseJson") ?? "").trim();
    if (!raw) redirect("/admin/cases?error=missing");
    let parsed: SeedCaseStudy;
    try {
      parsed = JSON.parse(raw) as SeedCaseStudy;
    } catch {
      redirect("/admin/cases?error=json");
    }
    if (!parsed || !parsed.title || !Array.isArray(parsed.questions) || !parsed.questions.length) redirect("/admin/cases?error=structure");
    const out = await importCaseStudy(exam, { ...parsed, exam: exam.slug }, { status, source: "manual", createdBy: user.id });
    await audit(user.id, "case.create", "case_study", out.id, { title: parsed.title });
  }
  refreshAdmin();
  revalidatePath("/admin/cases");
  redirect("/admin/cases?saved=1");
}

export async function deleteCaseStudyAction(formData: FormData) {
  const user = await requireUser(["admin"]);
  const id = Number(formData.get("id"));
  if (id) {
    await db.delete(caseStudies).where(eq(caseStudies.id, id));
    await audit(user.id, "case.delete", "case_study", id);
  }
  refreshAdmin();
  revalidatePath("/admin/cases");
  redirect("/admin/cases");
}

/** Quick counter for the admin overview. */
export async function adminCounts() {
  const [q] = await db.select({ n: sql<number>`count(*)::int` }).from(questions);
  return { questions: Number(q?.n ?? 0) };
}
