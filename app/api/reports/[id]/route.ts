import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const report = await db.analysisReport.findUnique({
    where: { id },
    include: {
      repository: true,
      analyzedFiles: true,
    },
  });

  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  return NextResponse.json({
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
    techStack: report.techStack,
    architectureSummary: report.architectureSummary,
    importantFiles: report.importantFiles,
    riskReport: report.riskReport,
    suggestedIssues: report.suggestedIssues,
    onboardingGuide: report.onboardingGuide,
    mermaidDiagram: report.mermaidDiagram,
    fileTree: report.fileTree,
    analyzedFiles: report.analyzedFiles.map((f) => ({
      path: f.filePath,
      summary: f.summary,
    })),
    createdAt: report.createdAt,
  });
}
