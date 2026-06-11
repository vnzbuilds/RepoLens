import type { ImportantFile } from "./types";

const SIGNALS: { pattern: RegExp; score: number; reason: string }[] = [
  { pattern: /app\/api\/.*route\.(ts|js)$/, score: 100, reason: "Main API route handling backend logic." },
  { pattern: /pages\/api\//, score: 95, reason: "API endpoint for server-side operations." },
  { pattern: /schema\.prisma$/, score: 90, reason: "Database schema defining data models." },
  { pattern: /package\.json$/, score: 88, reason: "Defines project dependencies, scripts, and framework." },
  { pattern: /main\.(ts|js|py|go)$/, score: 85, reason: "Application entry point." },
  { pattern: /app\/page\.(tsx|jsx|ts|js)$/, score: 84, reason: "Main application entry page." },
  { pattern: /index\.(ts|tsx|js|jsx)$/, score: 80, reason: "Module or application index file." },
  { pattern: /^lib\//, score: 75, reason: "Core utility or service module." },
  { pattern: /auth/, score: 72, reason: "Authentication-related logic." },
  { pattern: /readme/i, score: 70, reason: "Primary project documentation." },
  { pattern: /dockerfile/i, score: 65, reason: "Container deployment configuration." },
  { pattern: /next\.config/, score: 60, reason: "Framework configuration." },
  { pattern: /\.env\.example$/, score: 58, reason: "Environment variable documentation." },
];

export function rankImportantFiles(paths: string[]): ImportantFile[] {
  const ranked = paths
    .map((path) => {
      let bestScore = 10;
      let reason = "Source file included in repository analysis.";

      for (const signal of SIGNALS) {
        if (signal.pattern.test(path) && signal.score > bestScore) {
          bestScore = signal.score;
          reason = signal.reason;
        }
      }

      return { path, reason, importanceScore: bestScore };
    })
    .sort((a, b) => (b.importanceScore ?? 0) - (a.importanceScore ?? 0))
    .slice(0, 15);

  return ranked;
}
