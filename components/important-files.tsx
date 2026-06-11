import { FileCode2 } from "lucide-react";

interface ImportantFile {
  path: string;
  reason: string;
}

export function ImportantFiles({ files }: { files: ImportantFile[] }) {
  return (
    <ol className="space-y-3">
      {files.map((file, index) => (
        <li
          key={file.path}
          className="flex gap-4 rounded-xl border border-slate-700/80 bg-slate-900/50 p-4"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/20 text-sm font-semibold text-violet-300">
            {index + 1}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-sm text-white">
              <FileCode2 className="h-4 w-4 shrink-0 text-violet-400" />
              {file.path}
            </div>
            <p className="mt-1 text-sm text-slate-400">{file.reason}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
