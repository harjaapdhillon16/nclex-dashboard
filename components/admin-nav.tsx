"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CheckSquare,
  FileSpreadsheet,
  MessageSquareQuote,
  FlaskConical,
  FolderTree,
  GraduationCap,
  Images,
  LayoutDashboard,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/questions", label: "Questions", icon: CheckSquare },
  { href: "/admin/content", label: "Lessons & cards", icon: BookOpen },
  { href: "/admin/study-notes", label: "Study notes", icon: BookOpen },
  { href: "/admin/cases", label: "Case studies", icon: FlaskConical },
  { href: "/admin/library", label: "Media library", icon: Images },
  { href: "/admin/media", label: "Clinical images", icon: Images },
  { href: "/admin/courses", label: "Courses", icon: GraduationCap },
  { href: "/admin/taxonomy", label: "Subjects & topics", icon: FolderTree },
  { href: "/admin/people", label: "People & access", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { href: "/admin/import-export", label: "Import & export", icon: FileSpreadsheet },
  { href: "/admin/ai", label: "AI drafts", icon: Sparkles },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <div className="no-print -mx-4 border-b lg:hidden border-border bg-surface/70 px-4 py-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <nav aria-label="Admin sections" className="flex flex-wrap gap-1">
        {ADMIN_NAV.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                active ? "bg-[#0b2a4a] text-white" : "text-foreground/70 hover:bg-muted"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
