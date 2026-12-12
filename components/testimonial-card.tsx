import type { Testimonial } from "@/lib/testimonials";

const AVATAR_COLOURS = ["#2563eb", "#7c3aed", "#059669", "#db2777", "#d97706", "#0891b2"];

/** One learner quote as it appears on the landing page (also used for the admin preview). */
export function TestimonialCard({ t, index }: { t: Pick<Testimonial, "name" | "role" | "quote" | "rating">; index: number }) {
  return (
    <figure className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex gap-0.5 text-amber-500" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, k) => (
          <svg key={k} viewBox="0 0 20 20" className={`h-4 w-4 ${k < t.rating ? "fill-current" : "fill-slate-200"}`} aria-hidden>
            <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white" style={{ background: AVATAR_COLOURS[index % AVATAR_COLOURS.length] }}>
          {t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
        </span>
        <span>
          <span className="block text-sm font-bold text-slate-900">{t.name}</span>
          {t.role && <span className="block text-xs text-slate-500">{t.role}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
