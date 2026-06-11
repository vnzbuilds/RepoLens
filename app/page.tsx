import { RepoInput } from "@/components/repo-input";
import {
  AlertTriangle,
  BookOpen,
  GitBranch,
  Layers,
  Map,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const FEATURES = [
  {
    icon: Map,
    title: "Architecture Map",
    description: "Get a clear overview of how the codebase is structured with Mermaid diagrams.",
  },
  {
    icon: Layers,
    title: "Tech Stack Detection",
    description: "Automatically detect frameworks, languages, databases, and deployment tools.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Report",
    description: "Identify documentation gaps, missing tests, and maintainability concerns.",
  },
  {
    icon: GitBranch,
    title: "Suggested Issues",
    description: "Receive actionable GitHub issue drafts to improve the repository.",
  },
  {
    icon: BookOpen,
    title: "Onboarding Guide",
    description: "Step-by-step guide for new developers joining the project.",
  },
  {
    icon: Sparkles,
    title: "Agentic Pipeline",
    description: "Multi-step AI analysis that filters, ranks, and reasons over your codebase.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b0f1a]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <nav className="mb-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-white">RepoLens</span>
          </div>
          <Link
            href="/analyze"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Analyze
          </Link>
        </nav>

        <section className="text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300">
            <Sparkles className="h-4 w-4" />
            AI Repository Intelligence Agent
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Understand any GitHub repository in minutes
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            RepoLens scans a codebase and generates an architecture map, risk report,
            suggested issues, and onboarding guide — powered by Gemma 4.
          </p>

          <div className="mx-auto mt-10 max-w-2xl">
            <RepoInput />
          </div>
        </section>

        <section className="mt-24">
          <h2 className="mb-8 text-center text-2xl font-semibold text-white">
            What RepoLens delivers
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-violet-500/30"
              >
                <feature.icon className="mb-4 h-8 w-8 text-violet-400" />
                <h3 className="mb-2 font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 rounded-2xl border border-slate-800 bg-gradient-to-br from-violet-950/50 to-slate-900/50 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold text-white">Ready to analyze a repository?</h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            Paste any public GitHub URL and let the agentic pipeline do the rest.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <RepoInput />
          </div>
        </section>
      </div>
    </main>
  );
}
