"use client";

import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { ImportantFiles } from "./important-files";
import { MermaidDiagram } from "./mermaid-diagram";
import { RiskReport } from "./risk-report";
import { SuggestedIssues } from "./suggested-issues";
import { TechStackCard } from "./tech-stack-card";
import { composeMarkdownReport } from "@/lib/report-composer";
import type { AgentReport, RepoMetadata } from "@/lib/types";

export interface ReportData {
  id: string;
  repository: {
    owner: string;
    name: string;
    repoUrl: string;
    stars: number;
    forks: number;
    language: string | null;
    description: string | null;
  };
  summary: string | null;
  techStack: AgentReport["techStack"] | null;
  architectureSummary: string | null;
  importantFiles: AgentReport["importantFiles"] | null;
  riskReport: AgentReport["risks"] | null;
  suggestedIssues: AgentReport["suggestedIssues"] | null;
  onboardingGuide: string | null;
  mermaidDiagram: string | null;
  fileTree: string | null;
}

export function ReportDashboard({ report }: { report: ReportData }) {
  const [exporting, setExporting] = useState(false);

  const metadata: RepoMetadata = {
    owner: report.repository.owner,
    repo: report.repository.name,
    defaultBranch: "main",
    visibility: "public",
    language: report.repository.language,
    stars: report.repository.stars,
    forks: report.repository.forks,
    lastUpdated: "",
    description: report.repository.description,
  };

  function handleExport() {
    if (!report.summary || !report.techStack) return;
    setExporting(true);

    const markdown = composeMarkdownReport(
      metadata,
      {
        summary: report.summary,
        techStack: report.techStack,
        architectureSummary: report.architectureSummary ?? "",
        importantFiles: report.importantFiles ?? [],
        fileSummaries: [],
        risks: report.riskReport ?? [],
        suggestedIssues: report.suggestedIssues ?? [],
        onboardingGuide: report.onboardingGuide ?? "",
        mermaidDiagram: report.mermaidDiagram ?? "",
      },
      report.techStack,
    );

    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `repolens-${report.repository.owner}-${report.repository.name}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setExporting(false);
  }

  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-4 border-b border-slate-800 pb-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-violet-400">Repository Report</p>
          <h1 className="mt-1 text-3xl font-bold text-white">
            {report.repository.owner}/{report.repository.name}
          </h1>
          {report.repository.description && (
            <p className="mt-2 max-w-2xl text-slate-400">{report.repository.description}</p>
          )}
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-400">
            <span>⭐ {report.repository.stars}</span>
            <span>🍴 {report.repository.forks}</span>
            {report.repository.language && <span>{report.repository.language}</span>}
          </div>
        </div>
        <div className="flex gap-3">
          <a
            href={report.repository.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
          >
            <ExternalLink className="h-4 w-4" />
            View on GitHub
          </a>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm text-white hover:bg-violet-500 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            Export Markdown
          </button>
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Repository Overview</h2>
        <p className="leading-relaxed text-slate-300">{report.summary}</p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Detected Tech Stack</h2>
        {report.techStack && <TechStackCard techStack={report.techStack} />}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Architecture Summary</h2>
        <p className="leading-relaxed text-slate-300">{report.architectureSummary}</p>
      </section>

      {report.mermaidDiagram && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Architecture Diagram</h2>
          <MermaidDiagram chart={report.mermaidDiagram} />
        </section>
      )}

      {report.importantFiles && report.importantFiles.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Important Files</h2>
          <ImportantFiles files={report.importantFiles} />
        </section>
      )}

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Risk Report</h2>
        <RiskReport risks={report.riskReport ?? []} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Suggested GitHub Issues</h2>
        <SuggestedIssues issues={report.suggestedIssues ?? []} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Developer Onboarding Guide</h2>
        <div className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-6">
          <p className="whitespace-pre-wrap leading-relaxed text-slate-300">
            {report.onboardingGuide}
          </p>
        </div>
      </section>

      {report.fileTree && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Repository Structure</h2>
          <pre className="overflow-x-auto rounded-xl border border-slate-700/80 bg-slate-900/50 p-4 text-sm text-slate-300">
            {report.fileTree}
          </pre>
        </section>
      )}
    </div>
  );
}
