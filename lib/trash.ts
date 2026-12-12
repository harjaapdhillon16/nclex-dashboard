import "server-only";
import { cache } from "react";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { contentVersions, trashItems } from "@/lib/db/schema";

/**
 * Recycle bin and version history for admin content.
 * Soft kinds keep their row and switch status to "trashed" (students never see it, and past test attempts keep
 * pointing at the question). Hard kinds (subjects/topics) are removed and kept as a JSON snapshot.
 */
export const TRASH_KINDS = {
  question: { table: "questions", soft: true, label: "Question", labelSql: sql`code || ' · ' || left(stem, 90)` },
  case: { table: "case_studies", soft: true, label: "Case study", labelSql: sql`title` },
  material: { table: "study_materials", soft: true, label: "Lesson / cheat sheet", labelSql: sql`title` },
  flashcard: { table: "flashcards", soft: true, label: "Flashcard", labelSql: sql`left(front, 90)` },
  image: { table: "medical_images", soft: true, label: "Media", labelSql: sql`title` },
  exam: { table: "exams", soft: true, label: "Exam / course", labelSql: sql`name` },
  taxonomy: { table: "taxonomy", soft: false, label: "Subject / topic", labelSql: sql`kind || ': ' || name` },
} as const;
export type TrashKind = keyof typeof TRASH_KINDS;

async function rowJson(kind: TrashKind, id: number | string) {
  const t = TRASH_KINDS[kind];
  const res = await db.execute<{ j: Record<string, unknown>; label: string }>(
    sql`select row_to_json(x) as j, ${t.labelSql} as label from ${sql.identifier(t.table)} x where id = ${Number(id)}`,
  );
  return res.rows[0];
}

export async function moveToTrash(kind: TrashKind, id: number, userId: string | null) {
  const t = TRASH_KINDS[kind];
  const row = await rowJson(kind, id);
  if (!row) return null;
  const prevStatus = (row.j.status as string | undefined) ?? null;
  if (prevStatus === "trashed") return null;
  const [item] = await db
    .insert(trashItems)
    .values({ entity: kind, entityId: String(id), label: String(row.label ?? `${t.label} ${id}`), prevStatus, snapshot: row.j, deletedBy: userId })
    .returning();
  if (t.soft) await db.execute(sql`update ${sql.identifier(t.table)} set status = 'trashed' where id = ${id}`);
  else await db.execute(sql`delete from ${sql.identifier(t.table)} where id = ${id}`);
  return item;
}

export async function restoreFromTrash(trashId: number) {
  const [item] = await db.select().from(trashItems).where(eq(trashItems.id, trashId)).limit(1);
  if (!item) return null;
  const t = TRASH_KINDS[item.entity as TrashKind];
  if (!t) return null;
  if (t.soft) {
    await db.execute(sql`update ${sql.identifier(t.table)} set status = ${item.prevStatus ?? "draft"} where id = ${Number(item.entityId)}`);
  } else {
    await db.execute(
      sql`insert into ${sql.identifier(t.table)} select * from json_populate_record(null::${sql.identifier(t.table)}, ${JSON.stringify(item.snapshot)}::json) on conflict (id) do nothing`,
    );
  }
  await db.delete(trashItems).where(eq(trashItems.id, trashId));
  return item;
}

/** Permanently removes a trashed item. Questions that students have answered are never purged, to keep their history. */
export async function purgeFromTrash(trashId: number): Promise<{ ok: boolean; reason?: string; item?: typeof trashItems.$inferSelect }> {
  const [item] = await db.select().from(trashItems).where(eq(trashItems.id, trashId)).limit(1);
  if (!item) return { ok: false, reason: "missing" };
  const t = TRASH_KINDS[item.entity as TrashKind];
  const id = Number(item.entityId);
  if (item.entity === "question") {
    const used = await db.execute<{ n: number }>(sql`select count(*)::int as n from test_answers where question_id = ${id}`);
    if ((used.rows[0]?.n ?? 0) > 0) return { ok: false, reason: "answered", item };
  }
  if (item.entity === "case") {
    const used = await db.execute<{ n: number }>(sql`select count(*)::int as n from test_answers ta join questions q on q.id = ta.question_id where q.case_study_id = ${id}`);
    if ((used.rows[0]?.n ?? 0) > 0) return { ok: false, reason: "answered", item };
  }
  if (item.entity === "exam") return { ok: false, reason: "exam", item };
  if (t?.soft) await db.execute(sql`delete from ${sql.identifier(t.table)} where id = ${id} and status = 'trashed'`);
  await db.delete(trashItems).where(eq(trashItems.id, trashId));
  return { ok: true, item };
}

