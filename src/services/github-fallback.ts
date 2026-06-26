// Fallback static data displayed when no GitHub token is configured
import type { GitHubStats, GitHubRepo, LanguageStat } from "@/types/github";

// Realistic mock contribution weeks (last 26 weeks)
function makeFakeWeeks() {
  const weeks = [];
  const now = new Date();
  for (let w = 25; w >= 0; w--) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(now);
      date.setDate(date.getDate() - w * 7 - (6 - d));
      days.push({
        date: date.toISOString().split("T")[0],
        contributionCount: Math.random() > 0.35 ? Math.floor(Math.random() * 8) : 0,
        weekday: d,
      });
    }
    weeks.push({ contributionDays: days });
  }
  return weeks;
}

export const fallbackStats: Pick<
  GitHubStats,
  | "login"
  | "name"
  | "repositories"
  | "contributionsCollection"
> = {
  login: "satyamkumar",
  name: "Satyam Kumar",
  repositories: { totalCount: 12 },
  contributionsCollection: {
    totalCommitContributions: 340,
    totalPullRequestContributions: 18,
    totalIssueContributions: 24,
    contributionCalendar: {
      totalContributions: 382,
      weeks: makeFakeWeeks(),
    },
  },
};

export const fallbackRepos: GitHubRepo[] = [
  {
    id: "1",
    name: "gurly-ecommerce",
    description: "Production-oriented fashion e-commerce platform — Next.js, Supabase, Prisma, PostgreSQL",
    url: "#",
    homepageUrl: null,
    stargazerCount: 0,
    forkCount: 0,
    primaryLanguage: { name: "TypeScript", color: "#3178c6" },
    updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    isPrivate: false,
    isFork: false,
  },
  {
    id: "2",
    name: "skillgraph-ai",
    description: "AI career intelligence platform — Next.js, FastAPI, LLMs, PostgreSQL",
    url: "#",
    homepageUrl: null,
    stargazerCount: 0,
    forkCount: 0,
    primaryLanguage: { name: "Python", color: "#3572A5" },
    updatedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    isPrivate: false,
    isFork: false,
  },
  {
    id: "3",
    name: "nova-super-ai",
    description: "Desktop AI assistant with voice interaction, workflow automation, and LLM integration",
    url: "#",
    homepageUrl: null,
    stargazerCount: 0,
    forkCount: 0,
    primaryLanguage: { name: "Python", color: "#3572A5" },
    updatedAt: new Date(Date.now() - 14 * 86400000).toISOString(),
    isPrivate: false,
    isFork: false,
  },
  {
    id: "4",
    name: "smarttable-os",
    description: "QR-code restaurant ordering platform — React, Node.js, PostgreSQL",
    url: "#",
    homepageUrl: null,
    stargazerCount: 0,
    forkCount: 0,
    primaryLanguage: { name: "TypeScript", color: "#3178c6" },
    updatedAt: new Date(Date.now() - 21 * 86400000).toISOString(),
    isPrivate: false,
    isFork: false,
  },
  {
    id: "5",
    name: "flowguard",
    description: "Workflow monitoring platform with operational dashboards and modular UI architecture",
    url: "#",
    homepageUrl: null,
    stargazerCount: 0,
    forkCount: 0,
    primaryLanguage: { name: "TypeScript", color: "#3178c6" },
    updatedAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    isPrivate: false,
    isFork: false,
  },
  {
    id: "6",
    name: "remote-jobs-platform",
    description: "Responsive remote job discovery app with intelligent filtering and reusable components",
    url: "#",
    homepageUrl: null,
    stargazerCount: 0,
    forkCount: 0,
    primaryLanguage: { name: "JavaScript", color: "#f1e05a" },
    updatedAt: new Date(Date.now() - 45 * 86400000).toISOString(),
    isPrivate: false,
    isFork: false,
  },
];

export const fallbackLanguages: LanguageStat[] = [
  { name: "TypeScript", color: "#3178c6", size: 4, percent: 45 },
  { name: "Python", color: "#3572A5", size: 2, percent: 28 },
  { name: "JavaScript", color: "#f1e05a", size: 1, percent: 15 },
  { name: "CSS", color: "#563d7c", size: 1, percent: 12 },
];
