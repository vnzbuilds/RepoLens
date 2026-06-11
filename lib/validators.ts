import { z } from "zod";

export const analyzeRequestSchema = z.object({
  repoUrl: z
    .string()
    .url("Please provide a valid URL")
    .refine(
      (url) => /^https?:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/i.test(url),
      "URL must be a GitHub repository link (e.g. https://github.com/owner/repo)",
    ),
});

export function parseGitHubUrl(repoUrl: string): { owner: string; repo: string } {
  const url = new URL(repoUrl.replace(/\/$/, ""));
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length < 2) {
    throw new Error("Invalid GitHub repository URL");
  }
  return { owner: parts[0], repo: parts[1].replace(/\.git$/, "") };
}
