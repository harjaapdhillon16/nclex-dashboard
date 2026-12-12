import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { exams, flashcardProgress, flashcards } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { getLearningPath } from "@/lib/learning-path";
import { FlashcardDeck, type DeckCard } from "./deck";
import { nowMs } from "@/lib/time";

export default async function ExamFlashcardsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ unit?: string }>;
}) {
  const { slug } = await params;
  const { unit: unitParam } = await searchParams;
  const [user, [exam]] = await Promise.all([requireUser(), db.select().from(exams).where(eq(exams.slug, slug)).limit(1)]);
  if (!exam) notFound();

  const [allCards, path, progRows] = await Promise.all([
    db
      .select()
      .from(flashcards)
      .where(and(eq(flashcards.examId, exam.id), eq(flashcards.status, "published")))
      .orderBy(asc(flashcards.id)),
    getLearningPath(user.id, exam),
    db.select().from(flashcardProgress).where(eq(flashcardProgress.userId, user.id)),
  ]);
  let cards = allCards;

  // Optional filter: only the cards that belong to one learning-path unit.
  const unit = unitParam ? path.units.find((u) => String(u.id) === unitParam) : undefined;
  if (unit) {
    const topicSet = new Set(unit.topicIds);
    cards = cards.filter((c) => c.topicId != null && topicSet.has(c.topicId));
  }

  const progByCard = new Map(progRows.map((p) => [p.flashcardId, p]));

  // Unit (subject) of each card, for the card label and the deck chips.
  const unitOfTopic = new Map<number, string>();
  for (const u of path.units) for (const t of u.topicIds) unitOfTopic.set(t, u.name);
  const now = nowMs();
  const deck: DeckCard[] = cards.map((c) => {
    const p = progByCard.get(c.id);
    return { id: c.id, front: c.front, back: c.back, box: p?.box ?? 0, due: !p || !p.dueAt || p.dueAt.getTime() <= now, unit: c.topicId != null ? unitOfTopic.get(c.topicId) ?? null : null };
  });
  const unitsWithCards = path.units.filter((u) => u.cardTotal > 0);

  return (
    <div className="space-y-6">
      <div className="no-print">
        <Link
          href={unit ? `/exam/${exam.slug}/learn/${unit.id}` : `/exam/${exam.slug}`}
          className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {unit ? `Back to ${unit.name}` : `Back to ${exam.shortName} Home`}
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">{unit ? `${unit.name} flashcards` : `${exam.shortName} Flashcards`}</h1>
        <p className="mt-1 max-w-2xl text-base muted">Think of the answer, flip the card, then say how well you knew it. Cards you miss come back sooner.</p>
      </div>

      {unitsWithCards.length > 1 && (
        <nav aria-label="Decks" className="no-print flex gap-2 overflow-x-auto pb-1">
          <Link
            href={`/exam/${exam.slug}/flashcards`}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${!unit ? "border-accent bg-accent-subtle text-accent" : "border-border bg-surface hover:bg-muted"}`}
          >
            All decks
          </Link>
          {unitsWithCards.map((u) => (
            <Link
              key={u.id}
              href={`/exam/${exam.slug}/flashcards?unit=${u.id}`}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${unit?.id === u.id ? "border-accent bg-accent-subtle text-accent" : "border-border bg-surface hover:bg-muted"}`}
            >
              {u.name} <span className="font-normal muted">{u.cardTotal}</span>
            </Link>
          ))}
        </nav>
      )}

      {cards.length === 0 ? (
        <div className="panel panel-pad text-sm muted">There are no flashcards for {unit ? "this unit" : exam.shortName} yet.</div>
      ) : (
        <FlashcardDeck key={unit?.id ?? "all"} examSlug={exam.slug} examName={exam.shortName} cards={deck} />
      )}
    </div>
  );
}
