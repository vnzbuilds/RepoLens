# RepoLens — AI Repository Intelligence Agent

## Project Specification

## 1. Project Summary

**RepoLens** is an AI-powered repository intelligence agent that analyzes a GitHub repository and generates a structured technical report.

It helps a developer understand a codebase quickly by producing:

```text
Repository summary
Architecture overview
Tech stack detection
Important files
Codebase map
Potential risks
Missing documentation
Suggested improvements
AI-generated GitHub issues
Onboarding guide
```

In a portfolio, this project proves the ability to build **AI systems for developer tooling**, not just normal web applications.

---

## 2. One-Line Portfolio Description

```text
RepoLens is an AI repository intelligence agent that converts any GitHub repository into an architecture map, risk report, and developer onboarding guide.
```

Alternative shorter version:

```text
An AI agent that reads GitHub repositories and turns them into structured engineering intelligence.
```

---

## 3. Problem Statement

Developers waste a lot of time trying to understand unfamiliar repositories.

Before contributing, debugging, or refactoring, they need to answer:

```text
What does this repo do?
How is it structured?
What files matter most?
What tech stack is used?
Where does the app start?
What parts are risky?
What documentation is missing?
What should be improved first?
```

Most repositories have incomplete READMEs, unclear architecture, and no proper onboarding guide.

RepoLens solves this by acting like an **AI codebase analyst**.

---

## 4. Core Concept

The user enters a GitHub repository URL.

Example:

```text
https://github.com/user/project-name
```

RepoLens then:

```text
1. Fetches repository metadata
2. Reads the file tree
3. Detects the tech stack
4. Identifies important files
5. Summarizes the project
6. Maps the architecture
7. Finds risks and missing docs
8. Generates recommended tasks
9. Produces a clean technical report
```

The final output feels like:

```text
“Here is everything you need to understand this codebase.”
```

---

## 5. Main User Flow

```mermaid
flowchart TD
    A[User enters GitHub repo URL] --> B[RepoLens validates repository]
    B --> C[Fetch repo metadata]
    C --> D[Scan file tree]
    D --> E[Filter important files]
    E --> F[Analyze codebase in chunks]
    F --> G[Agent generates repository intelligence]
    G --> H[Generate architecture map]
    G --> I[Generate risk report]
    G --> J[Generate suggested issues]
    G --> K[Generate onboarding guide]
    H --> L[Final RepoLens Report]
    I --> L
    J --> L
    K --> L
```

---

## 6. Main Features

### Feature 1: Repository Ingestion

The system accepts a GitHub repository URL.

It should support:

```text
public repositories
private repositories through GitHub OAuth later
manual upload of ZIP file later
```

For MVP, start with **public GitHub repositories only**.

#### Input

```json
{
  "repoUrl": "https://github.com/owner/repository"
}
```

#### Output

```json
{
  "owner": "owner",
  "repo": "repository",
  "defaultBranch": "main",
  "visibility": "public",
  "language": "TypeScript",
  "stars": 120,
  "lastUpdated": "2026-06-01"
}
```

---

### Feature 2: File Tree Scanner

RepoLens scans the repository structure.

It should ignore unnecessary files like:

```text
node_modules
.git
dist
build
.next
venv
__pycache__
package-lock.json
yarn.lock
pnpm-lock.yaml
large binary files
images
videos
```

It should prioritize important files like:

```text
README.md
package.json
requirements.txt
Dockerfile
docker-compose.yml
.env.example
src/
app/
pages/
components/
lib/
api/
routes/
models/
schema.prisma
```

#### Example Output

```text
Repository Structure

/app
  /api
  /components
  /dashboard
/lib
  auth.ts
  github.ts
  analyzer.ts
/prisma
  schema.prisma
README.md
package.json
Dockerfile
```

---

### Feature 3: Tech Stack Detection

RepoLens should detect the project’s technologies.

It can detect based on files:

```text
package.json → Node.js / Next.js / React
requirements.txt → Python
manage.py → Django
pyproject.toml → Python project
Dockerfile → Docker
schema.prisma → Prisma
tailwind.config.ts → Tailwind CSS
vite.config.ts → Vite
next.config.js → Next.js
```

