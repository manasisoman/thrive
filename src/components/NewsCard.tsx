"use client";

import { NewsItem } from "@/types";
import {
  MessageCircle,
  Bookmark,
  ExternalLink,
  Twitter,
  Tv,
  Camera,
  Globe,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";

const sourceIcons: Record<string, typeof Globe> = {
  news: Globe,
  twitter: Twitter,
  tiktok: Tv,
  instagram: Camera,
  reddit: MessageCircle,
};

interface NewsCardProps {
  item: NewsItem;
  onSave?: (item: NewsItem) => void;
}

export default function NewsCard({ item, onSave }: NewsCardProps) {
  const [saved, setSaved] = useState(false);
  const [showTalkingPoint, setShowTalkingPoint] = useState(false);
  const SourceIcon = sourceIcons[item.sourceType] || Globe;

  const timeAgo = (() => {
    try {
      return formatDistanceToNow(new Date(item.publishedAt), {
        addSuffix: true,
      });
    } catch {
      return "recently";
    }
  })();

  const handleSave = () => {
    setSaved(!saved);
    if (onSave && !saved) onSave(item);
  };

  return (
    <article className="group relative rounded-xl border border-zinc-200 bg-white p-4 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:hover:border-zinc-600">
      {/* Source badge */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SourceIcon size={14} className="text-zinc-400" />
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {item.source}
          </span>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            {timeAgo}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {item.sentiment === "positive" && (
            <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs text-green-600 dark:bg-green-900/30 dark:text-green-400">
              Positive
            </span>
          )}
          {item.sentiment === "negative" && (
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-600 dark:bg-red-900/30 dark:text-red-400">
              Negative
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="mb-2 text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
        {item.title}
      </h3>

      {/* Summary */}
      <p className="mb-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {item.summary}
      </p>

      {/* Talking Point */}
      <div
        className={`mb-3 overflow-hidden transition-all duration-300 ${
          showTalkingPoint ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-lg border-l-4 border-indigo-400 bg-indigo-50 p-3 dark:border-indigo-500 dark:bg-indigo-900/20">
          <p className="text-xs font-medium uppercase tracking-wide text-indigo-500 dark:text-indigo-400">
            Talking Point
          </p>
          <p className="mt-1 text-sm italic text-indigo-900 dark:text-indigo-200">
            &ldquo;{item.talkingPoint}&rdquo;
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowTalkingPoint(!showTalkingPoint)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            showTalkingPoint
              ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
              : "bg-zinc-100 text-zinc-600 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-indigo-900/20"
          }`}
        >
          <MessageCircle size={12} />
          {showTalkingPoint ? "Hide" : "Talking Point"}
        </button>

        <button
          onClick={handleSave}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            saved
              ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
              : "bg-zinc-100 text-zinc-600 hover:bg-amber-50 hover:text-amber-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-amber-900/20"
          }`}
        >
          <Bookmark size={12} fill={saved ? "currentColor" : "none"} />
          {saved ? "Saved" : "Save"}
        </button>

        {item.url && item.url !== "#" && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
          >
            <ExternalLink size={12} />
            Read More
          </a>
        )}
      </div>
    </article>
  );
}
