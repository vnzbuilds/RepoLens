import type { FileWithContent, RepoMetadata } from "./types";
import { parseGitHubUrl } from "./validators";

const GITHUB_API = "https://api.github.com";

interface GitHubTreeItem {
  path: string;
  type: "blob" | "tree";
  size?: number;
}

interface GitHubRepoResponse {
  name: string;
  default_branch: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  private: boolean;
}

async function githubFetch<T>(path: string): Promise<T> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "RepoLens/1.0",
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${GITHUB_API}${path}`, { headers });

  if (!response.ok) {
    const message = await response.text();
    if (response.status === 404) {
      throw new Error("Repository not found or is private. Only public repositories are supported in MVP.");
    }
    if (response.status === 403) {
      throw new Error("GitHub API rate limit exceeded. Try again later or add a GITHUB_TOKEN.");
    }
    throw new Error(`GitHub API error (${response.status}): ${message}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchRepoMetadata(repoUrl: string): Promise<RepoMetadata> {
  const { owner, repo } = parseGitHubUrl(repoUrl);
  const data = await githubFetch<GitHubRepoResponse>(`/repos/${owner}/${repo}`);

  return {
    owner,
    repo: data.name,
    defaultBranch: data.default_branch,
    visibility: data.private ? "private" : "public",
    language: data.language,
    stars: data.stargazers_count,
    forks: data.forks_count,
    lastUpdated: data.updated_at,
    description: data.description,
  };
}

export async function fetchFileTree(
  owner: string,
  repo: string,
  branch: string,
): Promise<GitHubTreeItem[]> {
  const treeData = await githubFetch<{ tree: GitHubTreeItem[] }>(
    `/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`,
  );
  return treeData.tree;
}

export async function fetchFileContents(
  owner: string,
  repo: string,
  branch: string,
  paths: string[],
): Promise<FileWithContent[]> {
  const results: FileWithContent[] = [];

  for (const path of paths) {
    try {
      const data = await githubFetch<{ content: string; encoding: string }>(
        `/repos/${owner}/${repo}/contents/${path}?ref=${branch}`,
      );

      if (data.encoding === "base64" && data.content) {
        const content = Buffer.from(data.content, "base64").toString("utf-8");
        results.push({ path, content });
      }
    } catch {
      // Skip files that fail to fetch
    }
  }

  return results;
}

export function formatFileTree(paths: string[]): string {
  const tree: Record<string, unknown> = {};

  for (const filePath of paths.sort()) {
    const parts = filePath.split("/");
    let current = tree;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (i === parts.length - 1) {
        current[part] = null;
      } else {
        if (!current[part] || current[part] === null) {
          current[part] = {};
        }
        current = current[part] as Record<string, unknown>;
      }
    }
  }

  function render(node: Record<string, unknown>, indent = 0): string {
    const lines: string[] = [];
    const prefix = "  ".repeat(indent);

    for (const [key, value] of Object.entries(node)) {
      if (value === null) {
        lines.push(`${prefix}${key}`);
      } else {
        lines.push(`${prefix}${key}/`);
        lines.push(render(value as Record<string, unknown>, indent + 1));
      }
    }

    return lines.join("\n");
  }

  return render(tree);
}
