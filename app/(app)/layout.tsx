import { AppShell } from "@/components/app-shell";
import { NavProgressProvider } from "@/components/nav-progress";
import { getShellData } from "@/lib/shell-data";

export default async function AppGroupLayout({ children }: { children: React.ReactNode }) {
  const { shellUser, access, enrolledExams, catalogExams, unreadNotifications } = await getShellData();

  return (
    <NavProgressProvider>
      <AppShell user={shellUser} access={access} enrolledExams={enrolledExams} catalogExams={catalogExams} unreadNotifications={unreadNotifications}>
        {children}
      </AppShell>
    </NavProgressProvider>
  );
}
