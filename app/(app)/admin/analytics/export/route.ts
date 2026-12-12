import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { itemAnalysis } from "@/lib/platform-analytics";

const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET() {
  const user = await getCurrentUser();
  if (!(await can(user, "dashboard", "view"))) return new Response("Forbidden", { status: 403 });
  const rows = await itemAnalysis(5000);
  const lines = [["question_id", "code", "course", "type", "flag", "answers", "percent_correct", "discrimination", "avg_time_sec", "open_reports", "stem"].join(",")];
  for (const q of rows) lines.push([q.id, q.code, q.course, q.type, q.flag, q.n, (q.p * 100).toFixed(1), q.disc?.toFixed(3) ?? "", Math.round(q.avg_time), q.reports, q.stem].map(csv).join(","));
  return new Response(lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="item-analysis.csv"' } });
}
