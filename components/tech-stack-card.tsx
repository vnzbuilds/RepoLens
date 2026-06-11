import { Box, Cloud, Code2, Database, Wrench } from "lucide-react";

interface TechStackData {
  language?: string[];
  frontend?: string[];
  backend?: string[];
  database?: string[];
  deployment?: string[];
  tooling?: string[];
  packageManager?: string | null;
}

const SECTIONS = [
  { key: "language", label: "Languages", icon: Code2 },
  { key: "frontend", label: "Frontend", icon: Box },
  { key: "backend", label: "Backend", icon: Code2 },
  { key: "database", label: "Database", icon: Database },
  { key: "deployment", label: "Deployment", icon: Cloud },
  { key: "tooling", label: "Tooling", icon: Wrench },
] as const;

export function TechStackCard({ techStack }: { techStack: TechStackData }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SECTIONS.map(({ key, label, icon: Icon }) => {
        const items = techStack[key] ?? [];
        if (!items.length) return null;

        return (
          <div
            key={key}
            className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-4"
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-300">
              <Icon className="h-4 w-4" />
              {label}
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        );
      })}
      {techStack.packageManager && (
        <div className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-4">
          <div className="mb-2 text-sm font-medium text-violet-300">Package Manager</div>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">
            {techStack.packageManager}
          </span>
        </div>
      )}
    </div>
  );
}
