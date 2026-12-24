import {
  pgTable, serial, text, integer, boolean, timestamp, jsonb, real, uuid, uniqueIndex, index, primaryKey, date,
} from "drizzle-orm/pg-core";

export const ROLES = [
  "student",
  "admin", // Super Admin
  "content_manager",
  "question_editor",
  "translator",
  "reviewer",
  "finance_manager",
  "support",
  "instructor", // legacy: behaves like a question editor who can also write lessons
] as const;
export type Role = (typeof ROLES)[number];

/* ---------------- users & auth ---------------- */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").$type<Role>().notNull().default("student"),
  photoUrl: text("photo_url"),
  targetExamDate: date("target_exam_date"),
  studyLevel: text("study_level"),
  dailyGoal: integer("daily_goal").notNull().default(50),
  preferredSubjects: text("preferred_subjects").array(),
  emailVerifiedAt: timestamp("email_verified_at"),
  status: text("status").notNull().default("active"), // active | suspended
  subscriptionStatus: text("subscription_status").notNull().default("free"),
  /** End of the 7-day free study pass. Null for accounts created before trials existed. */
  trialEndsAt: timestamp("trial_ends_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at"),
}, (t) => [uniqueIndex("users_email_idx").on(t.email)]);

export const authTokens = pgTable("auth_tokens", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull(),
  kind: text("kind").notNull(), // verify_email | reset_password
  expiresAt: timestamp("expires_at").notNull(),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("auth_tokens_hash_idx").on(t.tokenHash)]);

/* ---------------- exam catalogue ---------------- */
export const examCategories = pgTable("exam_categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon"),
  displayOrder: integer("display_order").notNull().default(0),
  status: text("status").notNull().default("active"),
});

export const exams = pgTable("exams", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull().references(() => examCategories.id),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  shortName: text("short_name").notNull(),
  description: text("description"),
  status: text("status").notNull().default("draft"), // draft | published | disabled
  questionTypes: text("question_types").array().notNull(),
  scoring: jsonb("scoring").notNull(),
  features: jsonb("features").$type<Record<string, boolean>>().notNull(),
  axes: text("axes").array().notNull(),
  durationMinutes: integer("duration_minutes").notNull().default(180),
  mockQuestionCount: integer("mock_question_count").notNull().default(100),
  blueprint: jsonb("blueprint").$type<{ note?: string; version?: string; validatedAt?: string; syllabusUrl?: string }>(),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** Generic taxonomy: categories, subjects, sections, systems, topics, subtopics — per exam. */
export const taxonomy = pgTable("taxonomy", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  parentId: integer("parent_id"),
  kind: text("kind").notNull(), // category | subject | section | system | topic | subtopic
  name: text("name").notNull(),
  description: text("description"),
  weight: real("weight"),
  displayOrder: integer("display_order").notNull().default(0),
  status: text("status").notNull().default("active"),
}, (t) => [index("taxonomy_exam_idx").on(t.examId, t.kind), index("taxonomy_parent_idx").on(t.parentId)]);

/* ---------------- content ---------------- */
export const QUESTION_STATUSES = ["draft", "initial_review", "clinical_review", "editorial_review", "approved", "published", "archived", "revision_requested", "rejected", "trashed"] as const;
export type QuestionStatus = (typeof QUESTION_STATUSES)[number];

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  categoryId: integer("category_id"),
  subjectId: integer("subject_id"),
  systemId: integer("system_id"),
  topicId: integer("topic_id"),
  difficulty: text("difficulty").notNull().default("moderate"),
  patient: jsonb("patient").notNull(),
  sections: jsonb("sections").notNull(),
  status: text("status").$type<QuestionStatus>().notNull().default("draft"),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  categoryId: integer("category_id"),
  subjectId: integer("subject_id"),
  systemId: integer("system_id"),
  topicId: integer("topic_id"),
  subtopicId: integer("subtopic_id"),
  caseStudyId: integer("case_study_id").references(() => caseStudies.id, { onDelete: "cascade" }),
  caseStep: integer("case_step"),
  ncjmmStep: text("ncjmm_step"),
  type: text("type").notNull(),
  difficulty: text("difficulty").notNull().default("moderate"),
  stem: text("stem").notNull(),
  scenario: text("scenario"),
  patient: jsonb("patient"),
  exhibit: jsonb("exhibit"),
  content: jsonb("content").notNull(),
  answer: jsonb("answer").notNull(),
  rationale: text("rationale").notNull().default(""),
  optionExplanations: jsonb("option_explanations"),
  extras: jsonb("extras"),
  clinicalConcept: text("clinical_concept"),
  clinicalSetting: text("clinical_setting"),
  tags: text("tags").array().notNull().default([]),
  references: text("references"),
  imageUrl: text("image_url"),
  imageUrls: text("image_urls").array().notNull().default([]),
  status: text("status").$type<QuestionStatus>().notNull().default("draft"),
  source: text("source").notNull().default("manual"), // manual | ai | import | seed
  contentHash: text("content_hash"),
  version: integer("version").notNull().default(1),
  createdBy: uuid("created_by"),
  reviewedBy: uuid("reviewed_by"),
  approvedAt: timestamp("approved_at"),
  publishAt: timestamp("publish_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
}, (t) => [
  index("questions_exam_status_idx").on(t.examId, t.status),
  index("questions_topic_idx").on(t.topicId),
  index("questions_case_idx").on(t.caseStudyId),
  index("questions_hash_idx").on(t.contentHash),
]);

