# RepoLens

RepoLens is an AI repository intelligence agent that analyzes a GitHub repository and generates a technical report containing an architecture overview, tech stack detection, important files, risk findings, suggested issues, and a developer onboarding guide.

## Why RepoLens Exists

Understanding unfamiliar repositories takes time. RepoLens helps developers quickly understand how a codebase works, what files matter, what risks exist, and what should be improved first.

## Core Features

- Public GitHub repository analysis
- Repository metadata scanning
- File tree parsing and intelligent filtering
- Important file ranking
- Rule-based + AI tech stack detection
- Architecture summary and Mermaid diagram generation
- Risk and code smell detection
- Suggested GitHub issue drafts
- Developer onboarding guide
- Markdown export

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- GitHub REST API
- SQLite + Prisma
- Google AI Studio (Gemma 4 31B)

## Agentic Pipeline

RepoLens uses a multi-step analysis pipeline:

1. Repository Fetcher — metadata and file tree from GitHub
2. File Filter — ignores noise, prioritizes important files
3. Stack Detection — rule-based framework/language detection
4. Important File Ranker — scores files by architectural significance
5. AI Analysis — Gemma 4 31B generates structured JSON report
6. Report Composer — renders dashboard and export

## Getting Started

### Prerequisites

- Node.js 20+
- Google AI Studio API key ([get one here](https://aistudio.google.com/apikey))

### Setup

```bash
npm install
cp .env.example .env
# Edit .env with your GOOGLE_API_KEY

npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and paste a public GitHub repository URL.

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite database path (default: `file:./dev.db`) |
| `GOOGLE_API_KEY` | Google AI Studio API key |
| `GEMINI_MODEL` | Model ID (default: `gemma-4-31b-it`) |
| `GITHUB_TOKEN` | Optional — increases GitHub API rate limits |

## API Endpoints

### `POST /api/analyze`

```json
{ "repoUrl": "https://github.com/owner/repo" }
```

Returns `{ "reportId": "...", "status": "completed" }`.

### `GET /api/reports/:id`

Returns the full structured report.

## License

MIT
