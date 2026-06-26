import { getGitHubStats, getPublicRepos, getLanguageStats } from "@/services/github";
import {
  fallbackStats,
  fallbackRepos,
  fallbackLanguages,
} from "@/services/github-fallback";
import { GitHubSectionClient } from "./github-section-client";

// This is a Server Component — data fetching happens on the server
export async function GitHubSection() {
  const hasToken = Boolean(process.env.GITHUB_TOKEN);

  let stats = null;
  let repos = fallbackRepos;
  let languages = fallbackLanguages;
  let totalContributions = fallbackStats.contributionsCollection.contributionCalendar.totalContributions;
  let weeks = fallbackStats.contributionsCollection.contributionCalendar.weeks;
  let repoCount = fallbackStats.repositories.totalCount;
  let commitCount = fallbackStats.contributionsCollection.totalCommitContributions;
  let isLive = false;

  if (hasToken) {
    try {
      const [apiStats, apiRepos] = await Promise.all([
        getGitHubStats(),
        getPublicRepos(),
      ]);

      if (apiStats) {
        stats = apiStats;
        totalContributions =
          apiStats.contributionsCollection.contributionCalendar.totalContributions;
        weeks = apiStats.contributionsCollection.contributionCalendar.weeks;
        repoCount = apiStats.repositories.totalCount;
        commitCount = apiStats.contributionsCollection.totalCommitContributions;
        isLive = true;
      }

      if (apiRepos.length > 0) {
        repos = apiRepos;
        // Use pinned repos if available
        if (stats?.pinnedItems?.nodes?.length) {
          repos = stats.pinnedItems.nodes;
        }
        languages = await getLanguageStats(repos);
      }
    } catch {
      // Graceful fallback — already set above
    }
  }

  return (
    <GitHubSectionClient
      weeks={weeks}
      totalContributions={totalContributions}
      repos={repos}
      languages={languages}
      repoCount={repoCount}
      commitCount={commitCount}
      isLive={isLive}
    />
  );
}
