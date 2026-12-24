"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Activity,
  Loader2,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  CheckSquare,
  ClipboardCheck,
  FileSpreadsheet,
  MessageSquareQuote,
  ShieldCheck,
  Trash2,
  History,
  FlaskConical,
  FolderTree,
  GraduationCap,
  Images,
  LogOut,
  Menu,
  Moon,
  Plus,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Type,
  User,
  Users,
  X, Wallet, BadgePercent, Ticket, Receipt, Languages } from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";
import { usePendingPath } from "@/components/nav-progress";
import { buildExamMenu, matchScore } from "@/components/exam-menu";

export type ShellUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  dailyGoal: number;
  subscriptionStatus: string;
  /** Admin areas this staff member may open (from Roles & permissions). */
  adminModules?: string[];
};

export type ShellAccess = {
  status: "staff" | "subscriber" | "trial" | "free";
  label: string;
  daysLeft: number | null;
  hasFullAccess: boolean;
  questionLimit: number | null;
};

export type ShellExam = {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  categorySlug?: string;
  categoryName?: string;
  /** Whether this exam has case studies (controls the "Case studies" tool link). */
  hasCases?: boolean;
  /** Whether this course has cheat sheets / a medical image library (controls the tool links). */
  hasCheatSheets?: boolean;
  hasImages?: boolean;
  hasSyllabus?: boolean;
  hasPapers?: boolean;
  /** Learning-path units (subjects) shown in the sidebar "Subjects" dropdown. */
  units?: { id: number; name: string }[];
};

type NavChild = { href: string; label: string };

const TEXT_SCALES = [
  { label: "A", value: "100%" },
  { label: "A+", value: "108%" },
  { label: "A++", value: "115%" },
];

const ADD_COURSE = "__add__";

/** Courses that keep the standard blue look; every other course page uses the prototype's purple course theme. */
const STANDARD_THEME_COURSES = new Set(["nclex-rn", "nclex-pn"]);

/** Sidebar emoji per menu label in the purple course theme (from the qrexq-landing prototype). */
const NAV_EMOJI: Record<string, string> = {
  "Syllabus & Notes": "📖",
  Dashboard: "🏠", Subjects: "📚", Skills: "🎯", "Question Bank": "❓", "Create Custom Test": "🛠️", "Saved Questions": "🔖",
  "Practice Tests": "📝", "Practice Sets": "📝", Quizzes: "✏️", "Full-Length Tests": "🖥️", "Mock Tests": "🖥️", "Readiness Exam": "⏱️",
  "Clinical Cases": "🧪", "Medical Images": "🩻", "Previous Tests": "📄", Performance: "📊", "Study Books": "📖", "Study Guides": "📖",
  Notes: "🗒️", "Cheat Sheets": "🧾", Vocabulary: "🔤", Flashcards: "🗂️", Videos: "🎬", "Study Schedule": "📅", "Study Strategy": "💡",
  "Success Stories": "⭐", "AI Tutor": "🤖", "Study Group": "👥", Listening: "🎧", Reading: "📖", Writing: "✍️", Speaking: "🎤",
};
const navEmoji = (label: string) => NAV_EMOJI[label] ?? (label.startsWith("After") ? "💙" : "⚡");

