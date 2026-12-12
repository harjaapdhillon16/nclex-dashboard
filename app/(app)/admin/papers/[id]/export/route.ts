import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { paperAttempts, paperItems } from "@/lib/paper-report";

const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!(await can(user, "exams", "view"))) return new Response("Forbidden", { status: 403 });
  const id = Number((await params).id);
  const items = new URL(req.url).searchParams.get("report") === "items";
  const lines: string[] = [];
  if (items) {
    lines.push(["question_id", "code", "type", "answered", "percent_correct", "discrimination", "skipped", "avg_time_sec", "stem"].join(","));
    for (const q of await paperItems(id)) lines.push([q.question_id, q.code, q.type, q.n, q.p == null ? "" : (q.p * 100).toFixed(1), q.disc?.toFixed(3) ?? "", q.skipped, Math.round(q.avg_time), q.stem].map(csv).join(","));
  } else {
    lines.push(["test_id", "name", "email", "status", "started", "submitted", "score_after_negative_marking", "raw_percent", "passed", "correct", "incorrect", "unanswered", "total", "time_min"].join(","));
    for (const r of await paperAttempts(id))
      lines.push([r.test_id, r.name, r.email, r.status, r.started_at, r.completed_at, r.net_percent?.toFixed(1), r.percent?.toFixed(1), r.passed == null ? "" : r.passed ? "yes" : "no", r.correct, r.incorrect, r.unanswered, r.total, r.time_sec ? Math.round(r.time_sec / 60) : ""].map(csv).join(","));
  }
  return new Response(lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="exam-${id}-${items ? "items" : "attempts"}.csv"` } });
}
