import {
  Activity,
  BarChart3,
  Bookmark,
  BookOpen,
  Bot,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FlaskConical,
  GraduationCap,
  Headphones,
  HelpCircle,
  Images,
  Layers,
  Library,
  Lightbulb,
  Mic,
  MonitorPlay,
  NotebookPen,
  PenLine,
  PencilLine,
  Star,
  Target,
  Type,
  Users,
  Video,
  Wrench,
} from "lucide-react";

/**
 * Learner sidebar per course, following the QREXq exam-dashboard prototype.
 * Each course gets one of three menus:
 *  - "licensing": board / licensing exams (NCLEX, USMLE, NAPLEX, PANCE, DAT, MCAT, CPA…)
 *  - "coursework": school / course question banks (Clinical Math, Nursing School, Preclinical…)
 *  - "english": English-language tests (IELTS, OET, PTE, TOEFL), organised by skill
 */
export type ExamMenuType = "licensing" | "coursework" | "english";

export type MenuExam = {
  slug: string;
  name: string;
  shortName: string;
  categorySlug?: string;
  hasCases?: boolean;
  hasImages?: boolean;
  /** Course has a study syllabus (subjects, topics and written notes). */
  hasSyllabus?: boolean;
  units?: { id: number; name: string }[];
};

export type MenuChild = { href: string; label: string };
export type MenuItem = { href: string; label: string; icon: typeof Activity; children?: MenuChild[] };
export type MenuGroup = { title: string; items: MenuItem[] };

const COURSEWORK = new Set(["clinical-math", "nursing-school", "preclinical-qbank", "clinical-qbank", "dental-anatomy", "dental-sciences", "evidence-based-medicine", "legal-curriculum"]);
const SKILLS = [
  { label: "Listening", icon: Headphones },
  { label: "Reading", icon: BookOpen },
  { label: "Writing", icon: PencilLine },
  { label: "Speaking", icon: Mic },
] as const;

export function examMenuType(exam: Pick<MenuExam, "slug" | "categorySlug">): ExamMenuType {
  if (exam.categorySlug === "english") return "english";
  if (COURSEWORK.has(exam.slug)) return "coursework";
  return "licensing";
}

export function buildExamMenu(exam: MenuExam): MenuGroup[] {
  const base = `/exam/${exam.slug}`;
  const type = examMenuType(exam);
  const subjects: MenuItem = {
    href: `${base}/learn`,
    label: "Subjects",
    icon: GraduationCap,
    children: exam.units?.length ? [{ href: `${base}/learn`, label: "All subjects" }, ...exam.units.map((u) => ({ href: `${base}/learn/${u.id}`, label: u.name }))] : undefined,
  };
  const syllabus: MenuItem[] = exam.hasSyllabus ? [{ href: `${base}/syllabus`, label: "Syllabus & Notes", icon: Library }] : [];
  const dashboard: MenuItem = { href: base, label: "Dashboard", icon: Activity };
  const questionBank: MenuItem = { href: `${base}/review`, label: "Question Bank", icon: HelpCircle };
  const customTest: MenuItem = { href: `${base}/create`, label: "Create Custom Test", icon: Wrench };
  const saved: MenuItem = { href: `${base}/review?saved=1`, label: "Saved Questions", icon: Bookmark };
  const cases: MenuItem[] = exam.hasCases ? [{ href: `${base}/cases`, label: "Clinical Cases", icon: FlaskConical }] : [];
  const images: MenuItem[] = exam.hasImages ? [{ href: `${base}/images`, label: "Medical Images", icon: Images }] : [];
  const review: MenuGroup = {
    title: "Review",
    items: [
      { href: `${base}/tests`, label: "Previous Tests", icon: ClipboardList },
      { href: `${base}/analytics`, label: "Performance", icon: BarChart3 },
    ],
  };
  const flashcards: MenuItem = { href: `${base}/flashcards`, label: "Flashcards", icon: Layers };
  const videos: MenuItem = { href: `${base}/study?kind=video`, label: "Videos", icon: Video };
  const schedule: MenuItem = { href: `${base}/schedule`, label: "Study Schedule", icon: CalendarDays };
  const strategy: MenuItem = { href: `${base}/strategy`, label: "Study Strategy", icon: Lightbulb };
  const stories: MenuItem = { href: `${base}/success-stories`, label: "Success Stories", icon: Star };
  const tutor: MenuItem = { href: `${base}/assistant`, label: "AI Tutor", icon: Bot };
  const group: MenuItem = { href: `${base}/study-group`, label: "Study Group", icon: Users };
  const after: MenuItem = { href: `${base}/next-steps`, label: `After the ${exam.shortName}`, icon: Target };

  if (type === "english") {
    const skillItems: MenuItem[] = SKILLS.map((s) => {
      const unit = exam.units?.find((u) => u.name.toLowerCase().includes(s.label.toLowerCase()));
      return { href: unit ? `${base}/learn/${unit.id}` : `${base}/learn`, label: s.label, icon: s.icon };
    });
    return [
      { title: "Practice", items: [dashboard, ...syllabus, ...skillItems, { href: `${base}/practice`, label: "Practice Sets", icon: NotebookPen }, { href: `${base}/practice?full=1`, label: "Mock Tests", icon: MonitorPlay }] },
      review,
      { title: "Resources", items: [{ href: `${base}/cheat-sheets`, label: "Vocabulary", icon: Type }, { href: `${base}/study?kind=guide`, label: "Study Guides", icon: BookOpen }, flashcards, videos, schedule, strategy, stories] },
      { title: "Help", items: [tutor, group, after] },
    ];
  }

  if (type === "coursework") {
    return [
      { title: "Practice", items: [dashboard, ...syllabus, subjects, questionBank, customTest, saved, { href: `${base}/practice`, label: "Quizzes", icon: PenLine }, ...cases] },
      review,
      { title: "Resources", items: [{ href: `${base}/study?kind=notes`, label: "Notes", icon: FileText }, flashcards, videos, schedule, strategy, ...images] },
      { title: "Help", items: [tutor, group] },
    ];
  }

  return [
    {
      title: "Practice",
      items: [
        dashboard,
        ...syllabus,
        subjects,
        questionBank,
        customTest,
        saved,
        { href: `${base}/practice`, label: "Practice Tests", icon: PenLine },
        { href: `${base}/practice?full=1`, label: "Full-Length Tests", icon: MonitorPlay },
        ...cases,
        { href: `${base}/assessments`, label: "Readiness Exam", icon: ClipboardCheck },
      ],
    },
    review,
    {
      title: "Resources",
      items: [
        exam.slug === "nclex-rn" ? { href: `${base}/topics`, label: "Study Books", icon: Library } : { href: `${base}/study?kind=guide`, label: "Study Books", icon: Library },
        { href: `${base}/cheat-sheets`, label: "Cheat Sheets", icon: FileText },
        flashcards,
        videos,
        schedule,
        strategy,
        stories,
        ...images,
      ],
    },
    { title: "Help", items: [tutor, group, after] },
  ];
}

/** Scores how well a menu link matches the current address, so exactly one item is highlighted. */
export function matchScore(href: string, pathname: string, search: string): number {
  const u = new URL(href, "http://x");
  const pathHit = pathname === u.pathname ? 2 : pathname.startsWith(`${u.pathname}/`) ? 1 : 0;
  if (!pathHit) return -1;
  const want = new URLSearchParams(u.search);
  const have = new URLSearchParams(search);
  for (const [k, v] of want) if (have.get(k) !== v) return -1;
  // Longer, more specific links win; an exact path beats a parent path.
  return u.pathname.length * 4 + pathHit * 2 + [...want].length;
}
