import { GitPullRequest } from "lucide-react";

interface Issue {
  title: string;
  body: string;
  labels: string[];
}

export function SuggestedIssues({ issues }: { issues: Issue[] }) {
  if (!issues?.length) {
    return <p className="text-slate-400">No suggested issues at this time.</p>;
  }

  return (
    <div className="space-y-4">
      {issues.map((issue, index) => (
        <div
          key={index}
          className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-4"
        >
          <div className="flex items-start gap-3">
            <GitPullRequest className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
            <div className="min-w-0">
              <h4 className="font-medium text-white">{issue.title}</h4>
              <p className="mt-2 text-sm text-slate-400">{issue.body}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {issue.labels.map((label) => (
                  <span
                    key={label}
                    className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs text-violet-300"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
