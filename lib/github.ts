import { profile } from "./data";

export type GitHubUser = {
  avatarUrl: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  createdAt: string | null;
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

// Refreshes from GitHub at most once an hour.
const REVALIDATE = 3600;

export async function getUser(): Promise<GitHubUser> {
  const fallback: GitHubUser = {
    avatarUrl: `https://github.com/${profile.github}.png?size=460`,
    bio: null,
    publicRepos: 0,
    followers: 0,
    createdAt: null,
  };
  try {
    const res = await fetch(`https://api.github.com/users/${profile.github}`, {
      headers,
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return fallback;
    const u = await res.json();
    return {
      avatarUrl: `${u.avatar_url}${u.avatar_url.includes("?") ? "&" : "?"}s=460`,
      bio: u.bio,
      publicRepos: u.public_repos ?? 0,
      followers: u.followers ?? 0,
      createdAt: u.created_at ?? null,
    };
  } catch {
    return fallback;
  }
}

