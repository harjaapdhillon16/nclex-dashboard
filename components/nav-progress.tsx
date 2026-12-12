"use client";

import { createContext, Suspense, useContext, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/** The page the user just clicked through to, until it arrives (null when idle). */
const PendingNav = createContext<string | null>(null);
export const usePendingPath = () => useContext(PendingNav);

/** Same-tab links to another page of this site; skips new-tab clicks, downloads and in-page anchors. */
function targetOf(e: MouseEvent): URL | null {
  // Runs in the capture phase, before Next's <Link> takes over the click (it always cancels the default),
  // so the click is seen immediately; plain modified clicks (new tab/window) are left alone.
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || a.target && a.target !== "_self" || a.hasAttribute("download") || a.dataset.noProgress !== undefined) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname.startsWith("/api/")) return null;
  if (url.pathname === location.pathname && url.search === location.search) return null;
  return url;
}

function RouteWatcher({ onChange }: { onChange: () => void }) {
  const pathname = usePathname();
  const search = useSearchParams()?.toString();
  useEffect(onChange, [pathname, search, onChange]);
  return null;
}

/**
 * Shows that a click registered: a progress bar across the top straight away, and
 * `usePendingPath()` so the sidebar can highlight the clicked item before the page arrives.
 */
export function NavProgressProvider({ children }: { children: React.ReactNode }) {
  const [pending, setPending] = useState<string | null>(null);
  const [clear] = useState(() => () => setPending(null));

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const url = targetOf(e);
      if (url) setPending(url.pathname + url.search);
    };
    // Back/forward also navigate without a click.
    const onPop = () => setPending(location.pathname);
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // Safety net: never leave the bar running if a navigation is cancelled.
  useEffect(() => {
    if (!pending) return;
    const t = setTimeout(clear, 20000);
    return () => clearTimeout(t);
  }, [pending, clear]);

  return (
    <PendingNav.Provider value={pending}>
      <Suspense fallback={null}>
        <RouteWatcher onChange={clear} />
      </Suspense>
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden transition-opacity duration-200 ${pending ? "opacity-100" : "opacity-0"}`}
      >
        {pending && <div className="nav-progress-bar h-full bg-accent " />}
      </div>
      <span role="status" aria-live="polite" className="sr-only">{pending ? "Loading page…" : ""}</span>
      {children}
    </PendingNav.Provider>
  );
}
