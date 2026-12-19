import Link from "next/link";
import { Bot, CalendarDays, Users } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { courseFor } from "../_course";

export const metadata = { title: "Study group" };

export default async function StudyGroupPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await requireUser();
  const c = await courseFor(slug);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Study Group</h1>
        <p className="text-sm muted">Study with other students preparing for the {c.name}.</p>
      </header>
      <div className="panel panel-pad space-y-3 text-center">
        <Users className="mx-auto h-10 w-10 text-accent" />
        <h2 className="text-lg font-bold">{c.shortName} study groups are coming soon</h2>
        <p className="mx-auto max-w-md text-sm muted">
          You will be able to join a group of fellow {c.shortName} students, share goals and keep each other on track. Until then, these help you stay on schedule:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href={`/exam/${c.slug}/schedule`} className="btn btn-secondary btn-sm"><CalendarDays className="h-3.5 w-3.5" /> Study schedule</Link>
          <Link href={`/exam/${c.slug}/assistant`} className="btn btn-primary btn-sm"><Bot className="h-3.5 w-3.5" /> Ask the AI tutor</Link>
        </div>
      </div>
    </div>
  );
}
