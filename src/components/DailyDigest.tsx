"use client";

import { Environment, ENVIRONMENT_CONFIGS } from "@/types";
import { Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";

interface DailyDigestProps {
  environment: Environment;
  talkingPoints: string[];
  summary: string;
}

export default function DailyDigest({
  environment,
  talkingPoints,
  summary,
}: DailyDigestProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const config = ENVIRONMENT_CONFIGS.find((c) => c.id === environment);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div
      className="rounded-xl border-2 p-5"
      style={{ borderColor: config?.color + "40" }}
    >
      <div className="mb-4 flex items-center gap-2">
        <Sparkles size={18} style={{ color: config?.color }} />
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          Your Daily Brief
        </h2>
      </div>

      <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        {summary}
      </p>

      <div className="space-y-3">
        {talkingPoints.map((point, i) => (
          <div
            key={i}
            className="group flex items-start gap-3 rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/50"
          >
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: config?.color }}
            >
              {i + 1}
            </span>
            <p className="flex-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {point}
            </p>
            <button
              onClick={() => handleCopy(point, i)}
              className="shrink-0 rounded-md p-1.5 text-zinc-400 opacity-0 transition-all hover:bg-zinc-200 hover:text-zinc-600 group-hover:opacity-100 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
              title="Copy talking point"
            >
              {copiedIndex === i ? (
                <Check size={14} className="text-green-500" />
              ) : (
                <Copy size={14} />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
