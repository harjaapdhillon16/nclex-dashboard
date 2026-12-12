import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";

export async function platformKpis() {
  return (
    await db.execute<{ students: number; new7: number; new30: number; dau: number; wau: number; mau: number; answers7: number; tests7: number; acc30: number | null; paid: number }>(sql`
      select
        (select count(*) from users where role = 'student')::int as students,
        (select count(*) from users where role = 'student' and created_at > now() - interval '7 days')::int as new7,
        (select count(*) from users where role = 'student' and created_at > now() - interval '30 days')::int as new30,
        (select count(distinct user_id) from test_answers where answered_at > now() - interval '1 day')::int as dau,
        (select count(distinct user_id) from test_answers where answered_at > now() - interval '7 days')::int as wau,
        (select count(distinct user_id) from test_answers where answered_at > now() - interval '30 days')::int as mau,
        (select count(*) from test_answers where answered_at > now() - interval '7 days')::int as answers7,
        (select count(*) from tests where status = 'completed' and completed_at > now() - interval '7 days')::int as tests7,
        (select avg(case when is_correct then 1.0 else 0 end) * 100 from test_answers where answered_at > now() - interval '30 days' and is_correct is not null)::float as acc30,
        (select count(*) from users where role = 'student' and subscription_status not in ('free', 'trial'))::int as paid`)
  ).rows[0]!;
}

export async function weeklyTrend(weeks = 12) {
  return (
    await db.execute<{ week: string; signups: number; active: number; answers: number; tests: number }>(sql`
      with w as (select generate_series(date_trunc('week', now()) - (${weeks - 1} * interval '1 week'), date_trunc('week', now()), interval '1 week') as week)
      select to_char(w.week, 'YYYY-MM-DD') as week,
        (select count(*) from users u where u.role = 'student' and u.created_at >= w.week and u.created_at < w.week + interval '1 week')::int as signups,
        (select count(distinct a.user_id) from test_answers a where a.answered_at >= w.week and a.answered_at < w.week + interval '1 week')::int as active,
        (select count(*) from test_answers a where a.answered_at >= w.week and a.answered_at < w.week + interval '1 week')::int as answers,
        (select count(*) from tests t where t.status = 'completed' and t.completed_at >= w.week and t.completed_at < w.week + interval '1 week')::int as tests
      from w order by w.week`)
  ).rows;
}

export async function courseStats() {
  return (
    await db.execute<{ id: number; name: string; enrolled: number; active30: number; tests: number; avg: number | null }>(sql`
      select e.id, e.short_name as name,
        (select count(*) from enrollments en where en.exam_id = e.id)::int as enrolled,
        (select count(distinct t.user_id) from tests t where t.exam_id = e.id and t.started_at > now() - interval '30 days')::int as active30,
        (select count(*) from results r where r.exam_id = e.id)::int as tests,
        (select avg(r.percent) from results r where r.exam_id = e.id and r.completed_at > now() - interval '90 days')::float as avg
      from exams e where e.status <> 'trashed' order by enrolled desc`)
  ).rows;
}

export async function weakTopics(limit = 15) {
  return (
    await db.execute<{ topic: string; course: string; n: number; acc: number }>(sql`
      select tx.name as topic, e.short_name as course, count(*)::int as n, (avg(case when a.is_correct then 1.0 else 0 end) * 100)::float as acc
      from test_answers a join questions q on q.id = a.question_id join taxonomy tx on tx.id = q.topic_id join exams e on e.id = q.exam_id
      where a.answered_at > now() - interval '90 days' and a.is_correct is not null
      group by tx.name, e.short_name having count(*) >= 30
      order by acc asc limit ${limit}`)
  ).rows;
}

/** Bank-wide item analysis over the last 90 days. Students are ranked by their own accuracy in the same window. */
export async function itemAnalysis(limit = 200) {
  return (
    await db.execute<{ id: number; code: string; stem: string; type: string; course: string; n: number; p: number; disc: number | null; avg_time: number; reports: number; flag: string }>(sql`
      with recent as (
        select a.user_id, a.question_id, a.is_correct, a.time_spent_sec from test_answers a
        where a.answered_at > now() - interval '90 days' and a.is_correct is not null
      ), ability as (
        select user_id, ntile(4) over (order by avg(case when is_correct then 1.0 else 0 end)) as q from recent group by user_id having count(*) >= 20
      ), stats as (
        select r.question_id, count(*)::int as n, avg(case when r.is_correct then 1.0 else 0 end)::float as p,
          (avg(case when r.is_correct then 1.0 else 0 end) filter (where ab.q = 4) - avg(case when r.is_correct then 1.0 else 0 end) filter (where ab.q = 1))::float as disc,
          avg(r.time_spent_sec)::float as avg_time
        from recent r left join ability ab on ab.user_id = r.user_id group by r.question_id having count(*) >= 20
      )
      select q.id, q.code, q.stem, q.type, e.short_name as course, s.n, s.p, s.disc, s.avg_time,
        (select count(*) from question_reports qr where qr.question_id = q.id and qr.status = 'open')::int as reports,
        case when s.disc < 0 then 'Check key' when s.p < 0.3 then 'Very hard' when s.p > 0.95 then 'Very easy' when s.disc < 0.1 then 'Weak separation' else 'OK' end as flag
      from stats s join questions q on q.id = s.question_id join exams e on e.id = q.exam_id
      where s.disc < 0.1 or s.p < 0.3 or s.p > 0.95
      order by (case when s.disc < 0 then 0 when s.p < 0.3 then 1 else 2 end), s.n desc
      limit ${limit}`)
  ).rows;
}
