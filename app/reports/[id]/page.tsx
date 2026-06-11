import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { ReportDashboard } from "@/components/report-dashboard";
import type { AgentReport } from "@/lib/types";
import { db } from "@/lib/db";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const report = await db.analysisReport.findUnique({
    where: { id },
    include: { repository: true },
  });

  if (!report) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0b0f1a]">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Analyze another repo
          </Link>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Sparkles className="h-4 w-4 text-violet-400" />
            RepoLens
          </div>
        </div>

        <ReportDashboard
          report={{
            id: report.id,
            repository: {
              owner: report.repository.owner,
              name: report.repository.name,
              repoUrl: report.repository.repoUrl,
              stars: report.repository.stars,
              forks: report.repository.forks,
              language: report.repository.primaryLanguage,
              description: report.repository.description,
            },
            summary: report.summary,
            techStack: report.techStack as AgentReport["techStack"] | null,
            architectureSummary: report.architectureSummary,
            importantFiles: report.importantFiles as AgentReport["importantFiles"] | null,
            riskReport: report.riskReport as AgentReport["risks"] | null,
            suggestedIssues: report.suggestedIssues as AgentReport["suggestedIssues"] | null,
            onboardingGuide: report.onboardingGuide,
            mermaidDiagram: report.mermaidDiagram,
            fileTree: report.fileTree,
          }}
        />
      </div>
    </main>
  );
}
