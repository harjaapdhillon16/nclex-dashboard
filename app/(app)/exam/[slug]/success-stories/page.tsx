import { Star } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getTestimonials } from "@/lib/testimonials";
import { courseFor } from "../_course";

export const metadata = { title: "Success stories" };

export default async function SuccessStoriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await requireUser();
  const [c, all] = await Promise.all([courseFor(slug), getTestimonials({ publishedOnly: true }).catch(() => [])]);
  // Stories that mention this course first, then the rest.
  const mentions = (t: { role: string; quote: string }) => `${t.role} ${t.quote}`.toLowerCase().includes(c.shortName.toLowerCase());
  const stories = [...all.filter(mentions), ...all.filter((t) => !mentions(t))];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Success Stories</h1>
        <p className="text-sm muted">Learners who prepared with QREXq.</p>
      </header>
      {stories.length === 0 ? (
        <div className="panel panel-pad space-y-1 text-center">
          <Star className="mx-auto h-8 w-8 text-accent" />
          <p className="text-base font-bold">No success stories yet</p>
          <p className="text-sm muted">Stories from {c.shortName} students will appear here once they are published.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {stories.map((t) => (
            <figure key={t.id} className="panel panel-pad space-y-3">
              <div className="flex gap-0.5 text-amber-500" aria-label={`${t.rating} out of 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-current" : "opacity-30"}`} />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="text-xs">
                <strong>{t.name}</strong>
                {t.role ? <span className="muted"> · {t.role}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
