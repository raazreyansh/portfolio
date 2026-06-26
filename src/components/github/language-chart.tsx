"use client";

import type { LanguageStat } from "@/types/github";

interface LanguageChartProps {
  languages: LanguageStat[];
}

export function LanguageChart({ languages }: LanguageChartProps) {
  if (!languages.length) return null;

  return (
    <div className="space-y-3">
      {/* Stacked bar */}
      <div
        className="flex rounded-full overflow-hidden h-2.5"
        role="img"
        aria-label="Top programming languages"
      >
        {languages.map((lang) => (
          <div
            key={lang.name}
            style={{
              width: `${lang.percent}%`,
              backgroundColor: lang.color,
            }}
            title={`${lang.name}: ${lang.percent}%`}
            className="transition-all duration-500 first:rounded-l-full last:rounded-r-full"
          />
        ))}
      </div>

      {/* Legend */}
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 list-none">
        {languages.map((lang) => (
          <li key={lang.name} className="flex items-center gap-1.5 text-xs text-text-secondary">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: lang.color }}
              aria-hidden="true"
            />
            <span className="font-medium text-text-primary">{lang.name}</span>
            <span className="text-muted-foreground">{lang.percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
