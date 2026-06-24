import { ApiError, GoogleGenAI } from "@google/genai";
import type {
  AgentReport,
  FileWithContent,
  ImportantFile,
  RepoMetadata,
  TechStack,
} from "./types";

const DEFAULT_MODEL = "gemini-2.5-flash";
const FALLBACK_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-flash-latest",
];

// Models with 0 free-tier quota or known outages — never call these
const BLOCKED_MODELS = new Set([
  "gemini-2.0-flash",
  "gemini-2.0-flash-001",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash-lite-001",
  "gemma-4-31b-it", // returns INTERNAL on current Google AI free tier
]);

function resolveModel(): string {
  const configured = process.env.GEMINI_MODEL?.trim();
  if (!configured || BLOCKED_MODELS.has(configured)) return DEFAULT_MODEL;
  return configured;
}

function resolveFallbackModel(): string | null {
  const fallback = process.env.GEMINI_FALLBACK_MODEL?.trim();
  if (!fallback || BLOCKED_MODELS.has(fallback) || fallback === resolveModel()) {
    return null;
  }
  return fallback;
}

function getClient() {
  const apiKey = process.env.GOOGLE_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not configured in Vercel environment variables.");
  }
  return new GoogleGenAI({ apiKey });
}

function truncateContent(content: string, max = 2000): string {
  if (content.length <= max) return content;
  return `${content.slice(0, max)}\n... [truncated]`;
}

function buildContext(
  metadata: RepoMetadata,
  techStack: TechStack,
  importantFiles: ImportantFile[],
  files: FileWithContent[],
  fileTree: string,
): string {
  const fileContents = files
    .slice(0, 15)
    .map((f) => `### ${f.path}\n\`\`\`\n${truncateContent(f.content)}\n\`\`\``)
    .join("\n\n");

  return `
Repository: ${metadata.owner}/${metadata.repo}
Description: ${metadata.description ?? "N/A"}
Primary Language: ${metadata.language ?? "Unknown"}
Stars: ${metadata.stars} | Forks: ${metadata.forks}
Default Branch: ${metadata.defaultBranch}

Detected Tech Stack (rule-based):
${JSON.stringify(techStack, null, 2)}

Important Files (ranked):
${importantFiles.slice(0, 10).map((f, i) => `${i + 1}. ${f.path} — ${f.reason}`).join("\n")}

Repository Structure (top paths):
${fileTree.split("\n").slice(0, 60).join("\n")}

File Contents:
${fileContents}
`.trim();
}

const SYSTEM_INSTRUCTION = `You are RepoLens, an expert codebase analyst. Return ONLY valid JSON (no markdown fences):

{
  "summary": "2-4 sentence repository overview",
  "techStack": {
    "language": ["..."],
    "frontend": ["..."],
    "backend": ["..."],
    "database": ["..."],
    "deployment": ["..."],
    "tooling": ["..."],
    "packageManager": "npm|yarn|pnpm|bun|null"
  },
  "architectureSummary": "Paragraph explaining how the system works end-to-end",
  "importantFiles": [{ "path": "...", "reason": "..." }],
  "fileSummaries": [{ "path": "...", "summary": "1-2 sentences" }],
  "risks": [{
    "level": "low|medium|high",
    "category": "Documentation|Security|Testing|Maintainability|Deployment|Developer Experience",
    "finding": "...",
    "recommendation": "..."
  }],
  "suggestedIssues": [{
    "title": "...",
    "body": "...",
    "labels": ["..."]
  }],
  "onboardingGuide": "Numbered steps for a new developer",
  "mermaidDiagram": "flowchart TD\\nA[...] --> B[...]"
}

Rules:
- Base findings only on the scanned files provided.
- Include 3-6 risks and 3-5 suggested issues when applicable.
- mermaidDiagram must be valid Mermaid flowchart syntax without backticks.
`;

function parseApiError(error: unknown): string {
  if (error instanceof ApiError) {
    try {
      const body = JSON.parse(error.message) as {
        error?: { message?: string; status?: string };
      };
      const msg = body.error?.message ?? error.message;
      const status = body.error?.status ?? String(error.status);

      if (status === "RESOURCE_EXHAUSTED" || msg.includes("quota")) {
        return (
          "Google AI rate limit reached. Use gemini-2.5-flash on the free tier " +
          "(do not use gemini-2.0-flash — it has 0 quota). Wait a minute and try again, " +
          "or enable billing in Google AI Studio."
        );
      }

      if (body.error?.message) {
        return `Google AI error (${status}): ${body.error.message}`;
      }
    } catch {
      // fall through
    }
    return `Google AI error: ${error.message}`;
  }
  if (error instanceof Error) return error.message;
  return "Analysis failed";
}

function isQuotaError(error: unknown): boolean {
  const msg = parseApiError(error);
  return msg.includes("rate limit") || msg.includes("quota") || msg.includes("RESOURCE_EXHAUSTED");
}

function isRetryableModelError(error: unknown): boolean {
  if (isQuotaError(error)) return false;
  if (error instanceof ApiError) {
    return error.status === 500 || error.status === 503 || error.status === 429;
  }
  const msg = parseApiError(error);
  return (
    msg.includes("INTERNAL") ||
    msg.includes("Internal error") ||
    msg.includes("UNAVAILABLE") ||
    msg.includes("high demand")
  );
}

async function callModel(
  client: GoogleGenAI,
  model: string,
  context: string,
  useJsonMode: boolean,
) {
  return client.models.generateContent({
    model,
    contents: context,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.3,
      ...(useJsonMode ? { responseMimeType: "application/json" } : {}),
    },
  });
}

function parseReportText(text: string): AgentReport {
  try {
    return JSON.parse(text) as AgentReport;
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as AgentReport;
    }
    throw new Error("Failed to parse AI response as JSON");
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateAgentReport(
  metadata: RepoMetadata,
  techStack: TechStack,
  importantFiles: ImportantFile[],
  files: FileWithContent[],
  fileTree: string,
): Promise<AgentReport> {
  const client = getClient();
  const context = buildContext(metadata, techStack, importantFiles, files, fileTree);

  const primary = resolveModel();
  const fallback = resolveFallbackModel();
  const models = [primary, ...(fallback ? [fallback] : []), ...FALLBACK_MODELS].filter(
    (m, i, arr) => !BLOCKED_MODELS.has(m) && arr.indexOf(m) === i,
  );

  let lastError: unknown;

  for (const model of models) {
    for (const useJsonMode of [true, false]) {
      try {
        const response = await callModel(client, model, context, useJsonMode);
        const text = response.text;
        if (!text) {
          throw new Error("AI model returned an empty response");
        }
        return parseReportText(text);
      } catch (error) {
        lastError = error;
        console.error(`Model ${model} (json=${useJsonMode}) failed:`, parseApiError(error));

        if (isQuotaError(error)) {
          break;
        }

        if (isRetryableModelError(error)) {
          break;
        }

        // Brief pause before retry on same model
        await sleep(2000);
      }
    }
  }

  throw new Error(parseApiError(lastError));
}
