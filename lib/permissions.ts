import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { settings, type Role } from "@/lib/db/schema";
import { getCurrentUser, type CurrentUser } from "@/lib/auth";
import { ACTIONS, MODULES, type Action, type Module, type PermissionMap, DEFAULT_PERMISSIONS, STAFF_ROLES } from "@/lib/permission-defs";

export { ACTIONS, MODULES, STAFF_ROLES, DEFAULT_PERMISSIONS };
export type { Action, Module, PermissionMap };

export const PERMISSIONS_KEY = "role_permissions";

/** Role → module → allowed actions. Saved overrides replace the defaults role by role. */
export const getPermissions = cache(async (): Promise<PermissionMap> => {
  const [row] = await db.select().from(settings).where(eq(settings.key, PERMISSIONS_KEY)).limit(1);
  const saved = (row?.value ?? {}) as Partial<PermissionMap>;
  const out = { ...DEFAULT_PERMISSIONS } as PermissionMap;
  for (const role of STAFF_ROLES) {
    if (role === "admin") continue; // Super Admin always has everything
    const r = saved[role];
    if (r && typeof r === "object") {
      out[role] = Object.fromEntries(
        MODULES.map((m) => [m.key, Array.isArray(r[m.key]) ? (r[m.key] as string[]).filter((a): a is Action => (ACTIONS as readonly string[]).includes(a)) : []]),
      ) as PermissionMap[Role];
    }
  }
  return out;
});

export async function can(user: Pick<CurrentUser, "role"> | null | undefined, module: Module, action: Action): Promise<boolean> {
  if (!user) return false;
  if (user.role === "admin") return true;
  const perms = await getPermissions();
  return Boolean(perms[user.role]?.[module]?.includes(action));
}

/** Server-side gate for admin pages and actions. Super Admin passes everything. */
export async function requirePermission(module: Module, action: Action = "view"): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!(await can(user, module, action))) redirect(module === "dashboard" ? "/dashboard?denied=1" : `/admin?denied=${module}.${action}`);
  return user;
}

/** All modules and actions this user may use, for showing or hiding buttons and menu items. */
export async function permissionsFor(user: Pick<CurrentUser, "role">) {
  const perms = await getPermissions();
  const all = Object.fromEntries(MODULES.map((m) => [m.key, [...ACTIONS]])) as Record<Module, Action[]>;
  return user.role === "admin" ? all : ((perms[user.role] ?? {}) as Record<Module, Action[]>);
}
