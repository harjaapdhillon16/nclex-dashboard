import type { Role } from "@/lib/db/schema";

export const ACTIONS = ["view", "add", "edit", "delete", "approve", "publish"] as const;
export type Action = (typeof ACTIONS)[number];

export const MODULES = [
  { key: "dashboard", label: "Dashboard" },
  { key: "exams", label: "Exams & courses" },
  { key: "taxonomy", label: "Subjects & topics" },
  { key: "questions", label: "Question bank" },
  { key: "cases", label: "Case studies" },
  { key: "lessons", label: "Lessons & cheat sheets" },
  { key: "flashcards", label: "Flashcards" },
  { key: "media", label: "Media library" },
  { key: "translations", label: "Translations" },
  { key: "ai", label: "AI tools" },
  { key: "import", label: "Import & export" },
  { key: "testimonials", label: "Testimonials" },
  { key: "people", label: "Students & staff" },
  { key: "plans", label: "Plans & coupons" },
  { key: "finance", label: "Payments & finance" },
  { key: "settings", label: "Settings" },
  { key: "roles", label: "Roles & permissions" },
  { key: "trash", label: "Recycle bin" },
  { key: "audit", label: "Audit log" },
] as const;
export type Module = (typeof MODULES)[number]["key"];

export const ROLE_LABELS: Record<Role, string> = {
  student: "Student",
  admin: "Super Admin",
  content_manager: "Content Manager",
  question_editor: "Question Editor",
  translator: "Translator",
  reviewer: "Reviewer",
  finance_manager: "Finance Manager",
  support: "Support Staff",
  instructor: "Instructor",
};
export const STAFF_ROLES = ["admin", "content_manager", "question_editor", "translator", "reviewer", "finance_manager", "support", "instructor"] as const satisfies readonly Role[];
export const isStaffRole = (role: string) => (STAFF_ROLES as readonly string[]).includes(role);

export type PermissionMap = Record<Role, Partial<Record<Module, Action[]>>>;

const ALL: Action[] = [...ACTIONS];
const WRITE: Action[] = ["view", "add", "edit"];
const content = (a: Action[]) => ({ questions: a, cases: a, lessons: a, flashcards: a, media: a, taxonomy: a, translations: a });

export const DEFAULT_PERMISSIONS: PermissionMap = {
  student: {},
  admin: {}, // unused: Super Admin is always allowed
  content_manager: { dashboard: ["view"], exams: ["view", "edit"], ...content(ALL), ai: WRITE, import: WRITE, testimonials: ALL, trash: ["view", "edit"], audit: ["view"] },
  question_editor: { dashboard: ["view"], questions: WRITE, cases: WRITE, media: ["view", "add"], taxonomy: ["view"], translations: ["view"], ai: WRITE, import: ["view", "add"] },
  translator: { dashboard: ["view"], translations: WRITE, questions: ["view"], cases: ["view"], lessons: ["view"], flashcards: ["view"], media: ["view"] },
  reviewer: { dashboard: ["view"], questions: ["view", "edit", "approve"], cases: ["view", "edit", "approve"], lessons: ["view", "edit", "approve"], flashcards: ["view", "edit", "approve"], translations: ["view", "edit", "approve"], media: ["view"], taxonomy: ["view", "edit"], ai: ["view", "add"] },
  finance_manager: { dashboard: ["view"], plans: ALL, finance: ALL, people: ["view"], audit: ["view"] },
  support: { dashboard: ["view"], people: ["view", "edit"], finance: ["view"] },
  instructor: { dashboard: ["view"], questions: WRITE, cases: WRITE, lessons: WRITE, flashcards: WRITE, media: ["view", "add"], taxonomy: ["view"], ai: WRITE, import: ["view", "add"] },
};
