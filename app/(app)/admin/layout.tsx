import { requireUser } from "@/lib/auth";
import { AdminNav } from "@/components/admin-nav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireUser(["admin", "reviewer", "instructor"]);
  return (
    <div className="space-y-4">
      <AdminNav />
      {children}
    </div>
  );
}