/* ---------------- version history ---------------- */
export const VERSION_KINDS = { case: "case_studies", material: "study_materials", flashcard: "flashcards", image: "medical_images", taxonomy: "taxonomy", exam: "exams" } as const;
export type VersionKind = keyof typeof VERSION_KINDS;

/** Saves the current row as a version before it is changed. Call it right before an update. */
export async function snapshotVersion(kind: VersionKind, id: number, userId: string | null, note = "Edited") {
  const res = await db.execute<{ j: Record<string, unknown> }>(sql`select row_to_json(x) as j from ${sql.identifier(VERSION_KINDS[kind])} x where id = ${id}`);
  const j = res.rows[0]?.j;
  if (!j) return;
  const [last] = await db
    .select({ v: contentVersions.version })
    .from(contentVersions)
    .where(and(eq(contentVersions.entity, kind), eq(contentVersions.entityId, String(id))))
    .orderBy(desc(contentVersions.version))
    .limit(1);
  await db.insert(contentVersions).values({ entity: kind, entityId: String(id), version: (last?.v ?? 0) + 1, snapshot: j, editedBy: userId, note });
}

type VersionRow = typeof contentVersions.$inferSelect;

/**
 * Latest 30 versions of every item of one kind, fetched once per page render and shared by all rows.
 * (One query per row hit Cloudflare's per-request limit on pages with hundreds of items and crashed them.)
 */
const versionsByKind = cache(async (kind: VersionKind): Promise<Map<string, VersionRow[]>> => {
  const rows = (
    await db.execute<{ id: number; entity: string; entity_id: string; version: number; snapshot: unknown; edited_by: string | null; note: string | null; created_at: string }>(sql`
      select id, entity, entity_id, version, snapshot, edited_by, note, created_at from (
        select *, row_number() over (partition by entity_id order by version desc) as rn
        from content_versions where entity = ${kind}
      ) v where rn <= 30 order by entity_id, version desc`)
  ).rows;
  const map = new Map<string, VersionRow[]>();
  for (const r of rows) {
    const row = { id: r.id, entity: r.entity, entityId: r.entity_id, version: r.version, snapshot: r.snapshot, editedBy: r.edited_by, note: r.note, createdAt: new Date(r.created_at) } as VersionRow;
    map.set(r.entity_id, [...(map.get(r.entity_id) ?? []), row]);
  }
  return map;
});

export async function listVersions(kind: VersionKind, id: number) {
  return (await versionsByKind(kind)).get(String(id)) ?? [];
}

/** Puts an older version back (the current state is saved as a version first, so this can be undone). */
export async function restoreVersion(versionId: number, userId: string | null) {
  const [v] = await db.select().from(contentVersions).where(eq(contentVersions.id, versionId)).limit(1);
  if (!v) return null;
  const table = VERSION_KINDS[v.entity as VersionKind];
  await snapshotVersion(v.entity as VersionKind, Number(v.entityId), userId, `Before restoring version ${v.version}`);
  const snap = { ...(v.snapshot as Record<string, unknown>) };
  delete snap.id;
  const cols = Object.keys(snap);
  if (!cols.length) return v;
  // Update every column from the snapshot in one statement.
  await db.execute(
    sql`update ${sql.identifier(table)} t set ${sql.join(
      cols.map((c) => sql`${sql.identifier(c)} = r.${sql.identifier(c)}`),
      sql`, `,
    )} from json_populate_record(null::${sql.identifier(table)}, ${JSON.stringify(v.snapshot)}::json) r where t.id = ${Number(v.entityId)}`,
  );
  return v;
}

/* ---------------- duplicate, archive, reorder ---------------- */
const COPY_TABLES = { case: "case_studies", material: "study_materials", flashcard: "flashcards", image: "medical_images", taxonomy: "taxonomy" } as const;
export type CopyKind = keyof typeof COPY_TABLES;
const SKIP_ON_COPY = new Set(["id", "created_at", "updated_at", "approved_at", "publish_at", "reviewed_by"]);

