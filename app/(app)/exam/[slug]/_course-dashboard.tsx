import Link from "next/link";
import type { ReactNode } from "react";
import type { TestKind } from "@/lib/db/schema";
import type { ExamMenuType } from "@/components/exam-menu";
import type { Unit } from "@/lib/learning-path";
import { startCustomTestAction } from "../../actions";

/**
 * Course home for every course except NCLEX-RN and NCLEX-PN, following the course dashboard in
 * the qrexq-landing prototype: purple gradient canvas, quick-action cards, stat cards, study
 * schedule, subjects and the course's tests. Styles live under `.xd` in app/tailwind.src.css.
 */

type TestRow = { title: string; kind: TestKind; mode: "tutor" | "timed" | "exam"; count: number; minutes: number | null };

export type CourseDashboardProps = {
  exam: { slug: string; name: string; shortName: string; mockQuestionCount: number; durationMinutes: number };
  categoryName: string;
  type: ExamMenuType;
  units: Unit[];
  bankTotal: number;
  lessons: number;
  answered: number;
  accuracy: number;
  readiness: string;
  daysUntilTarget: number | null;
  hasFullAccess: boolean;
  premiumKinds: ReadonlySet<TestKind>;
  earlyAccess: boolean;
  papers: { id: number; title: string; questionCount?: number | null; durationMinutes?: number | null }[];
  syllabus: { topics: number; studied: number } | null;
  recent: { id: number; name: string; n: number; status: string }[];
};

function StartForm({ slug, row, disabled, children }: { slug: string; row: TestRow; disabled: boolean; children: ReactNode }) {
  return (
    <form action={startCustomTestAction}>
      <input type="hidden" name="examSlug" value={slug} />
      <input type="hidden" name="kind" value={row.kind} />
      <input type="hidden" name="mode" value={row.mode} />
      <input type="hidden" name="pool" value="all" />
      <input type="hidden" name="count" value={String(row.count)} />
      {row.minutes ? <input type="hidden" name="timeLimitMin" value={String(row.minutes)} /> : null}
      <button type="submit" disabled={disabled}>
        {children}
      </button>
    </form>
  );
}

function QuickCard({ icon, bg, title, sub, dark }: { icon: string; bg: string; title: string; sub: string; dark?: boolean }) {
  return (
    <span className={`xd-q${dark ? " dk" : ""}`}>
      <i style={{ background: bg }} aria-hidden>
        {icon}
      </i>
      <span>
        <b>{title}</b>
        <span>{sub}</span>
      </span>
    </span>
  );
}

