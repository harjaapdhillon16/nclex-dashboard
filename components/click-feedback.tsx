"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * App-wide click feedback, so learners and staff can see a click registered and do not
 * press the same button again and again.
 *
 * - Every button gets a press animation (CSS, see `.btn`/`button:active` in tailwind.src.css).
 * - Submitting a form marks its submit button busy (spinner, further clicks ignored) until the
 *   server action request finishes, the page navigates, or nothing happens for a moment.
 * - Clicking a link styled as a button (`a.btn`) shows the spinner until the route changes.
 *
 * A button can show its own text while busy with `data-loading-text="Saving…"`; that also tells
 * this component the action is slow, so the safety timeout is longer.
 */

const BUSY = "data-busy";
let actionsInFlight = 0;
let patched = false;
const listeners = new Set<() => void>();

function clearAll() {
  document.querySelectorAll(`[${BUSY}]`).forEach((el) => {
    el.removeAttribute(BUSY);
    el.removeAttribute("aria-busy");
  });
}

function markBusy(el: Element | null | undefined) {
  if (!el) return;
  el.setAttribute(BUSY, "");
  el.setAttribute("aria-busy", "true");
}

/** Counts in-flight Next.js server action requests (they carry a `Next-Action` header). */
function patchFetch() {
  if (patched || typeof window === "undefined") return;
  patched = true;
  const original = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
    const isAction = headers.has("next-action");
    if (!isAction) return original(input, init);
    actionsInFlight++;
    try {
      return await original(input, init);
    } finally {
      actionsInFlight--;
      // Let React apply the response (re-render or redirect) before releasing the button.
      setTimeout(() => {
        if (actionsInFlight === 0) listeners.forEach((fn) => fn());
      }, 120);
    }
  };
}

export function ClickFeedback() {
  const pathname = usePathname();
  const search = useSearchParams();

  // Any navigation ends every busy state.
  useEffect(() => {
    clearAll();
  }, [pathname, search]);

  useEffect(() => {
    patchFetch();
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };
    const release = () => clearAll();
    listeners.add(release);

    // Block repeat clicks on anything already busy.
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const busy = target?.closest?.(`[${BUSY}]`);
      if (busy) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      const link = target?.closest?.("a.btn") as HTMLAnchorElement | null;
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download") || link.getAttribute("aria-disabled") === "true") return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same page or hash link
      markBusy(link);
      later(() => link.removeAttribute(BUSY), 12_000);
    };

    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement | null;
      if (!form || form.tagName !== "FORM") return;
      const submitter = (e.submitter as HTMLElement | null) ?? form.querySelector<HTMLElement>('button[type="submit"], button:not([type]), input[type="submit"]');
      if (submitter?.hasAttribute(BUSY)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (!submitter || (submitter as HTMLButtonElement).disabled) return;
      markBusy(submitter);
      const slow = submitter.hasAttribute("data-loading-text");
      // If no server request starts (client-only form) the button is released quickly.
      later(() => {
        if (actionsInFlight === 0 && submitter.isConnected && !slow) submitter.removeAttribute(BUSY);
      }, 1_500);
      // Safety net so a button can never stay stuck.
      later(() => {
        submitter.removeAttribute(BUSY);
        submitter.removeAttribute("aria-busy");
      }, slow ? 300_000 : 30_000);
    };

    const onPageShow = () => clearAll();
    window.addEventListener("click", onClick, true);
    window.addEventListener("submit", onSubmit, true);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      listeners.delete(release);
      timers.forEach(clearTimeout);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return null;
}
