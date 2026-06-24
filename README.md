# RepoLens

**AI repository intelligence agent** — paste a public GitHub URL and get a structured technical report in minutes.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://repo-lens-vd96.vercel.app)
[![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black)](https://vercel.com/vincentperezzz/repo-lens-vd96)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](#license)

**[Try it live →](https://repo-lens-vd96.vercel.app)** · [GitHub](https://github.com/vincentperezzz/repolens) · [Vercel Dashboard](https://vercel.com/vincentperezzz/repo-lens-vd96)

---

## What is RepoLens?

RepoLens is an AI-powered codebase analyst for developers. Understanding an unfamiliar repository usually means digging through folders, guessing architecture, and hunting for risks. RepoLens automates that work by scanning a GitHub repo and producing a single, readable engineering report.

> *"Here is everything you need to understand this codebase."*

### What you get

| Section | Description |
|---------|-------------|
| **Repository summary** | What the project does, language, stars, and metadata |
| **Architecture overview** | High-level structure with a Mermaid diagram |
| **Tech stack detection** | Frameworks, languages, databases, and tooling (rule-based + AI) |
| **Important files** | Ranked list of entry points, configs, and core modules |
| **Risk report** | Documentation gaps, missing tests, and maintainability concerns |
| **Suggested issues** | Actionable GitHub issue drafts to improve the repo |
| **Onboarding guide** | Step-by-step guide for new contributors |
| **Markdown export** | Download or share the full report |

---

## How it works

```mermaid
flowchart LR
    A[GitHub URL] --> B[Fetch metadata & file tree]
    B --> C[Filter & rank files]
    C --> D[Detect tech stack]
    D --> E[AI analysis]
    E --> F[Structured report]
    F --> G[(PostgreSQL)]
    G --> H[Report dashboard]
```

1. **Ingest** — Validates the URL and fetches repo metadata via the GitHub REST API.
2. **Scan** — Walks the file tree and filters out noise (`node_modules`, build artifacts, binaries, etc.).
3. **Rank** — Scores files by importance (entry points, configs, core logic).
4. **Detect** — Identifies frameworks, languages, and tooling from paths and file contents.
5. **Analyze** — Sends curated context to Google Gemini and generates structured JSON output.
6. **Store** — Persists the report in PostgreSQL so it can be viewed and shared by ID.

Analysis typically takes **30–60 seconds** depending on repository size.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | PostgreSQL via [Prisma](https://www.prisma.io) |
| AI | [Google AI Studio](https://aistudio.google.com) — `gemini-2.5-flash` |
| GitHub | REST API (optional token for higher rate limits) |
| Hosting | [Vercel](https://vercel.com) + [Supabase](https://supabase.com) |

---

## Project structure

```text
app/
  api/analyze/          POST — run analysis pipeline
  api/reports/[id]/     GET  — fetch stored report
  analyze/              Analysis UI with live progress
  reports/[id]/         Report dashboard
components/             UI: repo input, diagrams, risk cards, etc.
lib/
  repo-analyzer.ts      Orchestrates the full pipeline
  github.ts             GitHub API client
  file-filter.ts        Noise filtering for file trees
  importance-ranker.ts  File importance scoring
  stack-detector.ts     Rule-based tech stack detection
  agent.ts              Gemini prompt + structured output
  report-composer.ts    Assembles final report sections
prisma/                 Database schema & migrations
supabase/schema.sql     One-time SQL setup for Supabase
```

---

## API

### `POST /api/analyze`

Start a new analysis.

```json
{ "repoUrl": "https://github.com/owner/repo" }
```

**Response:**

```json
{ "reportId": "clx...", "status": "completed" }
```

### `GET /api/reports/:id`

Returns the full structured report (summary, architecture, tech stack, risks, issues, onboarding guide, Mermaid diagram).

---

## Deploy to Vercel + Supabase (recommended)

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Save your database password somewhere safe

### 2. Create database tables (one time)

In Supabase → **SQL Editor** → New query → paste the contents of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.

You only need to do this once per Supabase project.

### 3. Get your connection string

Supabase → **Settings → Database → Connect** → **ORMs → Prisma**

Use the **Transaction** pooler string (port **6543**) for `DATABASE_URL`.  
Append `?pgbouncer=true` if it is not already there.

Example for project `ejybwckzoblmemcsmqzl`:

```text
postgresql://postgres.ejybwckzoblmemcsmqzl:[PASSWORD]@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

**Password tips (fixes `P1000: Authentication failed`):**

- Replace `[PASSWORD]` with your actual database password
- If the password has special characters (`@`, `#`, `%`, etc.), [URL-encode](https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding) them
- Username must be `postgres.[project-ref]` for pooler URLs (not just `postgres`)
- If unsure, reset the password in Supabase → Settings → Database → **Reset database password**

### 4. Import the repo on Vercel

1. [vercel.com/new](https://vercel.com/new) → import [`vincentperezzz/repolens`](https://github.com/vincentperezzz/repolens)
2. Framework: **Next.js** (auto-detected)
3. Leave Build settings on defaults

### 5. Add environment variables

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Supabase pooler URL (port **6543**, `?pgbouncer=true`) |
| `GOOGLE_API_KEY` | From [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | `gemini-2.5-flash` |
| `GITHUB_TOKEN` | *(optional)* — increases GitHub API rate limits |

**Do not set `GEMINI_MODEL` or `GEMINI_FALLBACK_MODEL` to `gemini-2.0-flash`** — it has **0 free-tier quota** and fails with `RESOURCE_EXHAUSTED`. Avoid `gemma-4-31b-it` as well (currently returns Google `INTERNAL` errors).

#### Google AI free-tier limits

| Model | Free tier | Good for RepoLens? |
|-------|-----------|-------------------|
| `gemini-2.5-flash` | 5 RPM, 20 RPD | **Yes — default** |
| `gemini-2.5-flash-lite` | Higher limits | Good fallback |
| `gemma-4-31b-it` | Unstable | **Do not use** (INTERNAL errors) |
| `gemini-2.0-flash` | **0 quota** | **Do not use** |

Check usage: [ai.dev/rate-limit](https://ai.dev/rate-limit). If you hit limits, wait ~1 minute or enable billing in Google AI Studio.

`DIRECT_URL` is only needed if you run `npm run db:deploy` locally — **not required for Vercel build**.

### 6. Deploy

Click **Deploy**. The build does not connect to the database — only runtime does.

### 7. Open your live URL

Vercel gives you a URL like `https://repo-lens-vd96.vercel.app`. Paste a public GitHub repo and analyze.

#### Vercel plan for analysis

The `/api/analyze` endpoint runs AI analysis (~30–60 seconds). It is configured with a **120s timeout** in `vercel.json`.

- **Vercel Pro** (or higher) is required for timeouts over 60s
- On **Hobby**, analysis may time out — upgrade to Pro or use local/VM hosting for long runs

---

## Local development

### Prerequisites

- Node.js 20+
- PostgreSQL connection string ([Neon free tier](https://neon.tech) works great locally too)
- Google AI Studio API key

### Setup

```bash
git clone https://github.com/vincentperezzz/repolens.git
cd repolens
npm install
cp .env.example .env
# Edit .env — set DATABASE_URL and GOOGLE_API_KEY

npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (required) |
| `DIRECT_URL` | Direct Postgres URL for migrations (optional locally) |
| `GOOGLE_API_KEY` | Google AI Studio API key |
| `GEMINI_MODEL` | Model ID (default: `gemini-2.5-flash`) |
| `GEMINI_FALLBACK_MODEL` | Optional fallback model on errors |
| `GITHUB_TOKEN` | Optional — increases GitHub API rate limits |

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Production build |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:migrate` | Create and apply migrations |
| `npm run lint` | Run ESLint |

---

## Roadmap

- [ ] GitHub OAuth for private repositories
- [ ] ZIP upload for offline analysis
- [ ] Streaming progress via Server-Sent Events
- [ ] Report history and user accounts

---

## License

MIT
