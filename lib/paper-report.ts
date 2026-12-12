import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";

export async function paperAttempts(paperId: number) {
  return (
    await db.execute<{ test_id: number; user_id: string; name: string; email: string; status: string; started_at: string; completed_at: string | null; net_percent: number | null; percent: number | null; passed: boolean | null; correct: number | null; incorrect: number | null; unanswered: number | null; total: number | null; time_sec: number | null }>(sql`
      select t.id as test_id, t.user_id, u.name, u.email, t.status, t.started_at, t.completed_at,
        r.net_percent, r.percent, r.passed, r.correct, r.incorrect, r.unanswered, r.total, t.elapsed_sec as time_sec
      from tests t join users u on u.id = t.user_id left join results r on r.test_id = t.id
      where t.kind = 'paper' and (t.config->>'paperId')::int = ${paperId}
      order by t.started_at desc`)
  ).rows;
}

/** Per-question statistics: difficulty (share correct) and discrimination (top quarter minus bottom quarter). */
export async function paperItems(paperId: number) {
  return (
    await db.execute<{ question_id: number; code: string; stem: string; type: string; n: number; p: number | null; disc: number | null; avg_time: number; skipped: number }>(sql`
      with att as (
        select t.id as test_id, r.net_percent from tests t join results r on r.test_id = t.id
        where t.kind = 'paper' and (t.config->>'paperId')::int = ${paperId}
      ), ranked as (select test_id, ntile(4) over (order by net_percent) as q from att)
      select a.question_id, q.code, q.stem, q.type,
        count(*) filter (where a.response is not null)::int as n,
        avg(case when a.is_correct then 1.0 else 0 end) filter (where a.response is not null)::float as p,
        (avg(case when a.is_correct then 1.0 else 0 end) filter (where rk.q = 4) - avg(case when a.is_correct then 1.0 else 0 end) filter (where rk.q = 1))::float as disc,
        coalesce(avg(a.time_spent_sec), 0)::float as avg_time,
        count(*) filter (where a.response is null)::int as skipped
      from test_answers a join ranked rk on rk.test_id = a.test_id join questions q on q.id = a.question_id
      group by a.question_id, q.code, q.stem, q.type
      order by p asc nulls last`)
  ).rows;
}
