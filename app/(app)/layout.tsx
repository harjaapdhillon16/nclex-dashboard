import { AppShell } from "@/components/app-shell";
import { getShellData } from "@/lib/shell-data";

export default async function AppGroupLayout({ children }: { children: React.ReactNode }) {
  const { shellUser, access, enrolledExams, unreadNotifications } = await getShellData();

  return (
    <AppShell user={shellUser} access={access} enrolledExams={enrolledExams} unreadNotifications={unreadNotifications}>
      {children}
    </AppShell>
  );
}
