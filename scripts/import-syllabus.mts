/**
 * Imports the QREXq prototype's syllabus and written study notes.
 *   node --env-file=.env.local --import tsx scripts/import-syllabus.mts <folder> [--write]
 * <folder> holds new.json (course catalogue "D") and lessons.json (course -> "subject::topic" -> html).
 * Only adds or updates rows in study_notes / syllabus_topics. Safe to run again.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { neon } from "@neondatabase/serverless";
import { cleanNoteHtml } from "../lib/note-html";

const [dir, flag] = process.argv.slice(2);
const write = flag === "--write";
const sql = neon(process.env.DATABASE_URL!);
type Course = { name: string; subs: string[]; top: Record<string, string[]> };
const courses = (JSON.parse(readFileSync(join(dir, "new.json"), "utf8")) as { D: Course[] }).D;
const lessons = JSON.parse(readFileSync(join(dir, "lessons.json"), "utf8")) as Record<string, Record<string, string>>;

const RENAMED: Record<string, string> = { "COMLEX 1": "comlex-level-1", "COMLEX 2": "comlex-level-2" };
const exams = (await sql`select id, slug, short_name from exams`) as { id: number; slug: string; short_name: string }[];
const examFor = (name: string) => exams.find((e) => (RENAMED[name] ? e.slug === RENAMED[name] : e.short_name === name));

type Note = { hash: string; title: string; html: string; minutes: number; verified: boolean };
const notes = new Map<string, Note>();
type Topic = { examId: number; subject: string; so: number; name: string; to: number; hash: string | null };
const topics: Topic[] = [];
for (const c of courses) {
  const exam = examFor(c.name);
  if (!exam) throw new Error(`No course in the database for "${c.name}"`);
  const seen = new Set<string>();
  c.subs.forEach((subject, so) =>
    (c.top[subject] ?? []).forEach((name, to) => {
      const key = `${subject}::${name}`;
      if (seen.has(key)) return;
      seen.add(key);
      const raw = lessons[c.name]?.[key] ?? lessons[c.name]?.[name];
      let hash: string | null = null;
      if (raw) {
        const html = cleanNoteHtml(raw);
        hash = createHash("sha256").update(html).digest("hex");
        const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).length;
        if (!notes.has(hash)) notes.set(hash, { hash, title: name, html, minutes: Math.max(1, Math.round(words / 200)), verified: !/not yet verified/i.test(html) });
      }
      topics.push({ examId: exam.id, subject, so, name, to, hash });
    }),
  );
}
const list = [...notes.values()];
console.log({ courses: courses.length, topics: topics.length, withNote: topics.filter((t) => t.hash).length, notes: list.length, unverified: list.filter((n) => !n.verified).length, megabytes: Math.round(list.reduce((a, n) => a + n.html.length, 0) / 1e6) });
if (!write) process.exit(0);

const idByHash = new Map<string, number>();
for (let i = 0; i < list.length; i += 60) {
  // Unverified notes arrive as drafts. A re-import never changes a note's published/draft status.
  const batch = list.slice(i, i + 60).map((n) => ({ ...n, status: n.verified ? "published" : "draft" }));
  const rows = (await sql`
    insert into study_notes (content_hash, title, html, read_minutes, source_verified, status)
    select hash, title, html, minutes, verified, status from jsonb_to_recordset(${JSON.stringify(batch)}::jsonb)
      as x(hash text, title text, html text, minutes int, verified boolean, status text)
    on conflict (content_hash) do update set read_minutes = excluded.read_minutes
    returning id, content_hash`) as { id: number; content_hash: string }[];
  rows.forEach((r) => idByHash.set(r.content_hash, r.id));
}
for (let i = 0; i < topics.length; i += 1000) {
  const batch = topics.slice(i, i + 1000).map((t) => ({ exam: t.examId, subject: t.subject, so: t.so, name: t.name, tord: t.to, note: t.hash ? idByHash.get(t.hash) : null }));
  await sql`
    insert into syllabus_topics (exam_id, subject, subject_order, name, topic_order, note_id)
    select exam, subject, so, name, tord, note from jsonb_to_recordset(${JSON.stringify(batch)}::jsonb)
      as x(exam int, subject text, so int, name text, tord int, note int)
    on conflict (exam_id, subject, name) do update set subject_order = excluded.subject_order, topic_order = excluded.topic_order, note_id = coalesce(excluded.note_id, syllabus_topics.note_id)`;
}
console.log("written:", await sql`select (select count(*)::int from study_notes) notes, (select count(*)::int from study_notes where status='published') published, (select count(*)::int from syllabus_topics) topics, (select count(*)::int from syllabus_topics where note_id is not null) linked`);
