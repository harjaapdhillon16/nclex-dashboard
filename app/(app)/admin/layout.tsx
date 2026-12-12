import { requireUser } from "@/lib/auth";
import { STAFF_ROLES } from "@/lib/permission-defs";
import { AdminNav } from "@/components/admin-nav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireUser([...STAFF_ROLES]);
  return (
    <div className="space-y-4">
      <AdminNav />
      {children}
    </div>
  );
}
