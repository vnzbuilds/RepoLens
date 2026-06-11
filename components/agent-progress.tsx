"use client";

import { CheckCircle2, Circle, Loader2 } from "lucide-react";

const STEPS = [
  { id: "fetching", label: "Fetching repository..." },
  { id: "scanning", label: "Scanning file tree..." },
  { id: "filtering", label: "Filtering important files..." },
  { id: "detecting", label: "Detecting tech stack..." },
  { id: "ranking", label: "Ranking important files..." },
  { id: "analyzing", label: "Analyzing codebase..." },
  { id: "architecture", label: "Generating architecture map..." },
  { id: "risks", label: "Reviewing risks..." },
  { id: "issues", label: "Drafting suggested issues..." },
  { id: "composing", label: "Composing report..." },
];

export function AgentProgress({ activeStep = 0 }: { activeStep?: number }) {
  return (
    <div className="space-y-3">
      {STEPS.map((step, index) => {
        const isComplete = index < activeStep;
        const isActive = index === activeStep;

        return (
          <div
            key={step.id}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 transition ${
              isActive ? "bg-violet-500/10 text-violet-200" : "text-slate-400"
            }`}
          >
            {isComplete ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            ) : isActive ? (
              <Loader2 className="h-5 w-5 animate-spin text-violet-400" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
            <span className={isComplete ? "text-slate-300" : ""}>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}
