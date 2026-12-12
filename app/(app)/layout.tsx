import { AppShell } from "@/components/app-shell";
import { NavProgressProvider } from "@/components/nav-progress";
import { getShellData } from "@/lib/shell-data";

export default async function AppGroupLayout({ children }: { children: React.ReactNode }) {
  const { shellUser, access, enrolledExams, unreadNotifications } = await getShellData();

  return (
    <NavProgressProvider>
      <AppShell user={shellUser} access={access} enrolledExams={enrolledExams} unreadNotifications={unreadNotifications}>
        {children}
      </AppShell>
    </NavProgressProvider>
  );
}
