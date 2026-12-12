import { ArrowDown, ArrowUp, Eye, EyeOff, MessageSquareQuote, Plus, Save, Star, Trash2 } from "lucide-react";
import { requirePermission } from "@/lib/permissions";
import { getTestimonials, type Testimonial } from "@/lib/testimonials";
import { TestimonialCard } from "@/components/testimonial-card";
import { addTestimonialAction, deleteTestimonialAction, moveTestimonialAction, updateTestimonialAction } from "../testimonial-actions";

export const metadata = { title: "Testimonials · Admin" };

function Fields({ t }: { t?: Testimonial }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="space-y-1 text-sm">
        <span className="font-semibold">Name</span>
        <input name="name" required defaultValue={t?.name} placeholder="e.g. Priya S." className="field" />
      </label>
      <label className="space-y-1 text-sm">
        <span className="font-semibold">Role or result</span>
        <input name="role" defaultValue={t?.role} placeholder="e.g. Passed NCLEX-RN, 2026" className="field" />
      </label>
      <label className="space-y-1 text-sm sm:col-span-2">
        <span className="font-semibold">Quote</span>
        <textarea name="quote" required rows={3} defaultValue={t?.quote} placeholder="What the learner said, in their words" className="field" />
      </label>
      <label className="space-y-1 text-sm">
        <span className="font-semibold">Stars</span>
        <select name="rating" defaultValue={String(t?.rating ?? 5)} className="field">
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {"★".repeat(n)} ({n})
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
        <input type="checkbox" name="published" defaultChecked={t ? t.published : true} className="h-4 w-4" />
        Show on the landing page
      </label>
    </div>
  );
}

export default async function AdminTestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const sp = await searchParams;
  await requirePermission("testimonials", "view");
  const list = await getTestimonials();
  const live = list.filter((t) => t.published).length;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Testimonials</h1>
          <p className="max-w-2xl text-sm muted">
            Quotes from real learners for the landing page. Only add quotes you have permission to publish. The section stays hidden
            until at least one testimonial is shown.
          </p>
        </div>
        <span className="chip">
          <MessageSquareQuote className="h-3.5 w-3.5" /> {live} of {list.length} shown
        </span>
      </header>

      {sp.saved && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">Saved. The landing page is updated.</div>}
      {sp.error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">Add a name and a quote.</div>}

      {list.length > 0 && (
        <section className="space-y-2">
          <h2 className="flex items-center gap-2 text-sm font-bold"><Eye className="h-4 w-4 text-accent" /> Preview</h2>
          <p className="text-xs muted">Exactly as the cards look on the landing page, in the same order. Hidden ones are shown here only, marked “Not on the site”.</p>
          <div className="rounded-2xl bg-[#f6f8fc] p-4 text-slate-900 sm:p-6">
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-[#1b5ea8]">Learner stories</p>
            <p className="mt-2 text-center text-2xl font-extrabold tracking-tight">What learners say</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((t, i) => {
                // Colours follow the position among shown cards, as on the landing page.
                const shownIndex = list.slice(0, i).filter((x) => x.published && x.quote.trim()).length;
                return (
                  <div key={t.id} className={`relative ${t.published ? "" : "opacity-60"}`}>
                    {!t.published && (
                      <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-white">
                        <EyeOff className="h-3 w-3" /> Not on the site
                      </span>
                    )}
                    <TestimonialCard t={t} index={t.published ? shownIndex : i} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <details id="new-testimonial" open={list.length === 0} className="panel panel-pad scroll-mt-20">
        <summary className="flex cursor-pointer list-none items-center gap-2 font-bold">
          <Plus className="h-4 w-4 text-accent" /> Add a testimonial
        </summary>
        <form action={addTestimonialAction} className="mt-4 space-y-4">
          <Fields />
          <button type="submit" className="btn btn-primary btn-sm">
            <Plus className="h-4 w-4" /> Add testimonial
          </button>
        </form>
      </details>

      <div className="space-y-3">
        {list.map((t, i) => (
          <div key={t.id} className="panel panel-pad space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{t.name}</span>
                <span className="flex text-amber-500">
                  {Array.from({ length: t.rating }, (_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span className={`chip text-[11px] ${t.published ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : ""}`}>
                  {t.published ? "Shown" : "Hidden"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {(["up", "down"] as const).map((dir) => (
                  <form key={dir} action={moveTestimonialAction}>
                    <input type="hidden" name="id" value={t.id} />
                    <input type="hidden" name="dir" value={dir} />
                    <button type="submit" disabled={dir === "up" ? i === 0 : i === list.length - 1} className="btn btn-secondary btn-sm disabled:opacity-40" aria-label={`Move ${dir}`}>
                      {dir === "up" ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
                    </button>
                  </form>
                ))}
                <form action={deleteTestimonialAction}>
                  <input type="hidden" name="id" value={t.id} />
                  <button type="submit" className="btn btn-secondary btn-sm text-rose-600">
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </form>
              </div>
            </div>
            <form action={updateTestimonialAction} className="space-y-4">
              <input type="hidden" name="id" value={t.id} />
              <Fields t={t} />
              <button type="submit" className="btn btn-primary btn-sm">
                <Save className="h-4 w-4" /> Save changes
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