export function CourseDashboard(p: CourseDashboardProps) {
  const { exam, type } = p;
  const base = `/exam/${exam.slug}`;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning!" : hour < 17 ? "Good afternoon!" : "Good evening!";
  const fullTitle = type === "english" ? "Mock Tests" : type === "coursework" ? "Quizzes" : "Full-Length Tests";
  const fullHref = type === "coursework" ? `${base}/practice` : `${base}/practice?full=1`;
  const cap = (n: number) => Math.max(1, Math.min(n, p.bankTotal || n));

  const tests: TestRow[] =
    type === "coursework"
      ? [
          { title: "Chapter Quiz", kind: "tutorial", mode: "tutor", count: cap(10), minutes: null },
          { title: "Subject Test", kind: "custom", mode: "timed", count: cap(25), minutes: 30 },
          { title: "Final Assessment", kind: "mock", mode: "exam", count: cap(exam.mockQuestionCount), minutes: exam.durationMinutes },
        ]
      : type === "english"
        ? [
            { title: "Skill Practice Set", kind: "tutorial", mode: "tutor", count: cap(20), minutes: null },
            { title: "Timed Practice Set", kind: "custom", mode: "timed", count: cap(20), minutes: 30 },
            { title: "Full Mock Test", kind: "mock", mode: "exam", count: cap(exam.mockQuestionCount), minutes: exam.durationMinutes },
          ]
        : [
            { title: "Practice Test", kind: "tutorial", mode: "tutor", count: cap(25), minutes: null },
            { title: "Timed Block", kind: "custom", mode: "timed", count: cap(40), minutes: 60 },
            { title: "Full-Length Test", kind: "mock", mode: "exam", count: cap(exam.mockQuestionCount), minutes: exam.durationMinutes },
          ];

  return (
    <div className="xd">
      <h1>{greeting}</h1>
      <div className="xd-sub">
        {exam.name} dashboard · {p.categoryName}
      </div>

      {p.earlyAccess && (
        <div className="xd-bn">
          <span aria-hidden>✨</span>
          <span>
            <b>Early-access course.</b> {p.lessons} lesson{p.lessons === 1 ? "" : "s"} and {p.bankTotal} practice question
            {p.bankTotal === 1 ? "" : "s"} so far; more are being added.
          </span>
        </div>
      )}

      <div className="xd-qa">
        {p.syllabus && (
          <Link href={`${base}/syllabus`}>
            <QuickCard icon="📖" bg="#e6dcff" title="Start Study" sub={`${p.syllabus.studied.toLocaleString()} of ${p.syllabus.topics.toLocaleString()} topics studied`} />
          </Link>
        )}
        <form action={startCustomTestAction}>
          <input type="hidden" name="examSlug" value={exam.slug} />
          <input type="hidden" name="kind" value="custom" />
          <input type="hidden" name="mode" value="tutor" />
          <input type="hidden" name="pool" value="unused" />
          <input type="hidden" name="count" value="10" />
          <input type="hidden" name="name" value="Daily warm-up" />
          <button type="submit" disabled={p.bankTotal === 0}>
            <QuickCard icon="⚡" bg="#fff1c9" title="Daily Warmup" sub="Study 10 unused questions" />
          </button>
        </form>
        <Link href={`${base}/study-group`}>
          <QuickCard icon="👥" bg="#ffe1d6" title="Study Group" sub={`Join fellow ${exam.shortName} students`} />
        </Link>
        <Link href={fullHref}>
          <QuickCard icon="🖥️" bg="#d6f5e6" title={fullTitle} sub={`Simulate the real ${exam.shortName}`} />
        </Link>
        <Link href={`${base}/tests`}>
          <QuickCard icon="📄" bg="#dde8ff" title="Previous Tests" sub="Review past test attempts" />
        </Link>
        <Link href={`${base}/analytics`}>
          <QuickCard icon="📊" bg="#dde8ff" title="Performance" sub="See your score estimate" />
        </Link>
        <Link href={`${base}/review?saved=1`}>
          <QuickCard icon="🛡️" bg="#3b5bdb" title="Tagged Questions" sub="Questions you saved for later" dark />
        </Link>
      </div>

      <div className="xd-g">
        <div className="xd-c">
          <b>{p.answered ? `${Math.round(p.accuracy * 100)}%` : "–"}</b>
          <span>Average score</span>
        </div>
        <div className="xd-c">
          <b>{p.answered.toLocaleString()}</b>
          <span>Questions done</span>
        </div>
        <div className="xd-c">
          <b>{p.answered ? p.readiness : "–"}</b>
          <span>Readiness</span>
        </div>
        <div className="xd-c">
          <b>{p.daysUntilTarget ?? "–"}</b>
          <span>{p.daysUntilTarget === null ? <Link href="/profile">Set exam date</Link> : "Days to exam"}</span>
        </div>
      </div>

      <h2 className="xd-sec">Study Schedule</h2>
      <div className="xd-empty">
        <div className="ic" aria-hidden>
          🗓️
        </div>
        <h3>Create your personalized {exam.shortName} study schedule</h3>
        <p>Know exactly what to study every day · Personalized to your exam date</p>
        <Link href={`${base}/schedule`} className="xd-btn">
          Create schedule
        </Link>
      </div>

      <h2 className="xd-sec">{type === "english" ? "Skills" : "Subjects"}</h2>
      {p.units.length ? (
        p.units.map((u) => {
          const acc = u.accuracy == null ? null : Math.round(u.accuracy * 100);
          return (
            <Link key={u.id} href={`${base}/learn/${u.id}`} className="xd-row">
              <span className="t">
                {u.name}
                <small>
                  {acc == null ? `Not started · ${u.questionTotal} questions` : `${acc}% accuracy · ${u.answered}/${u.questionTotal} used`}
                </small>
              </span>
              <span className="xd-bar" aria-hidden>
                <i style={{ width: `${acc ?? 0}%` }} />
              </span>
            </Link>
          );
        })
      ) : (
        <div className="xd-row">
          <span className="t">
            Subjects are being added
            <small>Check back soon for this course&apos;s lessons and questions.</small>
          </span>
        </div>
      )}

      <h2 className="xd-sec">{exam.shortName} tests</h2>
      {tests.map((t) => {
        const locked = p.premiumKinds.has(t.kind) && !p.hasFullAccess;
        return (
          <div key={t.title} className="xd-row">
            <span className="t">
              {t.title}
              <small>
                {t.count} questions · {t.minutes ? `${t.minutes} min` : "Untimed"}
              </small>
            </span>
            <span className="xd-tag">{exam.shortName}</span>
            {locked ? (
              <Link href={`/plans?locked=${t.kind}`} className="xd-act">
                Upgrade
              </Link>
            ) : (
              <StartForm slug={exam.slug} row={t} disabled={p.bankTotal === 0}>
                Start
              </StartForm>
            )}
          </div>
        );
      })}
      {p.papers.map((paper) => (
        <Link key={paper.id} href={`${base}/papers`} className="xd-row">
          <span className="t">
            {paper.title}
            <small>Set by your instructors</small>
          </span>
          <span className="xd-tag">Institute</span>
          <span className="xd-act">Open</span>
        </Link>
      ))}

      {p.recent.length > 0 && (
        <>
          <h2 className="xd-sec">
            Recent tests
            <Link href={`${base}/tests`}>All tests →</Link>
          </h2>
          {p.recent.map((t) => (
            <div key={t.id} className="xd-row">
              <span className="t">
                {t.name}
                <small>
                  {t.n} questions · {t.status === "completed" ? "Finished" : "Not finished"}
                </small>
              </span>
              <Link href={t.status === "completed" ? `/test/${t.id}/results` : `/test/${t.id}`} className="xd-act">
                {t.status === "completed" ? "Review" : "Resume"}
              </Link>
            </div>
          ))}
        </>
      )}

    </div>
  );
}
