// GitHub API type definitions

export interface GitHubRepo {
  id: string;
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: {
    name: string;
    color: string;
  } | null;
  updatedAt: string;
  isPrivate: boolean;
  isFork: boolean;
}

export interface GitHubPinnedRepo extends GitHubRepo {
  openGraphImageUrl: string;
}

export interface ContributionDay {
  contributionCount: number;
  date: string;
  weekday: number;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface GitHubStats {
  login: string;
  name: string;
  bio: string | null;
  avatarUrl: string;
  followers: { totalCount: number };
  following: { totalCount: number };
  repositories: { totalCount: number };
  contributionsCollection: {
    totalCommitContributions: number;
    totalPullRequestContributions: number;
    totalIssueContributions: number;
    contributionCalendar: {
      totalContributions: number;
      weeks: ContributionWeek[];
    };
  };
  pinnedItems: {
    nodes: GitHubPinnedRepo[];
  };
}

export interface LanguageStat {
  name: string;
  color: string;
  size: number;
  percent: number;
}
