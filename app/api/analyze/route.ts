import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { formatClientError } from "@/lib/errors";
import { analyzeRepository } from "@/lib/repo-analyzer";
import { analyzeRequestSchema } from "@/lib/validators";

export const maxDuration = 120;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { repoUrl } = analyzeRequestSchema.parse(body);

    const result = await analyzeRepository(repoUrl);

    const repository = await db.repository.upsert({
      where: {
        owner_name: {
          owner: result.metadata.owner,
          name: result.metadata.repo,
        },
      },
      create: {
        owner: result.metadata.owner,
        name: result.metadata.repo,
        repoUrl,
        defaultBranch: result.metadata.defaultBranch,
        description: result.metadata.description,
        primaryLanguage: result.metadata.language,
        stars: result.metadata.stars,
        forks: result.metadata.forks,
      },
      update: {
        repoUrl,
        defaultBranch: result.metadata.defaultBranch,
        description: result.metadata.description,
        primaryLanguage: result.metadata.language,
        stars: result.metadata.stars,
        forks: result.metadata.forks,
      },
    });

    const analysisReport = await db.analysisReport.create({
      data: {
        repositoryId: repository.id,
        summary: result.report.summary,
        architectureSummary: result.report.architectureSummary,
        techStack: JSON.parse(JSON.stringify(result.report.techStack)),
        importantFiles: JSON.parse(JSON.stringify(result.report.importantFiles)),
        riskReport: JSON.parse(JSON.stringify(result.report.risks)),
        suggestedIssues: JSON.parse(JSON.stringify(result.report.suggestedIssues)),
        onboardingGuide: result.report.onboardingGuide,
        mermaidDiagram: result.report.mermaidDiagram,
        fileTree: result.fileTree,
        status: "completed",
        analyzedFiles: {
          create: (result.report.fileSummaries ?? []).map((file) => ({
            filePath: file.path,
            summary: file.summary,
          })),
        },
      },
    });

    return NextResponse.json({
      reportId: analysisReport.id,
      status: "completed",
    });
  } catch (error) {
    console.error("Analyze failed:", error);
    const message = formatClientError(error);
    const status =
      message.includes("URL must") ||
      message.includes("valid URL") ||
      message.includes("GitHub repository URL")
        ? 400
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
