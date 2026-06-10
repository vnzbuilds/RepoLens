import { AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";

interface Risk {
  level: string;
  category: string;
  finding: string;
  recommendation: string;
}

const LEVEL_STYLES = {
  high: {
    icon: ShieldAlert,
    badge: "bg-red-500/20 text-red-300 border-red-500/30",
  },
  medium: {
    icon: AlertTriangle,
    badge: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
  low: {
    icon: ShieldCheck,
    badge: "bg-slate-500/20 text-slate-300 border-slate-600/30",
  },
};

export function RiskReport({ risks }: { risks: Risk[] }) {
  if (!risks?.length) {
    return <p className="text-slate-400">No significant risks identified based on scanned files.</p>;
  }

  return (
    <div className="space-y-4">
      {risks.map((risk, index) => {
        const style = LEVEL_STYLES[risk.level as keyof typeof LEVEL_STYLES] ?? LEVEL_STYLES.low;
        const Icon = style.icon;

        return (
          <div
            key={index}
            className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-4"
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Icon className="h-4 w-4 text-slate-300" />
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase ${style.badge}`}>
                {risk.level}
              </span>
              <span className="text-sm text-violet-300">{risk.category}</span>
            </div>
            <p className="text-sm text-slate-200">{risk.finding}</p>
            <p className="mt-2 text-sm text-slate-400">
              <span className="font-medium text-slate-300">Recommendation:</span> {risk.recommendation}
            </p>
          </div>
        );
      })}
    </div>
  );
}
