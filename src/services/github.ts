import type {
  GitHubStats,
  LanguageStat,
  GitHubRepo,
} from "@/types/github";

const GITHUB_API = "https://api.github.com/graphql";
const GITHUB_REST = "https://api.github.com";
const USERNAME = process.env.GITHUB_USERNAME ?? "satyamkumar";
const TOKEN = process.env.GITHUB_TOKEN ?? "";

const STATS_QUERY = `
  query GitHubStats($login: String!) {
    user(login: $login) {
      login
      name
      bio
      avatarUrl
      followers { totalCount }
      following { totalCount }
      repositories(privacy: PUBLIC) { totalCount }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
              weekday
            }
          }
        }
      }
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            id
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            isPrivate
            isFork
            openGraphImageUrl
            updatedAt
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }
  }
`;

async function graphql<T>(
  query: string,
  variables: Record<string, unknown>
): Promise<T | null> {
  if (!TOKEN) return null;
  try {
    const res = await fetch(GITHUB_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data as T;
  } catch {
    return null;
  }
}

export async function getGitHubStats(): Promise<GitHubStats | null> {
  const data = await graphql<{ user: GitHubStats }>(STATS_QUERY, {
    login: USERNAME,
  });
  return data?.user ?? null;
}

export async function getPublicRepos(): Promise<GitHubRepo[]> {
  if (!TOKEN) return [];
  try {
    const res = await fetch(
      `${GITHUB_REST}/users/${USERNAME}/repos?sort=updated&per_page=6&type=public`,
      {
        headers: { Authorization: `Bearer ${TOKEN}` },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return [];
    const repos = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return repos.map((r: any) => ({
      id: String(r.id),
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepageUrl: r.homepage,
      stargazerCount: r.stargazers_count,
      forkCount: r.forks_count,
      primaryLanguage: r.language
        ? { name: r.language, color: languageColor(r.language) }
        : null,
      updatedAt: r.updated_at,
      isPrivate: r.private,
      isFork: r.fork,
    })) as GitHubRepo[];
  } catch {
    return [];
  }
}

export async function getLanguageStats(
  repos: GitHubRepo[]
): Promise<LanguageStat[]> {
  const totals: Record<string, { color: string; size: number }> = {};
  for (const repo of repos) {
    if (repo.primaryLanguage) {
      const { name, color } = repo.primaryLanguage;
      if (!totals[name]) totals[name] = { color, size: 0 };
      totals[name].size += 1;
    }
  }
  const total = Object.values(totals).reduce((s, v) => s + v.size, 0);
  return Object.entries(totals)
    .map(([name, { color, size }]) => ({
      name,
      color,
      size,
      percent: total ? Math.round((size / total) * 100) : 0,
    }))
    .sort((a, b) => b.size - a.size)
    .slice(0, 6);
}

/** Fallback color map for common languages */
function languageColor(lang: string): string {
  const map: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    Python: "#3572A5",
    Java: "#b07219",
    CSS: "#563d7c",
    HTML: "#e34c26",
    Rust: "#dea584",
    Go: "#00ADD8",
    "C++": "#f34b7d",
    Shell: "#89e051",
    MDX: "#fcb32c",
    Markdown: "#083fa1",
  };
  return map[lang] ?? "#94a3b8";
}