#### Example Output

```json
{
  "frontend": ["Next.js", "React", "Tailwind CSS"],
  "backend": ["Next.js API Routes"],
  "database": ["PostgreSQL", "Prisma"],
  "deployment": ["Docker", "Vercel"],
  "language": ["TypeScript"]
}
```

---

### Feature 4: Important File Ranking

The agent should rank the most important files in the repository.

Example:

```text
1. package.json
   Reason: Defines project dependencies, scripts, and framework.

2. app/page.tsx
   Reason: Main application entry page.

3. app/api/analyze/route.ts
   Reason: Main API endpoint for repository analysis.

4. lib/github.ts
   Reason: Handles GitHub repository fetching.

5. lib/agent.ts
   Reason: Coordinates AI analysis pipeline.
```

This is portfolio-friendly because it shows that the system does not just summarize everything randomly. It understands file importance.

---

### Feature 5: Architecture Summary

The agent generates a simple explanation of how the repo works.

Example:

```text
This is a Next.js application that allows users to submit a GitHub repository URL. The frontend sends the repository URL to an API route, which fetches repository metadata and file contents through the GitHub API. The backend filters important files, chunks the content, and passes the data into an AI analysis pipeline. The final report is stored in the database and rendered in the dashboard.
```

---

### Feature 6: Architecture Diagram Generation

RepoLens should generate a Mermaid diagram.

Example:

```mermaid
flowchart TD
    A[User Interface] --> B[Analyze Repo API]
    B --> C[GitHub Fetcher]
    C --> D[File Tree Parser]
    D --> E[File Importance Ranker]
    E --> F[AI Analysis Agent]
    F --> G[Report Generator]
    G --> H[Dashboard]
```

This is important because the portfolio can show a beautiful architecture map.

---

### Feature 7: Risk and Code Smell Detection

The agent should identify basic technical risks.

Examples:

```text
Missing environment variable documentation
No clear error handling
No test directory found
Large files with multiple responsibilities
Hardcoded API URLs
No Docker setup
Missing README setup instructions
Unclear folder structure
No authentication protection
No rate-limit handling
```

Output:

```text
Risk Report

Medium Risk:
The repository does not include a .env.example file, making local setup harder for new contributors.

Medium Risk:
No test directory was detected. This may make future refactoring risky.

Low Risk:
The README explains the project but does not include deployment instructions.
```

Important: RepoLens should avoid pretending to know things it did not inspect. It should say:

```text
Based on the scanned files...
```

This makes the project look professionally designed.

---

### Feature 8: Suggested GitHub Issues

RepoLens generates actionable issues.

Example:

```text
Issue 1: Add .env.example for local development
Labels: documentation, developer-experience

Issue 2: Add repository setup instructions to README
Labels: documentation

Issue 3: Add basic test coverage for API routes
Labels: testing, quality

Issue 4: Refactor large analyzer file into smaller modules
Labels: refactor, maintainability
```

For MVP, only generate issue drafts.

Later version can create GitHub issues automatically through GitHub OAuth.

---

### Feature 9: Developer Onboarding Guide

This is one of the most valuable outputs.

Example:

```text
Developer Onboarding Guide

1. Start with README.md to understand the project goal.
2. Open package.json to review scripts and dependencies.
3. Review app/api/analyze/route.ts to understand the main backend flow.
4. Review lib/github.ts to understand GitHub API integration.
5. Review lib/agent.ts to understand the AI analysis pipeline.
6. Run npm install, then npm run dev.
```

This is useful for:

```text
new developers
open-source contributors
hackathon teams
Next Decade builders
interns joining a project
```

---

## 7. Agentic Workflow

RepoLens should not be one giant prompt. It should work like a small multi-step agent system.

### Recommended Agent Roles

```text
1. Repository Fetcher
2. File Filter Agent
3. Stack Detection Agent
4. Codebase Summarizer Agent
5. Architecture Agent
6. Risk Review Agent
7. Issue Generator Agent
8. Final Report Composer
```

You can implement these as separate functions first. They do not need to be separate AI agents immediately.

---

