import { and, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/lib/db";
import { auditLogs, users } from "@/lib/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";

const csv = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!(await can(user, "audit", "view"))) return new Response("Forbidden", { status: 403 });
  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim();
  const who = url.searchParams.get("who");
  const conds: SQL[] = [];
  if (q) conds.push(or(ilike(auditLogs.action, `%${q}%`), ilike(auditLogs.entity, `%${q}%`), ilike(auditLogs.entityId, `%${q}%`))!);
  if (who) conds.push(eq(auditLogs.userId, who));
  const rows = await db
    .select({ at: auditLogs.createdAt, name: users.name, email: users.email, action: auditLogs.action, entity: auditLogs.entity, entityId: auditLogs.entityId, meta: auditLogs.meta, ip: auditLogs.ip })
    .from(auditLogs)
    .leftJoin(users, eq(users.id, auditLogs.userId))
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(desc(auditLogs.createdAt))
    .limit(10000);
  const lines = [["time", "name", "email", "action", "entity", "entity_id", "details", "ip"].join(",")];
  for (const r of rows) lines.push([r.at.toISOString(), r.name, r.email, r.action, r.entity, r.entityId, JSON.stringify(r.meta ?? ""), r.ip].map(csv).join(","));
  return new Response(lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="audit-log.csv"` } });
}