/** Copies a row as a new draft ("… (copy)"). A case study is copied together with its linked questions. */
export async function duplicateRow(kind: CopyKind, id: number, userId: string | null): Promise<number | null> {
  const table = COPY_TABLES[kind];
  const res = await db.execute<{ j: Record<string, unknown> }>(sql`select row_to_json(x) as j from ${sql.identifier(table)} x where id = ${id}`);
  const src = res.rows[0]?.j;
  if (!src) return null;
  const row: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(src)) if (!SKIP_ON_COPY.has(k)) row[k] = v;
  for (const k of ["title", "name"]) if (typeof row[k] === "string") row[k] = `${row[k]} (copy)`;
  if (typeof row.front === "string") row.front = `${row.front} (copy)`;
  if ("figure_key" in row) row.figure_key = null; // figure keys are unique per course
  if (kind === "image" && !row.image_url && src.figure_key) row.image_url = `/figures/${src.figure_key}.svg`;
  if ("status" in row) row.status = kind === "taxonomy" ? "active" : "draft";
  if ("created_by" in row) row.created_by = userId;
  const cols = Object.keys(row);
  const ins = await db.execute<{ id: number }>(
    sql`insert into ${sql.identifier(table)} (${sql.join(cols.map((c) => sql.identifier(c)), sql`, `)})
        select ${sql.join(cols.map((c) => sql`r.${sql.identifier(c)}`), sql`, `)} from json_populate_record(null::${sql.identifier(table)}, ${JSON.stringify(row)}::json) r
        returning id`,
  );
  const newId = ins.rows[0]?.id ?? null;
  if (kind === "case" && newId) {
    // Copy the case's linked questions as drafts, keeping their step order.
    await db.execute(sql`
      insert into questions (code, exam_id, category_id, subject_id, system_id, topic_id, subtopic_id, case_study_id, case_step, ncjmm_step, type, difficulty, stem,
        scenario, patient, exhibit, content, answer, rationale, option_explanations, extras, clinical_concept, clinical_setting, tags, "references", image_url, image_urls, status, source, created_by)
      select code || '-C' || ${newId}::int, exam_id, category_id, subject_id, system_id, topic_id, subtopic_id, ${newId}::int, case_step, ncjmm_step, type, difficulty, stem,
        scenario, patient, exhibit, content, answer, rationale, option_explanations, extras, clinical_concept, clinical_setting, tags, "references", image_url, image_urls, 'draft', source, ${userId}::uuid
      from questions where case_study_id = ${id} and status <> 'trashed'`);
  }
  return newId;
}

/** Swaps display order with the neighbour above or below (same course, and same parent for topics). */
export async function moveRow(kind: "taxonomy" | "image", id: number, dir: "up" | "down") {
  const table = kind === "taxonomy" ? "taxonomy" : "medical_images";
  const scope = kind === "taxonomy" ? sql`coalesce(t.parent_id, 0) = coalesce(me.parent_id, 0) and t.kind = me.kind` : sql`t.category = me.category`;
  // Normalise order first so ties do not block moves.
  await db.execute(sql`
    with me as (select * from ${sql.identifier(table)} where id = ${id}),
    ranked as (select t.id, row_number() over (order by t.display_order, t.id) * 10 as o from ${sql.identifier(table)} t, me where t.exam_id = me.exam_id and t.status <> 'trashed' and ${scope})
    update ${sql.identifier(table)} t set display_order = ranked.o from ranked where t.id = ranked.id`);
  const cmp = dir === "up" ? sql`<` : sql`>`;
  const ord = dir === "up" ? sql`desc` : sql`asc`;
  await db.execute(sql`
    with me as (select * from ${sql.identifier(table)} where id = ${id}),
    other as (select t.id, t.display_order from ${sql.identifier(table)} t, me where t.exam_id = me.exam_id and t.status <> 'trashed' and ${scope} and t.display_order ${cmp} me.display_order order by t.display_order ${ord} limit 1)
    update ${sql.identifier(table)} t set display_order = case when t.id = ${id} then (select display_order from other) else (select display_order from me) end
    where t.id in (${id}, (select id from other)) and exists (select 1 from other)`);
}