## 8. Agent Pipeline

```mermaid
flowchart TD
    A[Repository URL] --> B[Repository Fetcher]
    B --> C[File Tree Scanner]
    C --> D[File Filter Agent]
    D --> E[Stack Detection Agent]
    E --> F[Important File Ranker]
    F --> G[Code Chunker]
    G --> H[Codebase Summarizer]
    H --> I[Architecture Agent]
    I --> J[Risk Review Agent]
    J --> K[Issue Generator]
    K --> L[Report Composer]
```

---

## 9. How the Agent Works

### Step 1: Repository Fetcher

Responsibility:

```text
Fetch metadata, file tree, and selected file contents from GitHub.
```

Should collect:

```text
repo name
owner
description
default branch
languages
stars
fork count
last updated
file tree
README
package files
source files
config files
```

---

### Step 2: File Filter Agent

Responsibility:

```text
Decide which files are worth analyzing.
```

Rules:

```text
Always include README files.
Always include dependency files.
Always include config files.
Always include source entry points.
Ignore lock files unless needed.
Ignore generated files.
Ignore binary assets.
Limit very large files.
```

Example output:

```json
{
  "includedFiles": [
    "README.md",
    "package.json",
    "app/page.tsx",
    "app/api/analyze/route.ts",
    "lib/github.ts",
    "lib/agent.ts"
  ],
  "excludedFiles": [
    "package-lock.json",
    "public/logo.png",
    ".next/cache"
  ]
}
```

---

### Step 3: Stack Detection Agent

Responsibility:

```text
Identify framework, language, database, deployment, tooling, and package manager.
```

Example output:

```json
{
  "language": "TypeScript",
  "framework": "Next.js",
  "styling": "Tailwind CSS",
  "database": "PostgreSQL",
  "orm": "Prisma",
  "deployment": "Vercel",
  "packageManager": "pnpm"
}
```

---

### Step 4: Important File Ranker

Responsibility:

```text
Rank files based on architectural importance.
```

Signals:

```text
entry point
API route
database schema
auth logic
config file
dependency file
large number of imports
central utility file
README documentation
```

Example output:

```text
Critical Files

1. app/api/analyze/route.ts
2. lib/github.ts
3. lib/repo-analyzer.ts
4. prisma/schema.prisma
5. package.json
```

---

### Step 5: Codebase Summarizer Agent

Responsibility:

```text
Summarize what each important file does.
```

Example output:

```text
lib/github.ts:
Handles communication with the GitHub API. It validates repository URLs, fetches metadata, retrieves file trees, and downloads selected file contents.

lib/agent.ts:
Coordinates the AI analysis flow. It sends filtered repository context to the model and normalizes the response into report sections.
```

---

### Step 6: Architecture Agent

Responsibility:

```text
Explain how the system works as a whole.
```

Output:

```text
The app follows a simple analysis pipeline. The frontend collects the repository URL and sends it to an API route. The backend fetches repository metadata and file contents from GitHub, filters important files, and passes structured context into an AI analysis pipeline. The generated report is stored and displayed in the dashboard.
```

Also generate Mermaid:

```mermaid
flowchart LR
    UI[User Interface] --> API[Analyze API]
    API --> GH[GitHub API]
    GH --> FILTER[File Filter]
    FILTER --> AI[AI Agent Pipeline]
    AI --> DB[(Database)]
    DB --> DASH[Report Dashboard]
```

---

### Step 7: Risk Review Agent

Responsibility:

```text
Identify potential problems in the repository.
```

Categories:

```text
documentation risks
security risks
maintainability risks
testing risks
deployment risks
developer experience risks
```

Example:

```json
[
  {
    "level": "medium",
    "category": "Developer Experience",
    "finding": "No .env.example file was found.",
    "recommendation": "Add a .env.example file to document required environment variables."
  },
  {
    "level": "low",
    "category": "Testing",
    "finding": "No test directory was detected.",
    "recommendation": "Add basic tests for important API routes."
  }
]
```

---

### Step 8: Issue Generator Agent

Responsibility:

```text
Convert risks and improvements into GitHub issue drafts.
```

Example output:

