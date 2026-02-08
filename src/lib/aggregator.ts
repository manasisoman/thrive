import { NewsItem, TrendingTopic, StockData, Environment, FeedSection } from "@/types";
import { fetchNewsArticles } from "./sources/news";
import { fetchRedditTrends } from "./sources/trends";
import { fetchStockData } from "./sources/stocks";

export interface AggregatedFeed {
  news: NewsItem[];
  trends: TrendingTopic[];
  stocks: StockData[];
  lastUpdated: string;
}

export async function getAggregatedFeed(): Promise<AggregatedFeed> {
  const [news, trends, stocks] = await Promise.all([
    fetchNewsArticles(),
    fetchRedditTrends(),
    fetchStockData(),
  ]);

  return {
    news,
    trends,
    stocks,
    lastUpdated: new Date().toISOString(),
  };
}

export function filterByEnvironment(
  feed: AggregatedFeed,
  environment: Environment
): AggregatedFeed {
  return {
    news: feed.news.filter((item) => item.environments.includes(environment)),
    trends: feed.trends.filter((t) => t.environments.includes(environment)),
    stocks: feed.stocks, // Stocks are always relevant to work/family
    lastUpdated: feed.lastUpdated,
  };
}

export function buildFeedSections(
  feed: AggregatedFeed,
  environment: Environment
): FeedSection[] {
  const filtered = filterByEnvironment(feed, environment);
  const sections: FeedSection[] = [];

  // Top Stories
  const topStories = filtered.news
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 5);

  if (topStories.length > 0) {
    sections.push({
      title: "Top Stories",
      icon: "Newspaper",
      items: topStories,
    });
  }

  // Trending Now (convert trends to news items for uniform display)
  const trendItems: NewsItem[] = filtered.trends.slice(0, 5).map((t) => ({
    id: t.id,
    title: t.topic,
    summary: t.description,
    talkingPoint: t.talkingPoint,
    source: t.source === "twitter" ? "X (Twitter)" : t.source === "tiktok" ? "TikTok" : t.source === "instagram" ? "Instagram" : "Reddit",
    sourceType: t.source,
    url: t.url || "#",
    category: "trending",
    environments: t.environments,
    publishedAt: new Date().toISOString(),
    sentiment: t.sentiment,
    relevanceScore: t.volume / 500000,
  }));

  if (trendItems.length > 0) {
    sections.push({
      title: "Trending Now",
      icon: "TrendingUp",
      items: trendItems,
    });
  }

  return sections;
}

export function getDailyDigest(
  feed: AggregatedFeed,
  environment: Environment
): { talkingPoints: string[]; summary: string } {
  const filtered = filterByEnvironment(feed, environment);

  const talkingPoints: string[] = [
    ...filtered.news
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 3)
      .map((n) => n.talkingPoint),
    ...filtered.trends.slice(0, 2).map((t) => t.talkingPoint),
  ];

  if (environment === "work" || environment === "family") {
    talkingPoints.push(filtered.stocks[0]?.talkingPoint || "");
  }

  const envLabels: Record<Environment, string> = {
    work: "the office",
    social: "hanging out with friends",
    family: "family conversations",
    school: "campus life",
  };

  const summary = `Here are ${talkingPoints.filter(Boolean).length} things worth knowing for ${envLabels[environment]} today.`;

  return { talkingPoints: talkingPoints.filter(Boolean), summary };
}