export function AppShell({
  user,
  enrolledExams,
  catalogExams = [],
  access,
  unreadNotifications = 0,
  activeExamSlug,
  children,
}: {
  user: ShellUser;
  enrolledExams: ShellExam[];
  /** Every published course (light data), so a course opened from anywhere shows in the sidebar. */
  catalogExams?: ShellExam[];
  access: ShellAccess;
  unreadNotifications?: number;
  activeExamSlug?: string;
  children: React.ReactNode;
}) {
  const currentPath = usePathname();
  // While a page is loading, highlight where the user is going rather than where they were.
  const pendingPath = usePendingPath();
  const pathname = pendingPath?.split("?")[0] ?? currentPath;
  const currentSearch = useSearchParams()?.toString() ?? "";
  // The #section part of the address, for sub-options that jump within a page (e.g. Settings → Exam instructions).
  const [hash, setHash] = useState("");
  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    // Next updates the address with pushState, which fires no hashchange, so also re-read after link clicks.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a[href*='#']")) setTimeout(read, 0);
    };
    window.addEventListener("hashchange", read);
    window.addEventListener("popstate", read);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", read);
      window.removeEventListener("popstate", read);
      document.removeEventListener("click", onClick);
    };
  }, [currentPath, currentSearch]);
  // Where the user is (or is going): path, query and #section.
  const here = pendingPath
    ? { path: pathname, params: new URLSearchParams(pendingPath.split("?")[1] ?? ""), hash: "" }
    : { path: currentPath, params: new URLSearchParams(currentSearch), hash };
  /** Of a dropdown's sub-options, the one that matches the current address most closely (or none). */
  const activeChildHref = (children: { href: string }[]) => {
    let best: { href: string; score: number } | null = null;
    for (const c of children) {
      const u = new URL(c.href, "http://x");
      if (u.pathname !== here.path) continue;
      if ([...u.searchParams].some(([k, v]) => here.params.get(k) !== v)) continue;
      if (u.hash && u.hash !== here.hash) continue;
      const score = [...u.searchParams].length + (u.hash ? 1 : 0);
      if (!best || score > best.score) best = { href: c.href, score };
    }
    return best?.href ?? null;
  };
  const router = useRouter();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [scale, setScale] = useState("100%");
  const [isDark, setIsDark] = useState(false);
  // Sidebar dropdowns the learner opened or closed by hand (otherwise the active one is open).
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  // The course in the address (/exam/<slug>/…) decides the sidebar. The shell's course list is loaded once and
  // is not reloaded on in-app navigation, so a course just opened (and enrolled) may be missing from it: fall back
  // to the full catalogue, and remember the last course for pages outside /exam (dashboard, profile, …).
  const pathSlug = activeExamSlug ?? pathname.match(/^\/exam\/([^/?#]+)/)?.[1];
  const [lastSlug, setLastSlug] = useState<string | undefined>(pathSlug);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (pathSlug) setLastSlug(pathSlug);
  }, [pathSlug]);
  const wantedSlug = pathSlug ?? lastSlug;
  const findExam = (slug?: string) => (slug ? enrolledExams.find((e) => e.slug === slug) ?? catalogExams.find((e) => e.slug === slug) : undefined);
  const currentExam = findExam(wantedSlug) ?? enrolledExams[0] ?? { id: 0, slug: "nclex-rn", name: "NCLEX-RN", shortName: "NCLEX-RN" };
  const courseOptions = enrolledExams.some((e) => e.slug === currentExam.slug) ? enrolledExams : [currentExam, ...enrolledExams];

  const isStaff = user.role !== "student";
  const inAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScale(localStorage.getItem("qx-text") || "100%");
      setIsDark(document.documentElement.dataset.theme === "dark");
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggleTheme() {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const stored = localStorage.getItem("qx-theme");
    const currentlyDark = stored ? stored === "dark" : systemDark;
    const target = currentlyDark ? "light" : "dark";
    const systemScheme = systemDark ? "dark" : "light";

    const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
    if (target === systemScheme) {
      localStorage.removeItem("qx-theme");
      if (meta) meta.content = "light dark";
    } else {
      localStorage.setItem("qx-theme", target);
      if (meta) meta.content = target;
    }

    if (target === "dark") {
      document.documentElement.dataset.theme = "dark";
      setIsDark(true);
    } else {
      delete document.documentElement.dataset.theme;
      setIsDark(false);
    }
  }

  function cycleTextScale() {
    const idx = TEXT_SCALES.findIndex((s) => s.value === scale);
    const next = TEXT_SCALES[(idx + 1) % TEXT_SCALES.length]!;
    setScale(next.value);
    document.documentElement.style.setProperty("--qx-text-scale", next.value);
    try {
      localStorage.setItem("qx-text", next.value);
    } catch {
      // ignore
    }
  }

  const slug = currentExam.slug;

  type NavItem = { href: string; label: string; icon: typeof Activity; children?: NavChild[]; module?: string };
  // Per-course menu (Practice, Review, Resources, Help), shaped by the course type; see components/exam-menu.ts.
  const navGroups = buildExamMenu(currentExam);
  const courseTheme = !inAdmin && pathname.startsWith("/exam/") && !STANDARD_THEME_COURSES.has(currentExam.slug);
  // Exactly one item is highlighted: the link that matches the current address most closely.
  const examHome = `/exam/${slug}`;
  const activeExamHref = (() => {
    const search = here.params.toString();
    let best: { href: string; score: number } | null = null;
    for (const item of navGroups.flatMap((g) => g.items)) {
      const score = item.href === examHome ? (here.path === examHome ? 1 : -1) : matchScore(item.href, here.path, search);
      if (score >= 0 && (!best || score > best.score)) best = { href: item.href, score };
    }
    return best?.href ?? null;
  })();
  const adminNav: NavItem[] = [
    { module: "dashboard", href: "/admin", label: "Overview", icon: ShieldAlert },
    {
      href: "/admin/questions",
      module: "questions",
      label: "Questions",
      icon: CheckSquare,
      children: [
        { href: "/admin/questions", label: "Needs attention" },
        { href: "/admin/questions?status=all", label: "All questions" },
        { href: "/admin/questions?status=published", label: "Published" },
        { href: "/admin/questions?status=draft", label: "Drafts" },
        { href: "/admin/questions/new", label: "Add a question" },
      ],
    },
    {
      href: "/admin/content",
      module: "lessons",
      label: "Lessons & cards",
      icon: BookOpen,
      children: [
        { href: "/admin/content#ai-generate", label: "Generate with AI" },
        { href: "/admin/content#new-material", label: "Add a lesson or cheat sheet" },
        { href: "/admin/content#materials", label: "All lessons & cheat sheets" },
        { href: "/admin/content#flashcards", label: "Flashcards" },
        { href: "/admin/study-notes", label: "Syllabus study notes" },
      ],
    },
    {
      href: "/admin/cases",
      module: "cases",
      label: "Case studies",
      icon: FlaskConical,
      children: [
        { href: "/admin/cases", label: "All case studies" },
        { href: "/admin/cases#new-case", label: "Add a case study" },
      ],
    },
    {
      href: "/admin/library",
      module: "media",
      label: "Media",
      icon: Images,
      children: [
        { href: "/admin/library", label: "Media library (uploads)" },
        { href: "/admin/videos", label: "Video studio" },
        { href: "/admin/media", label: "Clinical image gallery" },
        { href: "/admin/media#new-image", label: "Add a clinical image" },
      ],
    },
    { module: "exams", href: "/admin/courses", label: "Courses", icon: GraduationCap },
    {
      href: "/admin/taxonomy",
      module: "taxonomy",
      label: "Subjects & topics",
      icon: FolderTree,
      children: [
        { href: "/admin/taxonomy", label: "Everything" },
        { href: "/admin/taxonomy?kind=category", label: "Categories" },
        { href: "/admin/taxonomy?kind=subject", label: "Subjects" },
        { href: "/admin/taxonomy?kind=topic", label: "Topics" },
      ],
    },
    { module: "people", href: "/admin/people", label: "People & access", icon: Users },
    {
      href: "/admin/settings",
      module: "settings",
      label: "Settings",
      icon: Settings,
      children: [
        { href: "/admin/settings#access", label: "Free study pass" },
        { href: "/admin/settings#readiness", label: "Readiness exam rules" },
        { href: "/admin/settings#readiness-order", label: "Readiness question order" },
        { href: "/admin/settings#instructions", label: "Exam instructions" },
      ],
    },
    {
      href: "/admin/finance",
      module: "finance",
      label: "Payments",
      icon: Wallet,
      children: [
        { href: "/admin/finance", label: "Transactions" },
        { href: "/admin/finance?tab=reports", label: "Reports" },
        { href: "/admin/finance?tab=settings", label: "Razorpay & GST" },
      ],
    },
    { module: "plans", href: "/admin/plans", label: "Plans", icon: BadgePercent },
    { module: "plans", href: "/admin/coupons", label: "Coupons", icon: Ticket },
    { module: "translations", href: "/admin/translations", label: "Translations", icon: Languages },
    { module: "exams", href: "/admin/papers", label: "Exam builder", icon: ClipboardCheck },
    { module: "dashboard", href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    { module: "testimonials", href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { module: "import", href: "/admin/import-export", label: "Import & export", icon: FileSpreadsheet },
    { module: "ai", href: "/admin/ai", label: "AI drafts", icon: Sparkles },
    { module: "roles", href: "/admin/roles", label: "Roles & permissions", icon: ShieldCheck },
    { module: "trash", href: "/admin/trash", label: "Recycle bin", icon: Trash2 },
    { module: "audit", href: "/admin/audit", label: "Audit log", icon: History },
  ];

  /** One sidebar entry; entries with children become a dropdown (open when active or opened by hand). */
  const renderNavItem = (item: NavItem, active: boolean, onNavigate?: () => void, compact = false) => {
    const Icon = item.icon;
    const rowCls = `flex items-center gap-3 rounded-xl px-3 ${compact ? "py-2" : "py-2.5"} text-sm font-medium transition ${
      active ? "bg-white/15 text-white" : "text-sidebar-fg/85 hover:bg-white/10 hover:text-white"
    }`;
    const loading = pendingPath === item.href;
    if (!item.children?.length) {
      return (
        <Link key={item.href} href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={rowCls}>
          {loading ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" /> : courseTheme ? <span className="qx-emoji" aria-hidden>{navEmoji(item.label)}</span> : <Icon className="h-4 w-4 shrink-0" />}
          {item.label}
        </Link>
      );
    }
    const open = openGroups[item.href] ?? active;
    return (
      <div key={item.href}>
        <div className={`${rowCls} pr-1.5`} data-current={active ? "true" : undefined}>
          <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className="flex min-w-0 flex-1 items-center gap-3">
            {loading ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" /> : courseTheme ? <span className="qx-emoji" aria-hidden>{navEmoji(item.label)}</span> : <Icon className="h-4 w-4 shrink-0" />}
            <span className="truncate">{item.label}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpenGroups((g) => ({ ...g, [item.href]: !open }))}
            aria-expanded={open}
            aria-label={`${open ? "Hide" : "Show"} ${item.label} options`}
            className="rounded-lg p-1 text-sidebar-fg/70 hover:bg-white/10 hover:text-white"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </div>
        {open && (
          <ul className="mb-1 ml-5 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
            {item.children.map((c, _i, all) => {
              const childActive = activeChildHref(all) === c.href;
              return (
                <li key={c.href + c.label}>
                  <Link
                    href={c.href}
                    onClick={onNavigate}
                    aria-current={childActive ? "page" : undefined}
                    className={`block truncate rounded-lg px-2.5 py-1.5 text-[0.82rem] transition ${
                      childActive ? "bg-white/10 font-semibold text-white" : "text-sidebar-fg/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {c.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  };

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col justify-between text-sidebar-fg">
      <div className="space-y-5 overflow-y-auto px-3 py-5">
        {courseTheme ? (
          <div className="px-1">
            <Link href="/dashboard" onClick={onNavigate} className="qx-back">
              &larr; All courses
            </Link>
            <Link href={`/exam/${currentExam.slug}`} onClick={onNavigate} className="qx-logo">
              QREXq<small>{currentExam.categoryName?.replace(/ Examinations$/, "") ?? "Exam preparation"}</small>
            </Link>
          </div>
        ) : (
        <div className="px-2">
          <Link href="/dashboard" onClick={onNavigate} className="flex items-center gap-2.5 text-lg font-bold text-white">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <div className="leading-none">QREXq</div>
              <div className="mt-0.5 text-[11px] font-normal text-sidebar-muted">
                {inAdmin ? "Content admin" : "Exam preparation"}
              </div>
            </div>
          </Link>
        </div>
        )}

        {inAdmin ? (
          <>
            <Link
              href={`/exam/${slug}`}
              onClick={onNavigate}
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-sidebar-fg/80 hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to learning
            </Link>
            <nav aria-label="Administration" className="space-y-1">
              {adminNav.filter((item) => !item.module || !user.adminModules || user.adminModules.includes(item.module)).map((item) => renderNavItem(item, item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href), onNavigate))}
            </nav>
          </>
        ) : (
          <>
            <div className="px-1">
              <label
                htmlFor="sidebar-exam-switch"
                className="mb-1 block px-1 [[data-course-theme]_&]:sr-only text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted"
              >
                Course
              </label>
              <select
                id="sidebar-exam-switch"
                value={currentExam.slug}
                onChange={(e) => {
                  onNavigate?.();
                  router.push(e.target.value === ADD_COURSE ? "/dashboard" : `/exam/${e.target.value}`);
                }}
                className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white outline-none focus:border-white/40"
              >
                {courseOptions.map((ex) => (
                  <option key={ex.slug} value={ex.slug} className="text-slate-900">
                    {ex.name}
                  </option>
                ))}
                <option value={ADD_COURSE} className="text-slate-900">
                  + Add or switch course…
                </option>
              </select>
            </div>

            <Link
              href={`/exam/${slug}/create`}
              onClick={onNavigate}
              className="qx-create flex items-center justify-center gap-2 rounded-xl bg-[#5b4ee6] px-3 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_#3f33b3] transition hover:bg-[#6a5ef0] active:translate-y-px active:shadow-none"
            >
              <Plus className="h-4 w-4" />
              Create Test
            </Link>

            <nav aria-label="Exam preparation" className="space-y-4">
              {navGroups.map((group) => (
                <div key={group.title} className="space-y-0.5">
                  {group.title && (
                    <div className="px-3 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted">
                      {group.title}
                    </div>
                  )}
                  {group.items.map((item) =>
                    renderNavItem(item, item.href === activeExamHref, onNavigate, true),
                  )}
                </div>
              ))}
            </nav>
          </>
        )}
      </div>

      <div className="space-y-1 border-t border-white/10 p-3">
        {access.status === "trial" && !courseTheme && (
          <Link
            href="/plans"
            onClick={onNavigate}
            className="mb-1 flex items-center justify-between gap-2 rounded-lg border border-amber-300/25 bg-amber-400/10 px-3 py-2 text-[11px] font-semibold text-amber-100 hover:bg-amber-400/15"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Free study pass
            </span>
            <span className="rounded-full bg-amber-300/20 px-2 py-0.5 tabular-nums">
              {access.daysLeft}d left
            </span>
          </Link>
        )}
        {courseTheme && (access.status === "free" || access.status === "trial") && (
          <div className="qx-up">
            {access.status === "trial"
              ? `Free study pass: ${access.daysLeft} day${access.daysLeft === 1 ? "" : "s"} left. Upgrade to keep instant access to all content and features.`
              : "Upgrade your membership to get instant access to all content and features."}
            <Link href="/plans" onClick={onNavigate} className="qx-up-btn">
              Upgrade
            </Link>
          </div>
        )}
        {access.status === "free" && !courseTheme && (
          <Link
            href="/plans"
            onClick={onNavigate}
            className="mb-1 flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-semibold text-sidebar-fg hover:bg-white/10"
          >
            <span>Free plan</span>
            <span className="text-accent">Upgrade</span>
          </Link>
        )}
        {!inAdmin && (
          <Link
            href="/billing"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-sidebar-fg/80 hover:bg-white/10 hover:text-white"
          >
            <Receipt className="h-3.5 w-3.5" />
            Billing & invoices
          </Link>
        )}
        {isStaff && !inAdmin && (
          <Link
            href="/admin"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-sidebar-fg/80 hover:bg-white/10 hover:text-white"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            Content admin
          </Link>
        )}
        <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
          <Link href="/profile" onClick={onNavigate} className="flex min-w-0 items-center gap-2 text-white" title="Profile & goals">
            <User className="h-4 w-4 shrink-0" />
            <span className="truncate text-xs font-semibold">{user.name}</span>
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              title="Sign out"
              aria-label="Sign out"
              className="rounded-lg p-1.5 text-sidebar-fg hover:bg-white/15 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground" data-course-theme={courseTheme ? "" : undefined}>
      <aside className="no-print hidden bg-sidebar lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        {renderSidebarContent()}
      </aside>

      <dialog
        ref={drawerRef}
        aria-label="Main navigation menu"
        className="m-0 h-full max-h-full w-72 max-w-[85vw] bg-sidebar p-0 text-sidebar-fg open:flex open:flex-col"
      >
        <div className="flex items-center justify-end border-b border-white/10 p-2">
          <button
            type="button"
            onClick={() => drawerRef.current?.close()}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {/* eslint-disable-next-line react-hooks/refs */}
        <div className="flex-1 overflow-y-auto">{renderSidebarContent(() => drawerRef.current?.close())}</div>
      </dialog>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="no-print sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => drawerRef.current?.showModal()}
              aria-label="Open navigation menu"
              className="rounded-xl border border-border p-2 hover:bg-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            {!inAdmin && (
              <Link href={`/exam/${currentExam.slug}`} className="text-sm font-semibold hover:underline">
                {currentExam.name}
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link href="/notifications" className="relative rounded-xl border border-border p-2 hover:bg-muted" aria-label={`Notifications${unreadNotifications ? `, ${unreadNotifications} unread` : ""}`}>
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">{unreadNotifications > 9 ? "9+" : unreadNotifications}</span>}
            </Link>
            <button
              type="button"
              onClick={cycleTextScale}
              title={`Text size (${scale}) — click to change`}
              aria-label={`Change text size, current ${scale}`}
              className="btn btn-secondary btn-sm font-mono"
            >
              <Type className="h-3.5 w-3.5" />
              <span>{TEXT_SCALES.find((s) => s.value === scale)?.label ?? "A"}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="btn btn-secondary btn-sm"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {courseTheme && (
              <Link href="/profile" className="qx-av" title="Profile & goals" aria-label="Profile & goals">
                {user.name.trim().charAt(0).toUpperCase() || "?"}
              </Link>
            )}
          </div>
        </header>

        {!inAdmin && access.status === "trial" && (
          <div className="no-print border-b border-amber-500/25 bg-amber-500/10 px-4 py-2 text-xs sm:px-6">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-medium text-amber-900 dark:text-amber-100">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-300" />
                <span>
                  <strong>7-day free study pass</strong> · {access.daysLeft} day{access.daysLeft === 1 ? "" : "s"} left. Every course,
                  readiness examination, case study and flashcard is unlocked.
                </span>
              </p>
              <Link href="/plans" className="inline-flex shrink-0 items-center gap-1 font-semibold text-amber-800 hover:underline dark:text-amber-200">
                View plans <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        )}
        {!inAdmin && access.status === "free" && (
          <div className="no-print border-b border-border bg-surface-muted px-4 py-2 text-xs sm:px-6">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
              <p className="muted">
                Your free pass has ended. Lessons, cheat sheets, 3 CAT Readiness Exams and {access.questionLimit} practice questions a day stay free.
              </p>
              <Link href="/plans" className="inline-flex shrink-0 items-center gap-1 font-semibold text-accent hover:underline">
                Unlock timed exams <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>

        <footer className="no-print border-t border-border px-4 py-4 text-xs muted sm:px-6">
          <p className="mx-auto max-w-5xl">
            Independent practice platform. Not affiliated with or endorsed by NCSBN, Pearson VUE, NBME, IELTS, OET, ETS, AAMC,
            College Board, or AICPA.
          </p>
        </footer>
      </div>
    </div>
  );
}
