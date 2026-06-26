"use client";

import type { ContributionWeek } from "@/types/github";

interface ContributionGraphProps {
  weeks: ContributionWeek[];
  totalContributions: number;
}

function getColor(count: number): string {
  if (count === 0) return "bg-border/60 dark:bg-border/30";
  if (count <= 3) return "bg-success/25";
  if (count <= 6) return "bg-success/50";
  if (count <= 9) return "bg-success/75";
  return "bg-success";
}

export function ContributionGraph({
  weeks,
  totalContributions,
}: ContributionGraphProps) {
  // Only show the last 26 weeks for a clean display
  const visibleWeeks = weeks.slice(-26);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-text-primary">
          {totalContributions.toLocaleString()} contributions in the last year
        </span>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Less</span>
          {[0, 3, 6, 9, 12].map((v) => (
            <div
              key={v}
              className={`h-3 w-3 rounded-sm ${getColor(v)}`}
              aria-hidden="true"
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div
        className="flex gap-0.5 overflow-hidden"
        role="img"
        aria-label={`GitHub contribution graph: ${totalContributions} contributions in the last year`}
      >
        {visibleWeeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-0.5 flex-1">
            {week.contributionDays.map((day, di) => (
              <div
                key={di}
                title={`${day.date}: ${day.contributionCount} contribution${day.contributionCount !== 1 ? "s" : ""}`}
                className={`rounded-sm aspect-square w-full ${getColor(day.contributionCount)} transition-opacity hover:opacity-80 cursor-default`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
