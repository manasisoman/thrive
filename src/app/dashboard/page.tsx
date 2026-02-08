"use client";

import { useState, useEffect, useCallback } from "react";
import { Environment, NewsItem, TrendingTopic, StockData } from "@/types";
import Header from "@/components/Header";
import EnvironmentTabs from "@/components/EnvironmentTabs";
import NewsCard from "@/components/NewsCard";
import StockTicker from "@/components/StockTicker";
import DailyDigest from "@/components/DailyDigest";
import {
  RefreshCw,
  Newspaper,
  TrendingUp,
  Clock,
} from "lucide-react";

interface FeedData {
  news: NewsItem[];
  trends: TrendingTopic[];
  stocks: StockData[];
  lastUpdated: string;
}

interface DigestData {
  talkingPoints: string[];
  summary: string;
}

export default function DashboardPage() {
  const [environment, setEnvironment] = useState<Environment>("work");
  const [feed, setFeed] = useState<FeedData | null>(null);
  const [digest, setDigest] = useState<DigestData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFeed = useCallback(async (env: Environment) => {
    try {
      const [feedRes, digestRes] = await Promise.all([
        fetch(`/api/feed?environment=${env}`),
        fetch(`/api/feed?environment=${env}&mode=digest`),
      ]);
      const feedData = await feedRes.json();
      const digestData = await digestRes.json();
      setFeed(feedData);
      setDigest(digestData);
    } catch (err) {
      console.error("Failed to fetch feed:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchFeed(environment);
  }, [environment, fetchFeed]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchFeed(environment);
  };

  const trendItems: NewsItem[] = (feed?.trends || []).map((t) => ({
    id: t.id,
    title: t.topic,
    summary: t.description,
    talkingPoint: t.talkingPoint,
    source:
      t.source === "twitter"
        ? "X (Twitter)"
        : t.source === "tiktok"
          ? "TikTok"
          : t.source === "instagram"
            ? "Instagram"
            : "Reddit",
    sourceType: t.source,
    url: t.url || "#",
    category: "trending",
    environments: t.environments,
    publishedAt: new Date().toISOString(),
    sentiment: t.sentiment,
    relevanceScore: t.volume / 500000,
  }));

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Top bar with tabs and refresh */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <EnvironmentTabs active={environment} onChange={setEnvironment} />
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 self-end rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-600 shadow-sm transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main content — 2 cols */}
            <div className="space-y-6 lg:col-span-2">
              {/* Daily Digest */}
              {digest && (
                <div className="animate-fade-in">
                  <DailyDigest
                    environment={environment}
                    talkingPoints={digest.talkingPoints}
                    summary={digest.summary}
                  />
                </div>
              )}

              {/* Top Stories */}
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Newspaper
                    size={16}
                    className="text-zinc-400 dark:text-zinc-500"
                  />
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Top Stories
                  </h2>
                </div>
                <div className="stagger-children space-y-3">
                  {feed?.news
                    .sort((a, b) => b.relevanceScore - a.relevanceScore)
                    .slice(0, 6)
                    .map((item) => (
                      <NewsCard key={item.id} item={item} />
                    ))}
                </div>
              </section>

              {/* Trending */}
              {trendItems.length > 0 && (
                <section>
                  <div className="mb-3 flex items-center gap-2">
                    <TrendingUp
                      size={16}
                      className="text-zinc-400 dark:text-zinc-500"
                    />
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Trending Now
                    </h2>
                  </div>
                  <div className="stagger-children space-y-3">
                    {trendItems.map((item) => (
                      <NewsCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar — 1 col */}
            <aside className="space-y-6">
              {/* Stocks */}
              {feed?.stocks && feed.stocks.length > 0 && (
                <div className="animate-fade-in">
                  <StockTicker stocks={feed.stocks} />
                </div>
              )}

              {/* Last updated */}
              {feed?.lastUpdated && (
                <div className="flex items-center gap-2 rounded-lg bg-white p-3 text-xs text-zinc-400 dark:bg-zinc-800/50 dark:text-zinc-500">
                  <Clock size={12} />
                  Updated{" "}
                  {new Date(feed.lastUpdated).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              )}

              {/* Quick tips */}
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700/50 dark:bg-zinc-800/50">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Pro Tips
                </h3>
                <ul className="space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <li className="flex gap-2">
                    <span className="shrink-0">1.</span>
                    Click &ldquo;Talking Point&rdquo; on any card to get a
                    ready-to-use conversation starter.
                  </li>
                  <li className="flex gap-2">
                    <span className="shrink-0">2.</span>
                    Switch environments to see what&apos;s relevant for different
                    parts of your life.
                  </li>
                  <li className="flex gap-2">
                    <span className="shrink-0">3.</span>
                    Click a stock to see its talking point — useful for
                    workplace small talk.
                  </li>
                  <li className="flex gap-2">
                    <span className="shrink-0">4.</span>
                    Save items to revisit later from your settings page.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700/50 dark:bg-zinc-800/50"
          >
            <div className="mb-3 h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="mb-2 h-5 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="mb-2 h-4 w-full rounded bg-zinc-100 dark:bg-zinc-700/50" />
            <div className="h-4 w-2/3 rounded bg-zinc-100 dark:bg-zinc-700/50" />
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <div className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700/50 dark:bg-zinc-800/50">
          <div className="mb-3 h-3 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="mb-2 flex justify-between">
              <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-4 w-20 rounded bg-zinc-100 dark:bg-zinc-700/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
