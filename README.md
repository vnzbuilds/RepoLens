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

## Deploy to Vercel + Supabase (recommended)

### 1. Create a Supabase project

1. [supabase.com](https://supabase.com) → **New project**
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

1. [vercel.com/new](https://vercel.com/new) → import `vincentperezzz/RepoLens`
2. Framework: **Next.js** (auto-detected)
3. Leave Build settings on defaults

### 5. Add environment variables

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Supabase pooler URL (port **6543**, `?pgbouncer=true`) |
| `GOOGLE_API_KEY` | From [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | `gemini-2.5-flash` |
| `GITHUB_TOKEN` | *(optional)* |

**Do not set `GEMINI_MODEL` or `GEMINI_FALLBACK_MODEL` to `gemini-2.0-flash`** — it has **0 free-tier quota** and fails with `RESOURCE_EXHAUSTED`. Avoid `gemma-4-31b-it` as well (currently returns Google `INTERNAL` errors).

### Google AI free-tier limits (RepoLens project)

| Model | Free tier | Good for RepoLens? |
|-------|-----------|-------------------|
| `gemini-2.5-flash` | 5 RPM, 20 RPD | **Yes — default** |
| `gemini-2.5-flash-lite` | Higher limits | Good fallback |
| `gemma-4-31b-it` | Unstable | **Do not use** (INTERNAL errors) |
| `gemini-2.0-flash` | **0 quota** | **Do not use** |

Check usage: [ai.dev/rate-limit](https://ai.dev/rate-limit). If you hit limits, wait ~1 minute or enable billing in Google AI Studio.

`DIRECT_URL` is only needed if you run `npm run db:deploy` locally — **not required for Vercel build**.

### 6. Deploy

Click **Deploy**. Build does not connect to the database — only runtime does.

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
| `GEMINI_MODEL` | Model ID (default: `gemini-2.5-flash`) |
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