```json
[
  {
    "title": "Add .env.example for local development",
    "body": "The repository currently does not include an .env.example file. Adding one would help contributors understand required environment variables.",
    "labels": ["documentation", "developer-experience"]
  }
]
```

---

### Step 9: Final Report Composer

Responsibility:

```text
Combine all agent outputs into one clean technical report.
```

Final report sections:

```text
Repository Overview
Detected Tech Stack
Architecture Summary
Important Files
File-by-File Summary
Risk Report
Suggested Issues
Developer Onboarding Guide
Mermaid Architecture Diagram
```

---

## 10. MVP Scope

For the first version, build only the useful core.

### MVP Features

```text
1. Public GitHub repository URL input
2. Repository metadata fetch
3. File tree scanning
4. Important file selection
5. Tech stack detection
6. AI-generated repository summary
7. Architecture explanation
8. Risk report
9. Suggested issue drafts
10. Report dashboard
```

Do **not** build GitHub OAuth yet.

Do **not** build automatic issue creation yet.

Do **not** build private repo support yet.

Do **not** build embeddings yet unless needed.

---

## 11. Version 2 Features

After MVP:

```text
GitHub OAuth login
Private repository analysis
Create GitHub issues automatically
Save reports to user dashboard
Compare two repositories
Compare two commits
Analyze pull requests
Generate README improvements
Generate architecture diagrams
Generate onboarding docs
Export report as Markdown or PDF
```

---

## 12. Version 3 Features

More advanced:

```text
Vector search over repository
Chat with the codebase
Ask: “Where is authentication handled?”
Ask: “How does payment work?”
Ask: “What should I refactor first?”
Ask: “How do I run this locally?”
Pull request review agent
Security review agent
Test generation agent
Technical debt tracker
```

---

## 13. Recommended Tech Stack

### Frontend

```text
Next.js
TypeScript
Tailwind CSS
shadcn/ui
Framer Motion
React Flow or Mermaid renderer
```

### Backend

```text
Next.js API routes
Node.js
GitHub REST API
OpenAI or Claude API
PostgreSQL
Prisma
```

### Optional Later

```text
pgvector
LangChain
LlamaIndex
Redis queue
BullMQ
Docker
```

### Deployment

```text
Vercel for frontend/backend
Supabase or Neon for PostgreSQL
GitHub OAuth App later
```

---

## 14. System Architecture

```mermaid
flowchart TD
    A[Next.js Frontend] --> B[Analyze Repo API Route]
    B --> C[GitHub API Client]
    C --> D[Repository Metadata]
    C --> E[Repository File Tree]
    C --> F[Selected File Contents]

    D --> G[Repository Analyzer]
    E --> G
    F --> G

    G --> H[Agent Pipeline]
    H --> I[Stack Detector]
    H --> J[Architecture Summarizer]
    H --> K[Risk Reviewer]
    H --> L[Issue Generator]

    I --> M[Report Composer]
    J --> M
    K --> M
    L --> M

    M --> N[(PostgreSQL Database)]
    N --> O[Report Dashboard]
```

---

## 15. Database Schema

### `repositories`

Stores basic repository metadata.

```sql
CREATE TABLE repositories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner TEXT NOT NULL,
    name TEXT NOT NULL,
    repo_url TEXT NOT NULL,
    default_branch TEXT,
    description TEXT,
    primary_language TEXT,
    stars INTEGER DEFAULT 0,
    forks INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

---

### `analysis_reports`

Stores generated reports.

```sql
CREATE TABLE analysis_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    repository_id UUID REFERENCES repositories(id),
    summary TEXT,
    architecture_summary TEXT,
    tech_stack JSONB,
    important_files JSONB,
    risk_report JSONB,
    suggested_issues JSONB,
    onboarding_guide TEXT,
    mermaid_diagram TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

### `analyzed_files`

Stores selected files that were analyzed.

