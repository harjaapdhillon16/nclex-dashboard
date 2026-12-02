"use client";

import { useActionState, useState, use } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import { loginAction, demoLoginAction, startFreeTrialAction, type AuthActionState } from "../actions";

const initialState: AuthActionState = {};

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = use(searchParams);
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Sign in to QREXq</h2>
        <p className="mt-1 text-sm muted">
          Access your exam courses, NGN case studies, analytics, and admin workspace.
        </p>
      </div>

      <form action={startFreeTrialAction} className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-50 to-orange-50 p-4 dark:from-amber-500/10 dark:to-orange-500/10">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300">
            <CalendarCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold text-amber-950 dark:text-amber-100">Start studying free</div>
            <p className="mt-0.5 text-xs text-amber-800/80 dark:text-amber-100/75">
              7 days of full access. No payment details. All NCLEX lessons, questions and timed exams.
            </p>
          </div>
        </div>
        <button type="submit" className="btn mt-3 w-full bg-amber-500 font-bold text-amber-950 hover:bg-amber-400">
          Start 7-day free study <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {state.error && (
        <div role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {state.error}
        </div>
      )}

      <form action={formAction} className="panel panel-pad space-y-4">
        <input type="hidden" name="next" value={params.next ?? ""} />

        <div>
          <label htmlFor="email" className="label">
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 faint" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="next"
              required
              placeholder="you@example.com"
              className="field pl-10"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="current-password" className="text-sm font-medium">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs font-medium text-accent hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 faint" />
            <input
              id="current-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              enterKeyHint="done"
              required
              placeholder="Enter your password"
              className="field pl-10 pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-2 rounded-lg p-1.5 text-xs muted hover:bg-muted"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <div className="panel panel-pad space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider faint">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Demo access
        </div>
        <p className="text-xs muted">
          Try the app instantly as a student, a content reviewer, or an admin:
        </p>
        <div className="grid grid-cols-3 gap-2">
          <form action={demoLoginAction}>
            <input type="hidden" name="role" value="student" />
            <button type="submit" className="btn btn-secondary btn-sm w-full">
              Student
            </button>
          </form>
          <form action={demoLoginAction}>
            <input type="hidden" name="role" value="reviewer" />
            <button type="submit" className="btn btn-secondary btn-sm w-full">
              Reviewer
            </button>
          </form>
          <form action={demoLoginAction}>
            <input type="hidden" name="role" value="admin" />
            <button type="submit" className="btn btn-secondary btn-sm w-full">
              Super Admin
            </button>
          </form>
        </div>
      </div>

      <p className="text-center text-sm muted">
        New to QREXq?{" "}
        <Link href="/register" className="font-semibold text-accent hover:underline">
          Create a student account
        </Link>
      </p>
    </div>
  );
}
