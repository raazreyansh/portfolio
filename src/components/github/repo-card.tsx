"use client";

import type { GitHubRepo } from "@/types/github";
import { Star, GitFork, ExternalLink } from "lucide-react";

interface RepoCardProps {
  repo: GitHubRepo;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function RepoCard({ repo }: RepoCardProps) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`GitHub repository: ${repo.name}`}
      className="group flex flex-col gap-3 p-4 rounded-xl border border-border/60 bg-surface/50 
        hover:border-accent/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 
        transition-all duration-200 backdrop-blur-sm"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-mono text-sm font-bold text-text-primary group-hover:text-accent transition-colors truncate">
          {repo.name}
        </h4>
        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Description */}
      {repo.description && (
        <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
          {repo.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center gap-3 mt-auto text-xs text-muted-foreground">
        {repo.primaryLanguage && (
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: repo.primaryLanguage.color }}
              aria-hidden="true"
            />
            {repo.primaryLanguage.name}
          </span>
        )}
        {repo.stargazerCount > 0 && (
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3" aria-hidden="true" />
            {repo.stargazerCount}
          </span>
        )}
        {repo.forkCount > 0 && (
          <span className="flex items-center gap-1">
            <GitFork className="w-3 h-3" aria-hidden="true" />
            {repo.forkCount}
          </span>
        )}
        <span className="ml-auto">{timeAgo(repo.updatedAt)}</span>
      </div>
    </a>
  );
}
