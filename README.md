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
- PostgreSQL + Prisma
- Google AI Studio (Gemma 4 31B)

## Deploy to Vercel (recommended)

RepoLens is designed to run on [Vercel](https://vercel.com). SQLite does not work on Vercel serverless — you need a hosted PostgreSQL database.

### 1. Create a PostgreSQL database

Pick one (both have free tiers):

- **[Neon](https://neon.tech)** — create a project → copy the **pooled** connection string
- **Vercel Postgres** — in your Vercel project: Storage → Create Database → Postgres

Your `DATABASE_URL` should look like:

```text
postgresql://user:password@host.neon.tech/neondb?sslmode=require
```

### 2. Import the repo on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import `vincentperezzz/RepoLens` from GitHub
3. Framework preset: **Next.js** (auto-detected)
4. Build command: leave default — Vercel runs `vercel-build` automatically

### 3. Add environment variables

In Vercel → Project → Settings → Environment Variables:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Supabase **pooler** URL (port **6543**, add `?pgbouncer=true`) |
| `DIRECT_URL` | Supabase **direct** URL (port **5432**) — **required for Vercel build** |
| `GOOGLE_API_KEY` | From [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | `gemma-4-31b-it` |
| `GITHUB_TOKEN` | *(optional)* GitHub personal access token for higher API limits |

### 4. Deploy

Click **Deploy**. The first build runs `prisma db push` to create tables automatically.

### 5. Open your live URL

Vercel gives you a URL like `https://repolens.vercel.app`. Paste a public GitHub repo and analyze.

### Important: Vercel plan for analysis

The `/api/analyze` endpoint runs AI analysis (~30–60 seconds). It is configured with a **120s timeout** in `vercel.json`.

- **Vercel Pro** (or higher) is required for timeouts over 60s
- On **Hobby**, analysis may time out — upgrade to Pro or use local/VM hosting for long runs

## Local development

### Prerequisites

- Node.js 20+
- PostgreSQL connection string ([Neon free tier](https://neon.tech) works great locally too)
- Google AI Studio API key

### Setup

```bash
npm install
cp .env.example .env
# Edit .env — set DATABASE_URL and GOOGLE_API_KEY

npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (required) |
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
