export interface RepoMetadata {
  owner: string;
  repo: string;
  defaultBranch: string;
  visibility: string;
  language: string | null;
  stars: number;
  forks: number;
  lastUpdated: string;
  description: string | null;
}

export interface TechStack {
  language: string[];
  frontend: string[];
  backend: string[];
  database: string[];
  deployment: string[];
  tooling: string[];
  packageManager: string | null;
}

export interface ImportantFile {
  path: string;
  reason: string;
  importanceScore?: number;
}

export interface RiskFinding {
  level: "low" | "medium" | "high";
  category: string;
  finding: string;
  recommendation: string;
}

export interface SuggestedIssue {
  title: string;
  body: string;
  labels: string[];
}

export interface AgentReport {
  summary: string;
  techStack: TechStack;
  architectureSummary: string;
  importantFiles: ImportantFile[];
  fileSummaries: { path: string; summary: string }[];
  risks: RiskFinding[];
  suggestedIssues: SuggestedIssue[];
  onboardingGuide: string;
  mermaidDiagram: string;
}

export interface FilterResult {
  includedFiles: string[];
  excludedFiles: string[];
}

export interface FileWithContent {
  path: string;
  content: string;
}

export type AgentStep =
  | "fetching"
  | "scanning"
  | "filtering"
  | "detecting"
  | "ranking"
  | "analyzing"
  | "architecture"
  | "risks"
  | "issues"
  | "composing"
  | "completed";