```sql
CREATE TABLE analyzed_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id UUID REFERENCES analysis_reports(id),
    file_path TEXT NOT NULL,
    file_type TEXT,
    importance_score INTEGER,
    summary TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 16. Main API Endpoints

### Analyze Repository

```http
POST /api/analyze
```

Request:

```json
{
  "repoUrl": "https://github.com/owner/repo"
}
```

Response:

```json
{
  "reportId": "uuid",
  "status": "completed"
}
```

---

### Get Report

```http
GET /api/reports/:id
```

Response:

```json
{
  "repository": {
    "owner": "owner",
    "name": "repo"
  },
  "summary": "...",
  "techStack": {},
  "architectureSummary": "...",
  "importantFiles": [],
  "riskReport": [],
  "suggestedIssues": [],
  "onboardingGuide": "...",
  "mermaidDiagram": "flowchart TD..."
}
```

---

## 17. Agent Output Format

The AI should return structured JSON, not plain text only.

Example:

```json
{
  "summary": "This repository is a Next.js application for analyzing GitHub repositories.",
  "techStack": {
    "language": ["TypeScript"],
    "framework": ["Next.js"],
    "database": ["PostgreSQL"],
    "styling": ["Tailwind CSS"]
  },
  "architectureSummary": "The app uses a frontend form, backend API route, GitHub fetcher, and AI analysis pipeline.",
  "importantFiles": [
    {
      "path": "app/api/analyze/route.ts",
      "reason": "Main backend endpoint for repository analysis."
    }
  ],
  "risks": [
    {
      "level": "medium",
      "category": "Documentation",
      "finding": "No .env.example file was found.",
      "recommendation": "Add environment variable documentation."
    }
  ],
  "suggestedIssues": [
    {
      "title": "Add .env.example file",
      "labels": ["documentation"],
      "body": "Document required environment variables for local setup."
    }
  ],
  "onboardingGuide": "Start with README.md, then review package.json and the main API route.",
  "mermaidDiagram": "flowchart TD\nA[Frontend] --> B[API Route]"
}
```

---

## 18. UI Pages

### Page 1: Landing Page

Purpose:

```text
Explain what RepoLens does.
```

Main sections:

```text
Hero
Repo URL input
Sample report preview
Feature cards
CTA
```

Hero copy:

```text
Understand any GitHub repository in minutes.

RepoLens scans a codebase and generates an architecture map, risk report, suggested issues, and onboarding guide.
```

---

### Page 2: Analyze Page

User enters repo URL.

UI elements:

```text
Repository URL input
Analyze button
Loading agent steps
```

Loading animation:

```text
Fetching repository...
Scanning file tree...
Detecting stack...
Ranking important files...
Generating architecture map...
Reviewing risks...
Composing report...
```

This is great for a portfolio because it visibly shows the agentic process.

---

### Page 3: Report Dashboard

Sections:

```text
Repository Overview
Tech Stack
Architecture Summary
Mermaid Diagram
Important Files
Risk Report
Suggested Issues
Developer Onboarding Guide
Export Button
```

---

## 19. Portfolio Case Study Angle

When showing this in a portfolio, do not present it as “I made an AI GitHub summarizer.”

Present it as:

```text
I built an agentic codebase intelligence pipeline that transforms raw repository data into structured engineering insight.
```

Case study title:

```text
RepoLens
AI Repository Intelligence Agent
```

Case study subtitle:

```text
A developer tooling system that scans GitHub repositories and generates architecture maps, risk reports, and onboarding guides.
```

---

## 20. What Makes It Agentic?

It is agentic because the system does not just answer one prompt.

It follows a multi-step reasoning workflow:

```text
observe repository
select relevant files
analyze structure
infer stack
rank importance
identify risks
generate actions
compose final report
```

Portfolio language:

```text
RepoLens uses an agentic analysis pipeline where each stage transforms raw codebase data into higher-level engineering intelligence.
```

This sounds much stronger than:

```text
It uses ChatGPT to summarize code.
```

---

## 21. Suggested Build Roadmap

### Week 1: Core MVP

```text
Set up Next.js app
Build repo URL input
Fetch GitHub repo metadata
Fetch file tree
Display basic repo summary
```

### Week 2: Analysis Pipeline

```text
Add file filtering
Add tech stack detection
Add important file ranking
Fetch selected file contents
Generate AI summary
```

### Week 3: Report Generation

```text
Generate architecture summary
Generate risk report
Generate suggested issues
Generate onboarding guide
Render report dashboard
```

### Week 4: Polish for Portfolio

```text
Add loading agent timeline
Add Mermaid diagram renderer
Add export to Markdown
Add demo repositories
Add portfolio case study page
Record demo video
```

---

## 22. Minimum Demo Version

For the portfolio, the minimum impressive demo should show:

```text
Input: GitHub repo URL

