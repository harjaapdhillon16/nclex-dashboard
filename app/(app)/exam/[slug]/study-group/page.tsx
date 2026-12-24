import { and, count, desc, eq } from "drizzle-orm";
import { Trash2, Users } from "lucide-react";
import { db } from "@/lib/db";
import { studyGroupMembers, studyGroupPosts, users } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { courseFor } from "../_course";
import { deleteGroupPostAction, postToStudyGroupAction, studyGroupMembershipAction } from "../study-actions";

export const metadata = { title: "Study group" };

/** Other students see a first name and initial only, never a full name or email. */
const publicName = (name: string) => {
  const [first = "Student", ...rest] = name.trim().split(/\s+/);
  return rest.length ? `${first} ${rest.at(-1)![0]!.toUpperCase()}.` : first;
};

export default async function StudyGroupPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ slow?: string }> }) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const user = await requireUser();
  const c = await courseFor(slug);
  const [[{ n: members }], [mine], moderator] = await Promise.all([
    db.select({ n: count() }).from(studyGroupMembers).where(eq(studyGroupMembers.examId, c.id)),
    db.select({ u: studyGroupMembers.userId }).from(studyGroupMembers).where(and(eq(studyGroupMembers.examId, c.id), eq(studyGroupMembers.userId, user.id))).limit(1),
    can(user, "people", "edit"),
  ]);
  const posts =
    mine || moderator
      ? await db
          .select({ id: studyGroupPosts.id, body: studyGroupPosts.body, at: studyGroupPosts.createdAt, userId: studyGroupPosts.userId, name: users.name })
          .from(studyGroupPosts)
          .innerJoin(users, eq(users.id, studyGroupPosts.userId))
          .where(eq(studyGroupPosts.examId, c.id))
          .orderBy(desc(studyGroupPosts.createdAt))
          .limit(100)
      : [];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Study Group</h1>
        <p className="text-sm muted">Study with other students preparing for the {c.name}.</p>
      </header>

      <div className="panel flex flex-wrap items-center gap-4 px-5 py-4">
        <Users className="h-8 w-8 text-accent" />
        <div className="min-w-0 flex-1">
          <h2 className="font-bold">{c.shortName} study group</h2>
          <p className="text-xs muted">
            {members} member{members === 1 ? "" : "s"}. {mine ? "You are in this group." : "Join to read and post messages."}
          </p>
        </div>
        <form action={studyGroupMembershipAction}>
          <input type="hidden" name="examSlug" value={c.slug} />
          <input type="hidden" name="join" value={mine ? "0" : "1"} />
          <button type="submit" className={`btn ${mine ? "btn-secondary" : "btn-primary"}`}>{mine ? "Leave group" : "Join group"}</button>
        </form>
      </div>

      {mine && (
        <form action={postToStudyGroupAction} className="panel panel-pad space-y-3">
          <input type="hidden" name="examSlug" value={c.slug} />
          <label htmlFor="group-body" className="text-sm font-semibold">Write a message</label>
          <textarea id="group-body" name="body" required maxLength={1000} rows={3} className="field w-full" placeholder="Ask a question or share how your study is going" />
          {sp.slow && <p className="text-sm text-rose-600">You are posting very quickly. Wait a few minutes and try again.</p>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs muted">Members see your name as {publicName(user.name)} · Do not share patient details or real exam questions.</p>
            <button type="submit" className="btn btn-primary">Post</button>
          </div>
        </form>
      )}

      {(mine || moderator) && (
        <ul className="space-y-3" aria-label="Messages">
          {posts.length === 0 && <li className="panel panel-pad text-sm muted">No messages yet. Be the first to post.</li>}
          {posts.map((p) => (
            <li key={p.id} className="panel px-5 py-4">
              <div className="flex items-center justify-between gap-3 text-xs muted">
                <span>
                  <strong className="text-foreground">{p.userId === user.id ? "You" : publicName(p.name)}</strong> · {p.at.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
                {(p.userId === user.id || moderator) && (
                  <form action={deleteGroupPostAction}>
                    <input type="hidden" name="examSlug" value={c.slug} />
                    <input type="hidden" name="postId" value={p.id} />
                    <button type="submit" className="btn btn-ghost btn-sm" aria-label="Delete message">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm">{p.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
