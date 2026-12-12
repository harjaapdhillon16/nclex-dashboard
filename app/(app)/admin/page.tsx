import Link from "next/link";
import { formatMoney } from "@/lib/billing";
import { can, requirePermission } from "@/lib/permissions";
import { ROLE_LABELS } from "@/lib/permission-defs";
import { asc, desc, eq, sql } from "drizzle-orm";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  FlaskConical,
  FolderTree,
  GraduationCap,
  Images,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";
import { db } from "@/lib/db";
import {
  auditLogs,
  caseStudies,
  examCategories,
  exams,
  flashcards,
  medicalImages,
  questionReports,
  questions,
  results,
  studyMaterials,
  tests,
  users,
} from "@/lib/db/schema";
import { nowMs } from "@/lib/time";
import { resolveQuestionReportAction } from "./actions";

export const metadata = { title: "Admin overview" };

/** A course is "Ready" once it has enough questions AND at least one lesson. */
const READY_QUESTIONS = 50;
const IN_REVIEW = ["draft", "initial_review", "clinical_review", "editorial_review", "approved", "revision_requested"];

function health(published: number, lessons: number): { label: "Ready" | "Thin" | "Empty"; cls: string } {
  if (published === 0) return { label: "Empty", cls: "bg-rose-500/15 text-rose-700 dark:text-rose-300" };
  if (published < READY_QUESTIONS || lessons === 0)
    return { label: "Thin", cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300" };
  return { label: "Ready", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" };
}

const QUICK_ACTIONS = [
  { href: "/admin/questions/new", label: "Write a question", detail: "Stem, options, rationale, image", icon: PlusCircle },
  { href: "/admin/content", label: "Add a lesson", detail: "Notes, guides and cheat sheets", icon: BookOpen },
  { href: "/admin/media", label: "Add a clinical image", detail: "ECG, diagram or upload", icon: Images },
  { href: "/admin/cases", label: "Add a case study", detail: "NGN multi-step cases", icon: FlaskConical },
  { href: "/admin/courses", label: "Manage courses", detail: "Create, edit and hide exams", icon: GraduationCap },
  { href: "/admin/taxonomy", label: "Subjects & topics", detail: "Rename and reweight nodes", icon: FolderTree },
  { href: "/admin/people", label: "People & access", detail: "Roles, trials and subscriptions", icon: Users },
  { href: "/admin/settings", label: "Platform settings", detail: "Trial length and free limits", icon: Settings },
  { href: "/admin/import-export", label: "Import & export", detail: "CSV, JSON and XLSX", icon: FileSpreadsheet },
];

export default async function AdminHomePage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const sp = await searchParams;
  const staff = await requirePermission("dashboard", "view");
  const canFinance = await can(staff, "finance", "view");
  const rev = canFinance
    ? (
        await db.execute<{ currency: string; month: number; paid30: number; failed30: number }>(sql`
          select currency,
            coalesce(sum(total_cents - refunded_cents) filter (where paid_at >= date_trunc('month', now())), 0)::int as month,
            count(*) filter (where paid_at > now() - interval '30 days')::int as paid30,
            count(*) filter (where status = 'failed' and created_at > now() - interval '30 days')::int as failed30
          from payments group by currency order by month desc limit 1`)
      ).rows[0]
    : undefined;
  const totalsRes = await db.execute<{
    students: number; active30: number; exams: number; subjects: number; topics: number; questions: number; cases: number;
    flashcards: number; videos: number; subs: number; trash: number;
  }>(sql`
    select
      (select count(*)::int from users where role = 'student') as students,
      (select count(distinct user_id)::int from test_answers where answered_at > now() - interval '30 days') as active30,
      (select count(*)::int from exams where status <> 'trashed') as exams,
      (select count(*)::int from taxonomy where kind in ('category','section','subject','system')) as subjects,
      (select count(*)::int from taxonomy where kind in ('topic','subtopic')) as topics,
      (select count(*)::int from questions where status <> 'trashed') as questions,
      (select count(*)::int from case_studies where status <> 'trashed') as cases,
      (select count(*)::int from flashcards where status <> 'trashed') as flashcards,
      (select count(*)::int from study_materials where kind = 'video' and status <> 'trashed') as videos,
      (select count(*)::int from subscriptions where status = 'active') as subs,
      (select count(*)::int from trash_items) as trash`);
  const T = totalsRes.rows[0]!;

  const [allExams, categories, qStatus, lessonRows, cardRows, imageRows, caseRows, openReports, userRows, recentAudit, testRows, resultRows, subjectRows] = await Promise.all([
    db.select().from(exams).orderBy(asc(exams.displayOrder)),
    db.select().from(examCategories).orderBy(asc(examCategories.displayOrder)),
    db.select({ examId: questions.examId, status: questions.status, n: sql<number>`count(*)::int` }).from(questions).groupBy(questions.examId, questions.status),
    db.select({ examId: studyMaterials.examId, n: sql<number>`count(*)::int` }).from(studyMaterials).where(eq(studyMaterials.status, "published")).groupBy(studyMaterials.examId),
    db.select({ examId: flashcards.examId, n: sql<number>`count(*)::int` }).from(flashcards).where(eq(flashcards.status, "published")).groupBy(flashcards.examId),
    db.select({ n: sql<number>`count(*)::int` }).from(medicalImages).where(eq(medicalImages.status, "published")),
    db.select({ n: sql<number>`count(*)::int` }).from(caseStudies).where(eq(caseStudies.status, "published")),
    db
      .select({
        id: questionReports.id,
        reason: questionReports.reason,
        body: questionReports.body,
        createdAt: questionReports.createdAt,
        code: questions.code,
        stem: questions.stem,
      })
      .from(questionReports)
      .leftJoin(questions, eq(questions.id, questionReports.questionId))
      .where(eq(questionReports.status, "open"))
      .orderBy(desc(questionReports.createdAt))
      .limit(8),
    db.select().from(users).orderBy(desc(users.createdAt)).limit(250),
    db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(12),
    db.select({ n: sql<number>`count(*)::int` }).from(tests),
    db.select({ n: sql<number>`count(*)::int`, avg: sql<number>`coalesce(avg(percent),0)::float` }).from(results),
    db.execute<{ name: string; total: number; correct: number }>(sql`
      SELECT tx.name, count(*)::int total, count(*) FILTER (WHERE ta.is_correct)::int correct
      FROM test_answers ta
      JOIN questions q ON q.id = ta.question_id
      JOIN taxonomy tx ON tx.id = q.subject_id
      WHERE ta.submitted = true AND ta.response IS NOT NULL
      GROUP BY tx.name
      ORDER BY total DESC
      LIMIT 8`),
  ]);

  const catById = new Map(categories.map((c) => [c.id, c.name]));
  const published = new Map<number, number>();
  const inReview = new Map<number, number>();
  let totalQuestions = 0;
  let totalPublished = 0;
  for (const r of qStatus) {
    totalQuestions += r.n;
    if (r.status === "published") {
      published.set(r.examId, (published.get(r.examId) ?? 0) + r.n);
      totalPublished += r.n;
    } else if (IN_REVIEW.includes(r.status)) inReview.set(r.examId, (inReview.get(r.examId) ?? 0) + r.n);
  }
  const lessons = new Map(lessonRows.map((r) => [r.examId, r.n]));
  const totalLessons = lessonRows.reduce((n, r) => n + r.n, 0);
  const totalCards = cardRows.reduce((n, r) => n + r.n, 0);
  const queueTotal = [...inReview.values()].reduce((a, b) => a + b, 0);
  const now = nowMs();
  const activeTrials = userRows.filter((u) => u.subscriptionStatus === "trial" && u.trialEndsAt && u.trialEndsAt.getTime() > now).length;
  const images = Number(imageRows[0]?.n ?? 0);
  const cases = Number(caseRows[0]?.n ?? 0);
  const totalTests = Number(testRows[0]?.n ?? 0);
  const completedTests = Number(resultRows[0]?.n ?? 0);
  const completionRate = totalTests ? Math.round((completedTests / totalTests) * 100) : 0;
  const averageScore = Math.round(Number(resultRows[0]?.avg ?? 0));
  const paidUsers = userRows.filter((u) => ["active", "single", "bundle", "all_access", "institution"].includes(u.subscriptionStatus)).length;

  const order = { Empty: 0, Thin: 1, Ready: 2 } as const;
  const rows = [...allExams].sort(
    (a, b) =>
      order[health(published.get(a.id) ?? 0, lessons.get(a.id) ?? 0).label] -
        order[health(published.get(b.id) ?? 0, lessons.get(b.id) ?? 0).label] || a.displayOrder - b.displayOrder,
  );
  const counts = { Empty: 0, Thin: 0, Ready: 0 };
  for (const e of allExams) counts[health(published.get(e.id) ?? 0, lessons.get(e.id) ?? 0).label]++;

  const kpis = [
    { label: "Questions", value: totalQuestions, sub: `${totalPublished} published`, icon: ClipboardList, href: "/admin/questions" },
    { label: "Lessons & guides", value: totalLessons, sub: `${totalCards} flashcards`, icon: BookOpen, href: "/admin/content" },
    { label: "Clinical images", value: images, sub: `${cases} case studies`, icon: Images, href: "/admin/media" },
    { label: "People", value: userRows.length, sub: `${activeTrials} active free passes`, icon: Users, href: "/admin/people" },
  ];

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">Centralized admin</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Admin workspace</h1>
          <p className="max-w-2xl text-sm muted">
            Manage every question, explanation, image, subject, topic, course, person and access pass from one place. Changes appear
            in the learner app immediately.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/questions/new" className="btn btn-primary btn-sm"><PlusCircle className="h-3.5 w-3.5" /> New question</Link>
          <Link href="/admin/questions" className="btn btn-secondary btn-sm">Review queue ({queueTotal})</Link>
        </div>
      </header>

      {sp.denied && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
          Your role does not allow that ({sp.denied.replace(".", ": ")}). Ask a Super Admin to change your permissions.
        </div>
      )}
      {staff.role !== "admin" && (
        <div className="rounded-xl border border-border bg-surface-muted px-4 py-3 text-xs">
          You are signed in as <strong>{ROLE_LABELS[staff.role]}</strong>. The menu shows only the areas your role can use.
        </div>
      )}

      {/* Platform totals */}
      <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {([
          ["Students", T.students, "/admin/people"],
          ["Active (30 days)", T.active30, "/admin/people"],
          ["Exams", T.exams, "/admin/courses"],
          ["Subjects", T.subjects, "/admin/taxonomy?kind=subject"],
          ["Topics", T.topics, "/admin/taxonomy?kind=topic"],
          ["Questions", T.questions, "/admin/questions?status=all"],
          ["Case studies", T.cases, "/admin/cases"],
          ["Flashcards", T.flashcards, "/admin/content#flashcards"],
          ["Videos", T.videos, "/admin/content#materials"],
          ["Active subscriptions", T.subs, "/admin/people"],
          ["In recycle bin", T.trash, "/admin/trash"],
        ] as const).map(([label, value, href]) => (
          <Link key={label} href={href} className="rounded-xl border border-border bg-surface px-3.5 py-3 transition hover:border-accent/50">
            <div className="text-xl font-extrabold tabular-nums">{Number(value).toLocaleString()}</div>
            <div className="text-[11px] font-semibold muted">{label}</div>
          </Link>
        ))}
        {canFinance && (
          <Link href="/admin/finance" className="rounded-xl border border-border px-3.5 py-3 hover:border-accent/40">
            <div className="text-xl font-extrabold tabular-nums">{rev ? formatMoney(rev.month, rev.currency) : "—"}</div>
            <div className="text-[11px] font-semibold muted">
              Revenue this month{rev ? ` · ${rev.paid30} paid, ${rev.failed30} failed (30d)` : ""}
            </div>
          </Link>
        )}
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className="panel group p-4 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-subtle text-accent"><k.icon className="h-4 w-4" /></span>
              <ArrowRight className="h-4 w-4 text-foreground/25 transition group-hover:text-accent" />
            </div>
            <div className="mt-3 text-2xl font-extrabold tabular-nums">{k.value.toLocaleString()}</div>
            <div className="text-[11px] font-semibold">{k.label}</div>
            <div className="text-[10px] muted">{k.sub}</div>
          </Link>
        ))}
      </section>

      <section className="panel panel-pad space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="h-section">Platform analytics</h2>
            <p className="text-xs muted">Live candidate activity across every course.</p>
          </div>
          <span className="chip text-[10px]">{allExams.length} exam modules · {totalTests} tests started</span>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["Registered candidates", userRows.length, `${activeTrials} active trials`],
            ["Paid subscribers", paidUsers, `${userRows.length - paidUsers} free / trial`],
            ["Exam completion rate", `${completionRate}%`, `${completedTests} of ${totalTests} tests completed`],
            ["Average score", `${averageScore}%`, "All completed assessments"],
          ].map(([label, value, sub]) => (
            <div key={label as string} className="rounded-xl border border-border bg-muted/20 p-3">
              <div className="text-2xl font-extrabold tabular-nums">{value}</div>
              <div className="text-[11px] font-semibold">{label}</div>
              <div className="text-[10px] muted">{sub}</div>
            </div>
          ))}
        </div>
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide muted">Subject-wise performance (all candidates)</div>
          {subjectRows.rows.length === 0 ? (
            <p className="text-xs muted">No submitted answers yet.</p>
          ) : (
            <div className="grid gap-2.5 md:grid-cols-2">
              {subjectRows.rows.map((s) => {
                const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
                return (
                  <div key={s.name} className="flex items-center gap-3 text-xs">
                    <span className="w-36 shrink-0 truncate font-medium">{s.name}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full ${pct >= 75 ? "bg-emerald-500" : pct >= 60 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-12 text-right font-bold tabular-nums">{pct}%</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="h-section">Quick actions</h2>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          {QUICK_ACTIONS.map((a) => (
            <Link key={a.href} href={a.href} className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-3 transition hover:border-accent/40 hover:bg-muted/30">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent"><a.icon className="h-4 w-4" /></span>
              <span className="min-w-0">
                <span className="block text-xs font-bold">{a.label}</span>
                <span className="block text-[10px] leading-snug muted">{a.detail}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="panel panel-pad space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="h-section">Content health by course</h2>
            <p className="text-xs muted">
              {counts.Ready} ready · {counts.Thin} thin · {counts.Empty} empty. Weakest courses are listed first.
            </p>
          </div>
          <Link href="/admin/courses" className="text-xs font-semibold text-accent hover:underline">Manage courses →</Link>
        </div>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Content by course">
          <table className="table text-xs">
            <thead>
              <tr>
                <th>Course</th>
                <th>Status</th>
                <th className="text-right">Live questions</th>
                <th className="text-right">In review</th>
                <th className="text-right">Lessons</th>
                <th className="text-right">Flashcards</th>
                <th className="text-right">Edit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => {
                const p = published.get(e.id) ?? 0;
                const l = lessons.get(e.id) ?? 0;
                const h = health(p, l);
                const r = inReview.get(e.id) ?? 0;
                return (
                  <tr key={e.id}>
                    <th className="text-left">
                      <Link href={`/admin/questions?exam=${e.slug}`} className="font-semibold hover:text-accent hover:underline">{e.name}</Link>
                      <div className="font-normal muted">{catById.get(e.categoryId)}{e.status !== "published" && ` · ${e.status}`}</div>
                    </th>
                    <td><span className={`chip text-[10px] font-semibold ${h.cls}`}>{h.label}</span></td>
                    <td className="text-right font-semibold tabular-nums">{p}</td>
                    <td className="text-right tabular-nums">{r > 0 ? <Link href={`/admin/questions?exam=${e.slug}`} className="text-accent hover:underline">{r}</Link> : <span className="muted">0</span>}</td>
                    <td className="text-right tabular-nums">{l}</td>
                    <td className="text-right tabular-nums">{cardRows.find((c) => c.examId === e.id)?.n ?? 0}</td>
                    <td className="text-right"><Link href="/admin/courses" className="text-[11px] font-semibold text-accent hover:underline">Open</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[10px] faint">Ready = at least {READY_QUESTIONS} live questions and one lesson. Thin = below that. Empty = no live questions.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="panel panel-pad space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="h-section">Reported questions ({openReports.length} open)</h2>
            <Link href="/admin/questions" className="text-xs font-semibold text-accent hover:underline">Question queue →</Link>
          </div>
          {openReports.length === 0 ? (
            <p className="text-xs muted">Nothing reported. Learners can flag an item while reviewing an answer.</p>
          ) : (
            <ul className="divide-y divide-border text-xs">
              {openReports.map((r) => (
                <li key={r.id} className="flex items-start justify-between gap-3 py-3">
                  <div className="min-w-0 space-y-0.5">
                    <div>
                      <span className="font-mono font-bold text-accent">{r.code}</span>{" "}
                      <span className="chip">{r.reason}</span>
                    </div>
                    <p className="line-clamp-1 font-medium">{r.stem}</p>
                    {r.body && <p className="muted">{r.body}</p>}
                  </div>
                  <form action={resolveQuestionReportAction} className="shrink-0">
                    <input type="hidden" name="reportId" value={r.id} />
                    <button type="submit" className="btn btn-secondary btn-sm"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Resolve</button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel panel-pad space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="h-section">People</h2>
            <Link href="/admin/people" className="text-xs font-semibold text-accent hover:underline">Manage access →</Link>
          </div>
          <p className="text-xs muted">{userRows.length} accounts · {activeTrials} active free passes · {userRows.filter((u) => u.role !== "student").length} staff</p>
          <ul className="divide-y divide-border text-xs">
            {userRows.slice(0, 6).map((u) => (
              <li key={u.id} className="flex items-center justify-between gap-2 py-2">
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{u.name}</span>
                  <span className="block truncate muted">{u.email}</span>
                </span>
                <span className="chip shrink-0 text-[10px]">{u.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <details className="panel panel-pad">
        <summary className="cursor-pointer select-none text-sm font-bold">Recent admin activity</summary>
        <ul className="mt-3 divide-y divide-border text-xs">
          {recentAudit.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-3 py-2">
              <span>
                <span className="font-mono font-semibold text-accent">{a.action}</span>
                <span className="muted"> {a.entity ?? "system"}{a.entityId ? ` #${a.entityId}` : ""}</span>
              </span>
              <span className="muted shrink-0">{a.createdAt.toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
