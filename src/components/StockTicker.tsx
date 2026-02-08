"use client";

import { StockData } from "@/types";
import { TrendingUp, TrendingDown, Minus, MessageCircle } from "lucide-react";
import { useState } from "react";

interface StockTickerProps {
  stocks: StockData[];
}

export default function StockTicker({ stocks }: StockTickerProps) {
  const [expandedSymbol, setExpandedSymbol] = useState<string | null>(null);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700/50 dark:bg-zinc-800/50">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Market Snapshot
      </h3>
      <div className="space-y-2">
        {stocks.map((stock) => (
          <div key={stock.symbol}>
            <button
              onClick={() =>
                setExpandedSymbol(
                  expandedSymbol === stock.symbol ? null : stock.symbol
                )
              }
              className="flex w-full items-center justify-between rounded-lg p-2 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  {stock.symbol}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {stock.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  ${stock.price.toFixed(2)}
                </span>
                <span
                  className={`flex items-center gap-0.5 text-xs font-medium ${
                    stock.changePercent > 0
                      ? "text-green-600 dark:text-green-400"
                      : stock.changePercent < 0
                        ? "text-red-600 dark:text-red-400"
                        : "text-zinc-500"
                  }`}
                >
                  {stock.changePercent > 0 ? (
                    <TrendingUp size={12} />
                  ) : stock.changePercent < 0 ? (
                    <TrendingDown size={12} />
                  ) : (
                    <Minus size={12} />
                  )}
                  {stock.changePercent > 0 ? "+" : ""}
                  {stock.changePercent.toFixed(2)}%
                </span>
              </div>
            </button>

            {/* Talking point */}
            {expandedSymbol === stock.symbol && (
              <div className="mx-2 mb-2 rounded-lg border-l-4 border-indigo-400 bg-indigo-50 p-3 dark:border-indigo-500 dark:bg-indigo-900/20">
                <div className="flex items-center gap-1.5">
                  <MessageCircle
                    size={12}
                    className="text-indigo-500 dark:text-indigo-400"
                  />
                  <p className="text-xs font-medium uppercase tracking-wide text-indigo-500 dark:text-indigo-400">
                    Talking Point
                  </p>
                </div>
                <p className="mt-1 text-sm italic text-indigo-900 dark:text-indigo-200">
                  &ldquo;{stock.talkingPoint}&rdquo;
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
