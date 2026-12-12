"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { settings } from "@/lib/db/schema";
import { audit } from "@/lib/security";
import { ACTIONS, DEFAULT_PERMISSIONS, MODULES, PERMISSIONS_KEY, STAFF_ROLES, getPermissions, requirePermission, type Action } from "@/lib/permissions";

/** Saves the permission matrix for one role. Super Admin is fixed and cannot be edited. */
export async function saveRolePermissionsAction(formData: FormData) {
  const user = await requirePermission("roles", "edit");
  const role = String(formData.get("role") ?? "");
  if (role === "admin" || !(STAFF_ROLES as readonly string[]).includes(role)) redirect("/admin/roles?error=role");
  const current = await getPermissions();
  const next: Record<string, Action[]> = {};
  for (const m of MODULES) next[m.key] = ACTIONS.filter((a) => formData.get(`${m.key}.${a}`) === "on");
  // "view" is implied by any other action on a module.
  for (const m of MODULES) if (next[m.key]!.length && !next[m.key]!.includes("view")) next[m.key]!.unshift("view");
  const value = { ...current, [role]: next };
  delete (value as Record<string, unknown>).admin;
  delete (value as Record<string, unknown>).student;
  await db.insert(settings).values({ key: PERMISSIONS_KEY, value, updatedAt: new Date() }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
  await audit(user.id, "roles.update", "role", role, next);
  revalidatePath("/admin", "layout");
  redirect(`/admin/roles?saved=${role}#${role}`);
}

export async function resetRolePermissionsAction(formData: FormData) {
  const user = await requirePermission("roles", "edit");
  const role = String(formData.get("role") ?? "") as keyof typeof DEFAULT_PERMISSIONS;
  const current = await getPermissions();
  const value = { ...current, [role]: DEFAULT_PERMISSIONS[role] };
  delete (value as Record<string, unknown>).admin;
  delete (value as Record<string, unknown>).student;
  await db.insert(settings).values({ key: PERMISSIONS_KEY, value, updatedAt: new Date() }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
  await audit(user.id, "roles.reset", "role", role, {});
  revalidatePath("/admin", "layout");
  redirect(`/admin/roles?saved=${role}#${role}`);
}
