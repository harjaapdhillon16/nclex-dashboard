import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import { CalendarClock, CheckCircle2, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { db } from "@/lib/db";
import { plans } from "@/lib/db/schema";
import { formatMoney, getBillingConfig, planDays, planPrice } from "@/lib/billing";
import { CheckoutButton } from "@/components/checkout-button";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";

export default async function PlansPage({
  searchParams,
}: {
  searchParams: Promise<{ locked?: string; limit?: string }>;
}) {
  const user = await requireUser();
  const sp = await searchParams;
  const planRows = await db.select().from(plans).where(eq(plans.active, true)).orderBy(asc(plans.displayOrder));
  const billing = await getBillingConfig();
  const paymentsEnabled = billing.enabled;
  const access = await getAccess(user);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Plans &amp; access</h1>
          <p className="text-xs sm:text-sm muted">
            Your free study pass unlocks every course. After it ends, keep the free plan or choose full access.
          </p>
        </div>
        <span className={`chip border ${access.status === "trial" ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200" : "border-accent/25 bg-accent-subtle text-accent"}`}>
          {access.status === "trial" ? <Sparkles className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
          {access.label}
        </span>
      </div>

      {sp.locked && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm">
          <div className="flex items-start gap-3">
            <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <strong>This timed assessment needs full access.</strong>
              <p className="mt-1 text-xs muted">
                Readiness examinations, mock exams and full assessments are included in the free study pass and every paid plan.
                Lessons, cheat sheets and daily practice remain available on the free plan.
              </p>
            </div>
          </div>
        </div>
      )}
      {sp.limit && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm">
          <div className="flex items-start gap-3">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <strong>You have used today&apos;s free questions.</strong>
              <p className="mt-1 text-xs muted">Your allowance resets at midnight, or choose a plan for unlimited practice.</p>
            </div>
          </div>
        </div>
      )}

      {access.status === "trial" && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <strong>{access.daysLeft} day{access.daysLeft === 1 ? "" : "s"} left in your free study pass.</strong>
            <p className="mt-1 text-xs muted">
              You can open every course, practice question, case study, flashcard, cheat sheet and readiness examination right now.
              No card is required during the trial.
            </p>
          </div>
        </div>
      )}

      {!paymentsEnabled && (
        <div className="rounded-2xl border border-accent/30 bg-accent-subtle/50 p-4 text-xs flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
          <div>
            <strong>Online payment is not open yet.</strong> Plans are shown so you can compare them. Your free pass and the free
            plan keep working.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {planRows.map((p) => {
          const lim = (p.limits ?? {}) as {
            questionsPerDay?: number;
            mockExams?: boolean;
            caseStudies?: boolean;
            analytics?: boolean;
            ai?: boolean;
            downloads?: boolean;
            seats?: number;
          };
          const isCurrent = user.subscriptionStatus === p.kind && p.kind !== "free";
          return (
            <div
              key={p.id}
              className={`panel panel-pad flex flex-col justify-between space-y-5 ${
                p.slug === "all-access" ? "border-2 border-accent" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="chip text-[11px] uppercase">{p.kind.replace("_", " ")}</span>
                  {p.slug === "all-access" && (
                    <span className="chip bg-accent text-white text-[10px]">Most Popular</span>
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-bold">{p.name}</h2>
                  <p className="text-xs muted mt-1">{p.description}</p>
                </div>

                <div className="pt-1">
                  {p.kind === "institution" ? (
                    <div className="text-2xl font-bold">Custom quote</div>
                  ) : (
                    <div>
                      {planPrice(p) < p.priceCents && <div className="text-sm muted line-through">{formatMoney(p.priceCents, p.currency)}</div>}
                      <div className="text-2xl font-bold">
                        {formatMoney(planPrice(p), p.currency)}
                        <span className="text-xs font-normal muted"> / {planDays(p)} days</span>
                      </div>
                      {billing.gstPercent > 0 && <div className="text-[11px] muted">{billing.pricesIncludeGst ? "Includes" : "Plus"} {billing.gstPercent}% GST</div>}
                    </div>
                  )}
                </div>

                <ul className="space-y-2 text-xs pt-2 border-t border-border">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{lim.questionsPerDay ? `${lim.questionsPerDay} questions/day` : "Unlimited question bank"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{lim.caseStudies ? "Full NGN 6-step case studies" : "Sample case studies"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{lim.mockExams ? "100-Q Assessments & Mock Exams" : "Practice sets"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{lim.ai ? "AI Study Tutor & Writing/Speaking Rubric" : "Standard rationales"}</span>
                  </li>
                  {lim.seats && (
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>Up to {lim.seats} student seats + Instructor Console</span>
                    </li>
                  )}
                </ul>
              </div>

              {p.kind === "institution" ? (
                <Link href="mailto:?subject=Institution%20plan" className="btn btn-secondary btn-sm w-full">Contact us</Link>
              ) : isCurrent ? (
                <Link href="/billing" className="btn btn-secondary btn-sm w-full">Active plan · Renew</Link>
              ) : (
                <CheckoutButton planId={p.id} planName={p.name} label={paymentsEnabled ? (planPrice(p) > 0 ? "Buy now" : "Activate") : "Coming soon"} disabled={!paymentsEnabled || p.kind === "free"} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
