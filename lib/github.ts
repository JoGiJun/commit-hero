import type { GitHubProfile, GitHubRepository } from "@/lib/commit-hero";

export class GitHubLookupError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = "GitHubLookupError";
  }
}

async function fetchGitHub<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (response.status === 404) {
    throw new GitHubLookupError("존재하지 않는 GitHub username입니다.", 404);
  }

  if (response.status === 403) {
    throw new GitHubLookupError("GitHub API 제한에 걸렸습니다. 잠시 후 다시 시도해주세요.", 403);
  }

  if (!response.ok) {
    throw new GitHubLookupError("GitHub 던전 입구가 잠시 닫혔습니다. 다시 시도해주세요.", response.status);
  }

  return response.json() as Promise<T>;
}

export async function fetchGitHubPublicData(username: string) {
  const encoded = encodeURIComponent(username);
  const [profile, repos] = await Promise.all([
    fetchGitHub<GitHubProfile>(`https://api.github.com/users/${encoded}`),
    fetchGitHub<GitHubRepository[]>(
      `https://api.github.com/users/${encoded}/repos?per_page=100&sort=updated&type=owner`,
    ),
  ]);

  return { profile, repos };
}
