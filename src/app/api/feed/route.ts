import { NextRequest, NextResponse } from "next/server";
import { getAggregatedFeed, filterByEnvironment, buildFeedSections, getDailyDigest } from "@/lib/aggregator";
import { Environment } from "@/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const environment = searchParams.get("environment") as Environment | null;
  const mode = searchParams.get("mode") || "full"; // full, sections, digest

  try {
    const feed = await getAggregatedFeed();

    if (mode === "digest" && environment) {
      const digest = getDailyDigest(feed, environment);
      return NextResponse.json(digest);
    }

    if (mode === "sections" && environment) {
      const sections = buildFeedSections(feed, environment);
      return NextResponse.json({ sections, stocks: feed.stocks, lastUpdated: feed.lastUpdated });
    }

    if (environment) {
      const filtered = filterByEnvironment(feed, environment);
      return NextResponse.json(filtered);
    }

    return NextResponse.json(feed);
  } catch (error) {
    console.error("Feed API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch feed" },
      { status: 500 }
    );
  }
}
