"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { ContributionGraph } from "./contribution-graph";
import { RepoCard } from "./repo-card";
import { LanguageChart } from "./language-chart";
import type { ContributionWeek, GitHubRepo, LanguageStat } from "@/types/github";
import { staggerContainerFast, fadeUpVariant, staggerContainer } from "@/lib/motion";
import { GitCommitHorizontal, GitFork, BookMarked } from "lucide-react";

interface GitHubSectionClientProps {
  weeks: ContributionWeek[];
  totalContributions: number;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  repoCount: number;
  commitCount: number;
  isLive: boolean;
}

export function GitHubSectionClient({
  weeks,
  totalContributions,
  repos,
  languages,
  repoCount,
  commitCount,
  isLive,
}: GitHubSectionClientProps) {
  return (
    <section id="github" className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <SectionHeader
            label="GitHub"
            title="Development Activity"
          />
          <div className="flex items-center gap-2 mb-16 -mt-12 sm:mb-0 sm:mt-0">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-2.5 py-1 border ${
                isLive
                  ? "bg-success/10 text-success border-success/20"
                  : "bg-border/40 text-muted-foreground border-border/60"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-success animate-pulse" : "bg-muted-foreground"}`}
              />
              {isLive ? "Live Data" : "Preview Data"}
            </span>
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-3 gap-4 mb-10"
        >
          {[
            { icon: <BookMarked className="w-4 h-4" />, label: "Repositories", value: repoCount },
            { icon: <GitCommitHorizontal className="w-4 h-4" />, label: "Commits (year)", value: commitCount },
            { icon: <GitFork className="w-4 h-4" />, label: "Total Contributions", value: totalContributions },
          ].map(({ icon, label, value }) => (
            <motion.div
              key={label}
              variants={fadeUpVariant}
              className="flex flex-col items-center justify-center gap-1 rounded-xl border border-border/50 bg-surface/40 p-4 text-center"
            >
              <div className="text-accent mb-1" aria-hidden="true">{icon}</div>
              <div className="text-xl md:text-2xl font-display font-bold text-text-primary">
                {value.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground font-medium">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contribution graph */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-2xl border border-border/50 bg-surface/40 p-5 md:p-6 mb-10 backdrop-blur-sm"
        >
          <motion.div variants={fadeUpVariant}>
            <ContributionGraph weeks={weeks} totalContributions={totalContributions} />
          </motion.div>
        </motion.div>

        {/* Language chart */}
        {languages.length > 0 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="rounded-2xl border border-border/50 bg-surface/40 p-5 md:p-6 mb-10 backdrop-blur-sm"
          >
            <motion.h3 variants={fadeUpVariant} className="text-sm font-semibold text-text-primary mb-4">
              Top Languages
            </motion.h3>
            <motion.div variants={fadeUpVariant}>
              <LanguageChart languages={languages} />
            </motion.div>
          </motion.div>
        )}

        {/* Repo cards */}
        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.h3
            variants={fadeUpVariant}
            className="text-sm font-semibold text-text-primary mb-4"
          >
            {repos.length > 0 ? "Pinned Repositories" : "Recent Repositories"}
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {repos.slice(0, 6).map((repo) => (
              <motion.div key={repo.id} variants={fadeUpVariant}>
                <RepoCard repo={repo} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <a
            href={`https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "satyamkumar"}`}
            target="_blank"
            rel="noreferrer"
            aria-label="View all repositories on GitHub"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4 transition-colors"
          >
            View all repositories on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
