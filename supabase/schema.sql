-- Run this ONCE in Supabase → SQL Editor → New query → Run
-- Creates all tables for RepoLens

CREATE TABLE IF NOT EXISTS "Repository" (
    "id" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "repoUrl" TEXT NOT NULL,
    "defaultBranch" TEXT,
    "description" TEXT,
    "primaryLanguage" TEXT,
    "stars" INTEGER NOT NULL DEFAULT 0,
    "forks" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Repository_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "AnalysisReport" (
    "id" TEXT NOT NULL,
    "repositoryId" TEXT NOT NULL,
    "summary" TEXT,
    "architectureSummary" TEXT,
    "techStack" JSONB,
    "importantFiles" JSONB,
    "riskReport" JSONB,
    "suggestedIssues" JSONB,
    "onboardingGuide" TEXT,
    "mermaidDiagram" TEXT,
    "fileTree" TEXT,
    "status" TEXT NOT NULL DEFAULT 'completed',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AnalysisReport_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "AnalyzedFile" (
    "id" TEXT NOT NULL,
    "reportId" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileType" TEXT,
    "importanceScore" INTEGER,
    "summary" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AnalyzedFile_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Repository_owner_name_key" ON "Repository"("owner", "name");

ALTER TABLE "AnalysisReport" DROP CONSTRAINT IF EXISTS "AnalysisReport_repositoryId_fkey";
ALTER TABLE "AnalysisReport" ADD CONSTRAINT "AnalysisReport_repositoryId_fkey"
    FOREIGN KEY ("repositoryId") REFERENCES "Repository"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "AnalyzedFile" DROP CONSTRAINT IF EXISTS "AnalyzedFile_reportId_fkey";
ALTER TABLE "AnalyzedFile" ADD CONSTRAINT "AnalyzedFile_reportId_fkey"
    FOREIGN KEY ("reportId") REFERENCES "AnalysisReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
