import { GoogleGenAI } from "@google/genai";
import type {
  AgentReport,
  FileWithContent,
  ImportantFile,
  RepoMetadata,
  TechStack,
} from "./types";

const MODEL = process.env.GEMINI_MODEL ?? "gemma-4-31b-it";

function getClient() {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not configured");
  }
  return new GoogleGenAI({ apiKey });
}

function truncateContent(content: string, max = 4000): string {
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
${importantFiles.map((f, i) => `${i + 1}. ${f.path} — ${f.reason}`).join("\n")}

Repository Structure:
${fileTree}

File Contents:
${fileContents}
`.trim();
}

const SYSTEM_INSTRUCTION = `You are RepoLens, an expert codebase analyst. Analyze the provided repository context and return ONLY valid JSON (no markdown fences) matching this schema:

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
- Base findings only on the scanned files provided. Prefix uncertain findings with "Based on the scanned files..."
- Include 3-6 risks and 3-5 suggested issues when applicable.
- mermaidDiagram must be valid Mermaid flowchart syntax without backticks.
- Refine the rule-based tech stack with your analysis.
`;

export async function generateAgentReport(
  metadata: RepoMetadata,
  techStack: TechStack,
  importantFiles: ImportantFile[],
  files: FileWithContent[],
  fileTree: string,
): Promise<AgentReport> {
  const client = getClient();
  const context = buildContext(metadata, techStack, importantFiles, files, fileTree);

  const response = await client.models.generateContent({
    model: MODEL,
    contents: context,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.3,
      responseMimeType: "application/json",
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("AI model returned an empty response");
  }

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
