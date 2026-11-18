import type { GitHubRepository } from "@/types/portfolio";

const GITHUB_USER = "SergioRobert0";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`;

export async function getGitHubRepositories(): Promise<GitHubRepository[]> {
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const response = await fetch(GITHUB_API, { headers });
    if (!response.ok) return [];

    const repositories = (await response.json()) as GitHubRepository[];
    return repositories
      .filter((repo) => !repo.fork && !repo.archived)
      .sort((a, b) => {
        const stars = b.stargazers_count - a.stargazers_count;
        return stars || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      });
  } catch {
    return [];
  }
}
