import type { TechStack } from "./types";

function hasFile(paths: string[], pattern: RegExp): boolean {
  return paths.some((p) => pattern.test(p));
}

function readPackageJson(files: { path: string; content: string }[]): Record<string, unknown> | null {
  const pkg = files.find((f) => f.path === "package.json" || f.path.endsWith("/package.json"));
  if (!pkg) return null;
  try {
    return JSON.parse(pkg.content) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function detectTechStack(
  paths: string[],
  files: { path: string; content: string }[],
): TechStack {
  const stack: TechStack = {
    language: [],
    frontend: [],
    backend: [],
    database: [],
    deployment: [],
    tooling: [],
    packageManager: null,
  };

  const pkg = readPackageJson(files);
  const deps = {
    ...(pkg?.dependencies as Record<string, string> | undefined),
    ...(pkg?.devDependencies as Record<string, string> | undefined),
  };

  if (hasFile(paths, /package\.json$/)) {
    stack.language.push("JavaScript/TypeScript");
    if (hasFile(paths, /tsconfig/)) stack.language.push("TypeScript");
  }
  if (hasFile(paths, /requirements\.txt$/) || hasFile(paths, /pyproject\.toml$/)) {
    stack.language.push("Python");
  }
  if (hasFile(paths, /\.go$/)) stack.language.push("Go");
  if (hasFile(paths, /\.rs$/)) stack.language.push("Rust");

  if (deps?.next || hasFile(paths, /next\.config/)) stack.frontend.push("Next.js");
  if (deps?.react) stack.frontend.push("React");
  if (deps?.["@remix-run/react"]) stack.frontend.push("Remix");
  if (deps?.vue) stack.frontend.push("Vue");
  if (deps?.svelte || deps?.["@sveltejs/kit"]) stack.frontend.push("Svelte");
  if (hasFile(paths, /tailwind\.config/)) stack.frontend.push("Tailwind CSS");
  if (hasFile(paths, /vite\.config/)) stack.frontend.push("Vite");

  if (deps?.express) stack.backend.push("Express");
  if (deps?.fastify) stack.backend.push("Fastify");
  if (deps?.["@nestjs/core"]) stack.backend.push("NestJS");
  if (hasFile(paths, /django|manage\.py/)) stack.backend.push("Django");
  if (hasFile(paths, /flask/)) stack.backend.push("Flask");
  if (hasFile(paths, /app\/api\//) || hasFile(paths, /pages\/api\//)) {
    stack.backend.push("API Routes");
  }

  if (hasFile(paths, /schema\.prisma$/)) {
    stack.database.push("Prisma");
    if (files.some((f) => f.path.includes("schema.prisma") && f.content.includes("postgresql"))) {
      stack.database.push("PostgreSQL");
    }
    if (files.some((f) => f.path.includes("schema.prisma") && f.content.includes("sqlite"))) {
      stack.database.push("SQLite");
    }
  }
  if (deps?.mongoose) stack.database.push("MongoDB");
  if (deps?.pg || deps?.["@vercel/postgres"]) stack.database.push("PostgreSQL");
  if (hasFile(paths, /supabase/)) stack.database.push("Supabase");

  if (hasFile(paths, /dockerfile/i)) stack.deployment.push("Docker");
  if (hasFile(paths, /docker-compose/i)) stack.deployment.push("Docker Compose");
  if (hasFile(paths, /vercel\.json$/)) stack.deployment.push("Vercel");
  if (hasFile(paths, /netlify\.toml$/)) stack.deployment.push("Netlify");
  if (hasFile(paths, /\.github\/workflows\//)) stack.deployment.push("GitHub Actions");

  if (hasFile(paths, /eslint/)) stack.tooling.push("ESLint");
  if (hasFile(paths, /prettier/)) stack.tooling.push("Prettier");
  if (hasFile(paths, /jest|vitest/)) stack.tooling.push("Testing");
  if (hasFile(paths, /playwright|cypress/)) stack.tooling.push("E2E Testing");

  if (hasFile(paths, /pnpm-lock/)) stack.packageManager = "pnpm";
  else if (hasFile(paths, /yarn\.lock/)) stack.packageManager = "yarn";
  else if (hasFile(paths, /package-lock/)) stack.packageManager = "npm";
  else if (hasFile(paths, /bun\.lockb/)) stack.packageManager = "bun";

  const dedupe = (arr: string[]) => [...new Set(arr)];
  return {
    language: dedupe(stack.language),
    frontend: dedupe(stack.frontend),
    backend: dedupe(stack.backend),
    database: dedupe(stack.database),
    deployment: dedupe(stack.deployment),
    tooling: dedupe(stack.tooling),
    packageManager: stack.packageManager,
  };
}
