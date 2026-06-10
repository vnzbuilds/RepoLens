import type { FilterResult } from "./types";

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "venv",
  "__pycache__",
  ".cache",
  "coverage",
  ".turbo",
  "out",
  ".vercel",
]);

const IGNORED_FILES = new Set([
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lockb",
]);

const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".svg",
  ".ico",
  ".mp4",
  ".mp3",
  ".wav",
  ".pdf",
  ".zip",
  ".tar",
  ".gz",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
]);

const PRIORITY_PATTERNS = [
  /^readme/i,
  /package\.json$/,
  /requirements\.txt$/,
  /pyproject\.toml$/,
  /dockerfile$/i,
  /docker-compose/i,
  /\.env\.example$/,
  /schema\.prisma$/,
  /next\.config/,
  /vite\.config/,
  /tailwind\.config/,
  /tsconfig/,
  /^src\//,
  /^app\//,
  /^pages\//,
  /^components\//,
  /^lib\//,
  /^api\//,
  /^routes\//,
  /^models\//,
  /manage\.py$/,
  /main\.(ts|js|py|go|rs)$/,
  /index\.(ts|tsx|js|jsx)$/,
];

const MAX_FILE_SIZE = 100_000;
const MAX_FILES = 40;

function shouldIgnorePath(path: string): boolean {
  const parts = path.split("/");
  if (parts.some((part) => IGNORED_DIRS.has(part))) return true;

  const filename = parts[parts.length - 1];
  if (IGNORED_FILES.has(filename)) return true;

  const ext = filename.includes(".") ? `.${filename.split(".").pop()}` : "";
  if (BINARY_EXTENSIONS.has(ext.toLowerCase())) return true;

  return false;
}

function priorityScore(path: string): number {
  let score = 0;
  for (let i = 0; i < PRIORITY_PATTERNS.length; i++) {
    if (PRIORITY_PATTERNS[i].test(path)) {
      score += PRIORITY_PATTERNS.length - i;
    }
  }
  if (path.split("/").length <= 2) score += 2;
  if (/\.(ts|tsx|js|jsx|py|go|rs|rb|java)$/.test(path)) score += 3;
  return score;
}

export function filterFiles(
  tree: { path: string; type: string; size?: number }[],
): FilterResult {
  const includedFiles: string[] = [];
  const excludedFiles: string[] = [];

  const candidates = tree
    .filter((item) => item.type === "blob")
    .filter((item) => {
      if (shouldIgnorePath(item.path)) {
        excludedFiles.push(item.path);
        return false;
      }
      if (item.size && item.size > MAX_FILE_SIZE) {
        excludedFiles.push(item.path);
        return false;
      }
      return true;
    })
    .map((item) => ({ path: item.path, score: priorityScore(item.path) }))
    .sort((a, b) => b.score - a.score);

  for (const candidate of candidates.slice(0, MAX_FILES)) {
    includedFiles.push(candidate.path);
  }

  for (const candidate of candidates.slice(MAX_FILES)) {
    excludedFiles.push(candidate.path);
  }

  return { includedFiles, excludedFiles };
}