Output:
- repository overview
- detected stack
- important files
- architecture summary
- Mermaid diagram
- risk report
- suggested issues
```

That alone is enough to make it portfolio-worthy.

---

## 23. Final Portfolio Project List

With RepoLens added:

```text
Core Identity: AI Systems Builder
 ├── SafePrint
 ├── RepoLens: AI Repository Intelligence Agent
 ├── Transcript Refiner
 ├── Vibe-a-telier: Spec-driven Agentic Game Builder
 ├── Agentic Charades Guesser
 └── Network Topology Work
```

This is a strong set because each project proves a different part of the identity:

```text
SafePrint = secure infrastructure
RepoLens = AI developer tooling
Transcript Refiner = NLP pipeline
Vibe-a-telier = spec-driven agentic generation
Agentic Charades = agent interaction experiment
Network Topology = infrastructure foundation
```

RepoLens is worth adding because it sits exactly between:

```text
AI engineering
GitHub tooling
agentic systems
developer productivity
portfolio-worthy UX
Next Decade builder infrastructure
```

---

## 24. Implementation Notes for Cursor / AI Coding Agent

Use this project as a clean, portfolio-grade build. Avoid overbuilding the first version.

### First Implementation Goal

Build a working MVP that accepts a public GitHub repository URL and produces a structured report.

### Non-Negotiables

```text
The system must not analyze every file blindly.
The system must filter files first.
The AI output must be structured JSON.
The report page must be clean and demo-ready.
The app must be explainable as an agentic pipeline.
```

### Recommended Folder Structure

```text
/app
  /api
    /analyze
      route.ts
    /reports/[id]
      route.ts
  /reports/[id]
    page.tsx
  page.tsx
/components
  repo-input.tsx
  agent-progress.tsx
  report-dashboard.tsx
  tech-stack-card.tsx
  risk-report.tsx
  important-files.tsx
  suggested-issues.tsx
/lib
  github.ts
  file-filter.ts
  stack-detector.ts
  importance-ranker.ts
  agent.ts
  report-composer.ts
  validators.ts
/prisma
  schema.prisma
```

### Suggested Development Order

```text
1. Build the UI input.
2. Validate GitHub repo URLs.
3. Fetch repository metadata.
4. Fetch repository file tree.
5. Filter important files.
6. Fetch selected file contents.
7. Detect tech stack with deterministic rules.
8. Send structured context to AI.
9. Generate JSON report.
10. Render report dashboard.
11. Add Mermaid diagram rendering.
12. Add export-to-Markdown.
```

---

## 25. Suggested README Summary

```markdown
# RepoLens

RepoLens is an AI repository intelligence agent that analyzes a GitHub repository and generates a technical report containing an architecture overview, tech stack detection, important files, risk findings, suggested issues, and a developer onboarding guide.

## Why RepoLens Exists

Understanding unfamiliar repositories takes time. RepoLens helps developers quickly understand how a codebase works, what files matter, what risks exist, and what should be improved first.

## Core Features

- Public GitHub repository analysis
- Repository metadata scanning
- File tree parsing
- Important file ranking
- Tech stack detection
- Architecture summary generation
- Mermaid architecture diagram generation
- Risk and code smell detection
- Suggested GitHub issue drafts
- Developer onboarding guide

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- GitHub REST API
- PostgreSQL
- Prisma
- OpenAI or Claude API

## Agentic Pipeline

RepoLens uses a multi-step analysis pipeline:

1. Repository Fetcher
2. File Filter Agent
3. Stack Detection Agent
4. Important File Ranker
5. Codebase Summarizer
6. Architecture Agent
7. Risk Review Agent
8. Issue Generator
9. Final Report Composer
```
