/** Placeholder shown the instant a page is clicked, while its data loads on the server. */
export function PageSkeleton({ variant = "cards" }: { variant?: "cards" | "table" }) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading">
      {/* Progress bar across the top for as long as this placeholder is on screen. */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden">
        <div className="nav-progress-bar h-full bg-accent" />
      </div>
      <div className="space-y-2">
        <div className="skeleton h-8 w-64 max-w-full" />
        <div className="skeleton h-4 w-[28rem] max-w-full" />
      </div>
      {variant === "table" ? (
        <div className="panel space-y-3 p-4">
          {Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton h-9 w-full" />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-24" />)}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-32" />)}
          </div>
        </>
      )}
    </div>
  );
}