export const questionVersions = pgTable("question_versions", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  version: integer("version").notNull(),
  snapshot: jsonb("snapshot").notNull(),
  editedBy: uuid("edited_by"),
  note: text("note"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("question_versions_q_v_idx").on(t.questionId, t.version)]);

export const questionReviews = pgTable("question_reviews", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  reviewerId: uuid("reviewer_id").references(() => users.id),
  fromStatus: text("from_status"),
  toStatus: text("to_status").notNull(),
  decision: text("decision").notNull(), // advance | approve | publish | reject | request_revision | unpublish | archive | restore
  comments: text("comments"),
  clinicalValidation: boolean("clinical_validation"),
  editorialValidation: boolean("editorial_validation"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type VideoChapter = { at: number; title: string };
export type VideoMeta = {
  provider?: "youtube" | "vimeo" | "file";
  thumbnail?: string;
  chapters?: VideoChapter[];
  transcript?: string;
  captionsUrl?: string;
  captionsLang?: string;
  free?: boolean;
};

export const studyMaterials = pgTable("study_materials", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  topicId: integer("topic_id"),
  kind: text("kind").notNull(), // notes | guide | video | syllabus
  title: text("title").notNull(),
  summary: text("summary"),
  body: text("body"),
  url: text("url"),
  durationMinutes: integer("duration_minutes"),
  /** Video studio data: thumbnail, chapters, transcript, captions, provider. */
  meta: jsonb("meta").$type<VideoMeta>(),
  status: text("status").notNull().default("published"),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const flashcards = pgTable("flashcards", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  topicId: integer("topic_id"),
  front: text("front").notNull(),
  back: text("back").notNull(),
  status: text("status").notNull().default("published"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const flashcardProgress = pgTable("flashcard_progress", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  flashcardId: integer("flashcard_id").notNull().references(() => flashcards.id, { onDelete: "cascade" }),
  box: integer("box").notNull().default(0), // Leitner box 0-4
  dueAt: timestamp("due_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.flashcardId] })]);

export const medicalImages = pgTable("medical_images", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  /** Key of a code-generated figure (see lib/medical-figures/registry.ts). Null when imageUrl is used. */
  figureKey: text("figure_key"),
  /** Optional externally hosted / uploaded image (photograph, radiograph…). */
  imageUrl: text("image_url"),
  category: text("category").notNull(),
  title: text("title").notNull(),
  summary: text("summary"),
  body: text("body"),
  altText: text("alt_text"),
  credit: text("credit"),
  tags: text("tags").array().notNull().default([]),
  status: text("status").notNull().default("published"),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [uniqueIndex("medical_images_exam_key_idx").on(t.examId, t.figureKey), index("medical_images_exam_idx").on(t.examId, t.category)]);

export const labValues = pgTable("lab_values", {
  id: serial("id").primaryKey(),
  grp: text("grp").notNull(),
  name: text("name").notNull(),
  range: text("range").notNull(),
  unit: text("unit").notNull(),
  note: text("note"),
});

/* ---------------- enrollment & subscriptions ---------------- */
export const enrollments = pgTable("enrollments", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  status: text("status").notNull().default("active"),
  targetDate: date("target_date"),
  dailyGoal: integer("daily_goal").notNull().default(40),
  enrolledAt: timestamp("enrolled_at").notNull().defaultNow(),
  lastActiveAt: timestamp("last_active_at"),
}, (t) => [uniqueIndex("enroll_user_exam_idx").on(t.userId, t.examId)]);

export const plans = pgTable("plans", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  kind: text("kind").notNull(), // free | single | bundle | all_access | institution
  description: text("description"),
  priceCents: integer("price_cents").notNull().default(0),
  currency: text("currency").notNull().default("USD"),
  interval: text("interval").notNull().default("month"),
  examIds: integer("exam_ids").array(),
  limits: jsonb("limits").$type<{ questionsPerDay?: number; mockExams?: boolean; mockTestsPerMonth?: number; readiness?: boolean; caseStudies?: boolean; flashcards?: boolean; videos?: boolean; analytics?: boolean; ai?: boolean; downloads?: boolean; seats?: number }>(),
  active: boolean("active").notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
  /** Sale price shown with the regular price struck through. Null = no sale. */
  discountPriceCents: integer("discount_price_cents"),
  /** How long access lasts after purchase. Null = derived from interval (month 30, year 365). */
  validityDays: integer("validity_days"),
});

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  planId: integer("plan_id").notNull().references(() => plans.id),
  status: text("status").notNull().default("active"),
  source: text("source").notNull().default("manual"), // manual | payment | institution
  startedAt: timestamp("started_at").notNull().defaultNow(),
  endsAt: timestamp("ends_at"),
  paymentId: integer("payment_id"),
  note: text("note"),
});

/* ---------------- testing ---------------- */
export const TEST_KINDS = ["custom", "tutorial", "topic", "system", "incorrect", "marked", "unanswered", "weak", "assessment", "mock", "adaptive", "diagnostic", "readiness", "case_study", "paper"] as const;
export type TestKind = (typeof TEST_KINDS)[number];

export const tests = pgTable("tests", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  kind: text("kind").$type<TestKind>().notNull(),
  mode: text("mode").notNull(), // tutor | timed | exam
  config: jsonb("config").notNull(),
  questionIds: integer("question_ids").array().notNull(),
  timeLimitSec: integer("time_limit_sec"),
  elapsedSec: integer("elapsed_sec").notNull().default(0),
  currentIndex: integer("current_index").notNull().default(0),
  adaptive: jsonb("adaptive"), // CAT state
  status: text("status").notNull().default("in_progress"), // in_progress | completed | abandoned
  startedAt: timestamp("started_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
}, (t) => [index("tests_user_exam_idx").on(t.userId, t.examId)]);

export const testAnswers = pgTable("test_answers", {
  id: serial("id").primaryKey(),
  testId: integer("test_id").notNull().references(() => tests.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  questionId: integer("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  position: integer("position").notNull(),
  response: jsonb("response"),
  submitted: boolean("submitted").notNull().default(false),
  isCorrect: boolean("is_correct"),
  score: real("score"),
  maxScore: real("max_score"),
  timeSpentSec: integer("time_spent_sec").notNull().default(0),
  marked: boolean("marked").notNull().default(false),
  feedback: jsonb("feedback"),
  answeredAt: timestamp("answered_at"),
  /** Question version shown in this attempt; later edits don't change past attempts. */
  questionVersion: integer("question_version"),
}, (t) => [uniqueIndex("answers_test_q_idx").on(t.testId, t.questionId), index("answers_user_q_idx").on(t.userId, t.questionId), index("answers_answered_at_idx").on(t.answeredAt)]);

export const results = pgTable("results", {
  id: serial("id").primaryKey(),
  testId: integer("test_id").notNull().unique().references(() => tests.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  total: integer("total").notNull(),
  correct: integer("correct").notNull(),
  incorrect: integer("incorrect").notNull(),
  unanswered: integer("unanswered").notNull(),
  percent: real("percent").notNull(),
  pointsEarned: real("points_earned").notNull().default(0),
  pointsPossible: real("points_possible").notNull().default(0),
  totalTimeSec: integer("total_time_sec").notNull(),
  avgTimeSec: real("avg_time_sec").notNull(),
  breakdown: jsonb("breakdown").notNull(),
  estimate: jsonb("estimate"),
  recommendations: jsonb("recommendations"),
  /** Exam papers only: score after negative marking, and pass/fail against the paper's pass mark. */
  netPercent: real("net_percent"),
  passed: boolean("passed"),
  completedAt: timestamp("completed_at").notNull().defaultNow(),
}, (t) => [index("results_user_exam_idx").on(t.userId, t.examId)]);

/* ---------------- student tools ---------------- */
export const bookmarks = pgTable("bookmarks", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  questionId: integer("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.questionId] })]);

export const notes = pgTable("notes", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  questionId: integer("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.questionId] })]);

export const questionReports = pgTable("question_reports", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  questionId: integer("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  reason: text("reason").notNull(),
  body: text("body"),
  status: text("status").notNull().default("open"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ---------------- AI ---------------- */
export const aiJobs = pgTable("ai_jobs", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  params: jsonb("params").notNull(),
  status: text("status").notNull().default("pending"),
  engine: text("engine"),
  createdCount: integer("created_count").notNull().default(0),
  duplicateCount: integer("duplicate_count").notNull().default(0),
  error: text("error"),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ---------------- platform ---------------- */
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(),
  title: text("title").notNull(),
  body: text("body"),
  href: text("href"),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("notif_user_idx").on(t.userId)]);

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id"),
  action: text("action").notNull(),
  entity: text("entity"),
  entityId: text("entity_id"),
  meta: jsonb("meta"),
  ip: text("ip"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start").notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/* ---------------- content workflow ---------------- */
/** Recycle bin: deleted items keep their row (status "trashed") or, for hard-deleted kinds, a full snapshot. */
export const trashItems = pgTable("trash_items", {
  id: serial("id").primaryKey(),
  entity: text("entity").notNull(), // question | case | material | flashcard | image | taxonomy | exam
  entityId: text("entity_id").notNull(),
  label: text("label").notNull(),
  prevStatus: text("prev_status"),
  snapshot: jsonb("snapshot"),
  deletedBy: uuid("deleted_by"),
  deletedAt: timestamp("deleted_at").notNull().defaultNow(),
}, (t) => [index("trash_entity_idx").on(t.entity, t.entityId)]);

/** Version history for content other than questions (questions use question_versions). */
export const contentVersions = pgTable("content_versions", {
  id: serial("id").primaryKey(),
  entity: text("entity").notNull(),
  entityId: text("entity_id").notNull(),
  version: integer("version").notNull(),
  snapshot: jsonb("snapshot").notNull(),
  editedBy: uuid("edited_by"),
  note: text("note"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("content_versions_entity_idx").on(t.entity, t.entityId)]);

/* ---------------- payments ---------------- */
export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  description: text("description"),
  kind: text("kind").notNull().default("percent"), // percent | fixed
  /** Percent (1-100) or fixed amount in the smallest currency unit. */
  value: integer("value").notNull(),
  currency: text("currency"),
  startsAt: timestamp("starts_at"),
  endsAt: timestamp("ends_at"),
  maxUses: integer("max_uses"),
  perUserLimit: integer("per_user_limit").notNull().default(1),
  usedCount: integer("used_count").notNull().default(0),
  firstOrderOnly: boolean("first_order_only").notNull().default(false),
  planIds: integer("plan_ids").array(),
  examIds: integer("exam_ids").array(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [uniqueIndex("coupons_code_idx").on(t.code)]);

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "restrict" }),
  planId: integer("plan_id").references(() => plans.id),
  couponId: integer("coupon_id").references(() => coupons.id),
  provider: text("provider").notNull().default("razorpay"),
  orderId: text("order_id"),
  paymentId: text("payment_id"),
  status: text("status").notNull().default("created"), // created | paid | failed | refunded | partially_refunded
  currency: text("currency").notNull(),
  amountCents: integer("amount_cents").notNull(), // list price before discount
  discountCents: integer("discount_cents").notNull().default(0),
  taxCents: integer("tax_cents").notNull().default(0), // GST portion of the total
  totalCents: integer("total_cents").notNull(), // charged
  refundedCents: integer("refunded_cents").notNull().default(0),
  invoiceNo: text("invoice_no"),
  billingName: text("billing_name"),
  billingGstin: text("billing_gstin"),
  billingState: text("billing_state"),
  method: text("method"),
  errorReason: text("error_reason"),
  meta: jsonb("meta"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  paidAt: timestamp("paid_at"),
}, (t) => [uniqueIndex("payments_order_idx").on(t.orderId), index("payments_user_idx").on(t.userId), index("payments_status_idx").on(t.status, t.createdAt)]);

export const couponRedemptions = pgTable("coupon_redemptions", {
  id: serial("id").primaryKey(),
  couponId: integer("coupon_id").notNull().references(() => coupons.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  paymentId: integer("payment_id").references(() => payments.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("coupon_redemptions_idx").on(t.couponId, t.userId)]);

/* ---------------- media library ---------------- */
export const mediaAssets = pgTable("media_assets", {
  id: serial("id").primaryKey(),
  key: text("key").notNull(),
  url: text("url").notNull(),
  storage: text("storage").notNull(), // r2 | db
  kind: text("kind").notNull(), // image | video | audio | pdf
  filename: text("filename").notNull(),
  mime: text("mime").notNull(),
  size: integer("size").notNull(),
  width: integer("width"),
  height: integer("height"),
  folder: text("folder").notNull().default("general"),
  alt: text("alt"),
  tags: text("tags").array().notNull().default([]),
  status: text("status").notNull().default("active"), // active | trashed
  uploadedBy: uuid("uploaded_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [uniqueIndex("media_assets_key_idx").on(t.key), index("media_assets_folder_idx").on(t.folder, t.createdAt)]);

/** Fallback file storage (base64) used until an R2 bucket is bound as MEDIA. */
export const mediaBlobs = pgTable("media_blobs", {
  key: text("key").primaryKey(),
  data: text("data").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ---------------- exam builder ---------------- */
export type PaperRule = { subjectId?: number; topicId?: number; categoryId?: number; difficulty?: string; type?: string; count: number };
export const examPapers = pgTable("exam_papers", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  instructions: text("instructions"),
  selection: text("selection").notNull().default("fixed"), // fixed | rules
  questionIds: integer("question_ids").array().notNull().default([]),
  rules: jsonb("rules").$type<PaperRule[]>().notNull().default([]),
  mode: text("mode").notNull().default("exam"), // exam | timed | tutor
  timeLimitMin: integer("time_limit_min"),
  shuffleQuestions: boolean("shuffle_questions").notNull().default(true),
  shuffleOptions: boolean("shuffle_options").notNull().default(true),
  /** Fraction of an item's marks taken off for a wrong answer (0 = none, 0.25 = a quarter). Unanswered items lose nothing. */
  negativeMark: real("negative_mark").notNull().default(0),
  passPercent: real("pass_percent"),
  maxAttempts: integer("max_attempts"),
  opensAt: timestamp("opens_at"),
  closesAt: timestamp("closes_at"),
  showResults: text("show_results").notNull().default("immediately"), // immediately | after_close | never
  showRationale: boolean("show_rationale").notNull().default(true),
  access: text("access").notNull().default("all"), // all | paid
  status: text("status").notNull().default("draft"), // draft | published | archived | trashed
  displayOrder: integer("display_order").notNull().default(0),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
}, (t) => [index("exam_papers_exam_idx").on(t.examId, t.status)]);

/* ---------------- course syllabus & written study notes ---------------- */
/** A written, illustrated study note (sanitised HTML). One note can serve several courses. */
export const studyNotes = pgTable("study_notes", {
  id: serial("id").primaryKey(),
  /** Hash of the note's text, so the same note is stored once and re-imports never duplicate it. */
  contentHash: text("content_hash").notNull().unique(),
  title: text("title").notNull(),
  html: text("html").notNull(),
  readMinutes: integer("read_minutes"),
  /** False when the note itself says its topic-specific source has not been checked. */
  sourceVerified: boolean("source_verified").notNull().default(true),
  status: text("status").notNull().default("draft"), // draft | published
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
}, (t) => [index("study_notes_status_idx").on(t.status)]);

/** The full study syllabus per course: subject → topics. Separate from `taxonomy`, which files questions. */
export const syllabusTopics = pgTable("syllabus_topics", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  subject: text("subject").notNull(),
  subjectOrder: integer("subject_order").notNull().default(0),
  name: text("name").notNull(),
  topicOrder: integer("topic_order").notNull().default(0),
  noteId: integer("note_id").references(() => studyNotes.id, { onDelete: "set null" }),
}, (t) => [
  uniqueIndex("syllabus_exam_subject_name_idx").on(t.examId, t.subject, t.name),
  index("syllabus_order_idx").on(t.examId, t.subjectOrder, t.topicOrder),
  index("syllabus_note_idx").on(t.noteId),
]);

export const syllabusProgress = pgTable("syllabus_progress", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  topicId: integer("topic_id").notNull().references(() => syllabusTopics.id, { onDelete: "cascade" }),
  studiedAt: timestamp("studied_at").notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.topicId] })]);

/** Days a learner has ticked off on their study schedule. */
export const scheduleChecks = pgTable("schedule_checks", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  day: date("day").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.examId, t.day] })]);

/* ---------------- study groups ---------------- */
export const studyGroupMembers = pgTable("study_group_members", {
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  joinedAt: timestamp("joined_at").notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.examId, t.userId] })]);

export const studyGroupPosts = pgTable("study_group_posts", {
  id: serial("id").primaryKey(),
  examId: integer("exam_id").notNull().references(() => exams.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("study_group_posts_exam_idx").on(t.examId, t.createdAt)]);
