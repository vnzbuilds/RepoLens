import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { RepoInput } from "@/components/repo-input";

export default function AnalyzePage() {
  return (
    <main className="min-h-screen bg-[#0b0f1a]">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Analyze Repository</h1>
            <p className="text-slate-400">Enter a public GitHub URL to start the agent pipeline</p>
          </div>
        </div>

        <RepoInput />

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="mb-4 text-lg font-medium text-white">Agent Pipeline Steps</h2>
          <ol className="space-y-2 text-sm text-slate-400">
            <li>1. Fetch repository metadata from GitHub</li>
            <li>2. Scan and filter the file tree</li>
            <li>3. Detect tech stack and rank important files</li>
            <li>4. Analyze codebase with Gemma 4 31B</li>
            <li>5. Generate architecture map, risks, issues, and onboarding guide</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
