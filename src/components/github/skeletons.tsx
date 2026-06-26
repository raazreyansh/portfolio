// Skeleton components for GitHub section loading states
export function ContributionSkeleton() {
  return (
    <div className="space-y-3 animate-pulse" aria-label="Loading contribution graph">
      <div className="flex items-center justify-between">
        <div className="h-4 w-48 rounded bg-border/60" />
        <div className="h-3 w-32 rounded bg-border/40" />
      </div>
      <div className="flex gap-0.5">
        {Array.from({ length: 26 }).map((_, wi) => (
          <div key={wi} className="flex flex-col gap-0.5 flex-1">
            {Array.from({ length: 7 }).map((_, di) => (
              <div
                key={di}
                className="aspect-square w-full rounded-sm bg-border/40"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RepoCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl border border-border/40 bg-surface/40 animate-pulse">
      <div className="h-4 w-3/4 rounded bg-border/60" />
      <div className="space-y-1.5">
        <div className="h-3 w-full rounded bg-border/40" />
        <div className="h-3 w-2/3 rounded bg-border/40" />
      </div>
      <div className="flex gap-3 mt-auto">
        <div className="h-3 w-16 rounded bg-border/40" />
        <div className="h-3 w-8 rounded bg-border/40" />
      </div>
    </div>
  );
}

export function LanguageChartSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-2.5 w-full rounded-full bg-border/60" />
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-3 w-20 rounded bg-border/40" />
        ))}
      </div>
    </div>
  );
}
