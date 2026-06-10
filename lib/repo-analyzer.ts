import { generateAgentReport } from "./agent";
import { filterFiles } from "./file-filter";
import {
  fetchFileContents,
  fetchFileTree,
  fetchRepoMetadata,
  formatFileTree,
} from "./github";
import { rankImportantFiles } from "./importance-ranker";
import { detectTechStack } from "./stack-detector";
import type { AgentReport, AgentStep, RepoMetadata } from "./types";

export interface AnalysisResult {
  metadata: RepoMetadata;
  report: AgentReport;
  fileTree: string;
  includedFiles: string[];
  steps: AgentStep[];
}

export async function analyzeRepository(
  repoUrl: string,
  onStep?: (step: AgentStep) => void,
): Promise<AnalysisResult> {
  const steps: AgentStep[] = [];
  const track = (step: AgentStep) => {
    steps.push(step);
    onStep?.(step);
  };

  track("fetching");
  const metadata = await fetchRepoMetadata(repoUrl);

  track("scanning");
  const tree = await fetchFileTree(metadata.owner, metadata.repo, metadata.defaultBranch);
  const allPaths = tree.filter((t) => t.type === "blob").map((t) => t.path);

  track("filtering");
  const { includedFiles } = filterFiles(tree);

  track("detecting");
  const fileContents = await fetchFileContents(
    metadata.owner,
    metadata.repo,
    metadata.defaultBranch,
    includedFiles,
  );
  const techStack = detectTechStack(allPaths, fileContents);

  track("ranking");
  const importantFiles = rankImportantFiles(includedFiles);

  track("analyzing");
  const fileTree = formatFileTree(allPaths.slice(0, 200));

  track("architecture");
  track("risks");
  track("issues");
  track("composing");

  const report = await generateAgentReport(
    metadata,
    techStack,
    importantFiles,
    fileContents,
    fileTree,
  );

  if (!report.importantFiles?.length) {
    report.importantFiles = importantFiles;
  }

  track("completed");

  return {
    metadata,
    report,
    fileTree,
    includedFiles,
    steps,
  };
}
