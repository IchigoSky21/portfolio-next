import { cacheLife } from "next/cache";
import { projects } from "@/content/projects";

// Live data from GitHub, refreshed in the background at most about once an hour.
// Visitors never wait for GitHub: they get the cached copy while a fresh one is fetched.
//
// Works without any setup. Optional: add a GITHUB_TOKEN environment variable in Vercel
// (a fine-grained token with no extra permissions) to raise GitHub's rate limit.

export type RepoStats = {
  commits: number | null; // your own commits in the repo
  stars: number;
  language: string | null;
};

export type GitHubData = {
  repos: Record<string, RepoStats>; // by project slug
  publicRepos: number | null;
  totalCommits: number; // your commits across the projects on this page
};

type Repo = { full_name: string; stargazers_count: number; language: string | null; private?: boolean };

const API = process.env.GITHUB_API_URL || "https://api.github.com";
const USER = "IchigoSky21";

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-next",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    // Network error, timeout or rate limit: the page falls back to the numbers in projects.ts
    return null;
  }
}

// "owner/name" from a GitHub URL, or null for anything else
function repoPath(url?: string) {
  const m = url?.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/);
  return m ? `${m[1]}/${m[2]}` : null;
}

async function myCommits(path: string) {
  const list = await gh<{ login?: string; contributions: number }[]>(`/repos/${path}/contributors?per_page=100`);
  return list?.find((c) => c.login?.toLowerCase() === USER.toLowerCase())?.contributions ?? null;
}

export async function getGitHubData(): Promise<GitHubData> {
  "use cache";
  cacheLife("hours");

  // One request covers every repo you own; repos of other people are looked up one by one
  const owned = await gh<Repo[]>(`/users/${USER}/repos?per_page=100`);

  const entries = await Promise.all(
    projects.map(async (p) => {
      const path = repoPath(p.repo);
      if (!path) return null;
      const mine = path.toLowerCase().startsWith(`${USER.toLowerCase()}/`);
      const [repo, commits] = await Promise.all([
        mine ? owned?.find((r) => r.full_name.toLowerCase() === path.toLowerCase()) : gh<Repo>(`/repos/${path}`),
        myCommits(path),
      ]);
      const stats: RepoStats = {
        commits: commits ?? p.commits ?? null,
        stars: repo?.stargazers_count ?? 0,
        language: repo?.language ?? null,
      };
      return [p.slug, stats] as const;
    }),
  );

  const repos = Object.fromEntries(entries.filter((e) => e !== null));
  return {
    repos,
    publicRepos: owned ? owned.length : null,
    totalCommits: Object.values(repos).reduce((sum, r) => sum + (r.commits ?? 0), 0),
  };
}
