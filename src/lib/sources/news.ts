import { NewsItem, Environment } from "@/types";

const NEWS_API_KEY = process.env.NEWS_API_KEY || "";
const NEWSDATA_API_KEY = process.env.NEWSDATA_API_KEY || "";

interface NewsApiArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  source: { name: string };
  publishedAt: string;
  content: string;
}

function categorizeForEnvironments(
  title: string,
  category: string
): Environment[] {
  const lower = title.toLowerCase();
  const envs: Environment[] = [];

  if (
    /business|market|stock|economy|startup|tech|ai|ceo|industry|company/.test(
      lower
    ) ||
    ["business", "technology"].includes(category)
  ) {
    envs.push("work");
  }
  if (
    /celebrity|movie|music|game|viral|trend|tiktok|instagram|meme|sport|nfl|nba/.test(
      lower
    ) ||
    ["entertainment", "sports"].includes(category)
  ) {
    envs.push("social");
  }
  if (
    /health|family|parent|child|recipe|travel|weather|community|local/.test(
      lower
    ) ||
    ["health", "general"].includes(category)
  ) {
    envs.push("family");
  }
  if (
    /university|student|school|education|science|research|study|campus/.test(
      lower
    ) ||
    ["science", "education"].includes(category)
  ) {
    envs.push("school");
  }

  return envs.length > 0 ? envs : ["social"];
}

function generateTalkingPoint(title: string, description: string): string {
  const desc = description || title;
  if (desc.length <= 120) return desc;
  return desc.substring(0, 117) + "...";
}

export async function fetchNewsArticles(
  category?: string
): Promise<NewsItem[]> {
  // Try NewsAPI first
  if (NEWS_API_KEY) {
    try {
      const url = category
        ? `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=10&apiKey=${NEWS_API_KEY}`
        : `https://newsapi.org/v2/top-headlines?country=us&pageSize=20&apiKey=${NEWS_API_KEY}`;

      const res = await fetch(url, { next: { revalidate: 900 } });
      const data = await res.json();

      if (data.articles) {
        return data.articles
          .filter((a: NewsApiArticle) => a.title && a.title !== "[Removed]")
          .map((article: NewsApiArticle, i: number) => ({
            id: `news-${category || "top"}-${i}`,
            title: article.title,
            summary:
              article.description || article.content?.substring(0, 200) || "",
            talkingPoint: generateTalkingPoint(
              article.title,
              article.description
            ),
            source: article.source.name,
            sourceType: "news" as const,
            url: article.url,
            imageUrl: article.urlToImage,
            category: category || "general",
            environments: categorizeForEnvironments(
              article.title,
              category || "general"
            ),
            publishedAt: article.publishedAt,
            sentiment: "neutral" as const,
            relevanceScore: 1 - i * 0.05,
          }));
      }
    } catch {
      console.error("NewsAPI fetch failed, falling back to demo data");
    }
  }

  // Try NewsData.io as backup
  if (NEWSDATA_API_KEY) {
    try {
      const url = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API_KEY}&country=us&language=en`;
      const res = await fetch(url, { next: { revalidate: 900 } });
      const data = await res.json();

      if (data.results) {
        return data.results.slice(0, 15).map(
          (
            article: {
              title: string;
              description: string;
              link: string;
              image_url: string;
              source_id: string;
              pubDate: string;
              category: string[];
            },
            i: number
          ) => ({
            id: `newsdata-${i}`,
            title: article.title,
            summary: article.description || "",
            talkingPoint: generateTalkingPoint(
              article.title,
              article.description
            ),
            source: article.source_id,
            sourceType: "news" as const,
            url: article.link,
            imageUrl: article.image_url,
            category: article.category?.[0] || "general",
            environments: categorizeForEnvironments(
              article.title,
              article.category?.[0] || "general"
            ),
            publishedAt: article.pubDate,
            sentiment: "neutral" as const,
            relevanceScore: 1 - i * 0.05,
          })
        );
      }
    } catch {
      console.error("NewsData fetch failed, using demo data");
    }
  }

  return getDemoNews();
}

export function getDemoNews(): NewsItem[] {
  return [
    {
      id: "demo-1",
      title: "AI Revolution Reshaping the Workplace: What Professionals Need to Know",
      summary:
        "New report shows 68% of companies are integrating AI tools into daily workflows, changing how teams collaborate and make decisions.",
      talkingPoint:
        "68% of companies are now integrating AI into daily workflows — it's reshaping how teams collaborate.",
      source: "TechCrunch",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/ai-work/800/400",
      category: "technology",
      environments: ["work", "school"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.95,
    },
    {
      id: "demo-2",
      title: "Federal Reserve Signals Potential Rate Cuts in Coming Months",
      summary:
        "Fed Chair hints at possible rate reductions as inflation shows signs of cooling, markets respond positively.",
      talkingPoint:
        "The Fed is hinting at rate cuts as inflation cools — markets are responding positively.",
      source: "Reuters",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/fed-rates/800/400",
      category: "business",
      environments: ["work", "family"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.92,
    },
    {
      id: "demo-3",
      title: "Breakout TV Series Becomes Most-Watched Premiere in Streaming History",
      summary:
        "The new sci-fi thriller has broken all streaming records with 45 million viewers in its first weekend.",
      talkingPoint:
        "That new sci-fi thriller just broke streaming records — 45 million viewers in its first weekend.",
      source: "Variety",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/streaming/800/400",
      category: "entertainment",
      environments: ["social", "family"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.9,
    },
    {
      id: "demo-4",
      title: "Study Reveals Mediterranean Diet Can Reduce Heart Disease Risk by 30%",
      summary:
        "Landmark 10-year study confirms significant health benefits of Mediterranean-style eating patterns.",
      talkingPoint:
        "A 10-year study just confirmed Mediterranean diets reduce heart disease risk by 30%.",
      source: "Health Today",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/health-diet/800/400",
      category: "health",
      environments: ["family", "social"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.88,
    },
    {
      id: "demo-5",
      title: "Major Tech Company Announces Largest Hiring Surge Since 2021",
      summary:
        "Despite industry-wide layoffs last year, leading tech firms are ramping up hiring with a focus on AI and cloud roles.",
      talkingPoint:
        "Tech hiring is surging again — major companies are focusing on AI and cloud roles.",
      source: "Bloomberg",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/tech-hiring/800/400",
      category: "business",
      environments: ["work", "school"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.87,
    },
    {
      id: "demo-6",
      title: "NBA Playoff Race Heats Up with Shocking Upsets This Week",
      summary:
        "Multiple top-seeded teams fall as underdogs make their mark in the playoff race.",
      talkingPoint:
        "Wild week in the NBA — multiple top seeds upset as underdogs are making a real run.",
      source: "ESPN",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/nba-playoffs/800/400",
      category: "sports",
      environments: ["social", "school"],
      publishedAt: new Date().toISOString(),
      sentiment: "neutral",
      relevanceScore: 0.85,
    },
    {
      id: "demo-7",
      title: "Universities Embrace Hybrid Learning Models Permanently",
      summary:
        "Top universities announce they will maintain flexible learning options permanently, transforming higher education.",
      talkingPoint:
        "Top universities are making hybrid learning permanent — higher ed is being transformed.",
      source: "The Chronicle",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/hybrid-edu/800/400",
      category: "education",
      environments: ["school", "family"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.84,
    },
    {
      id: "demo-8",
      title: "Climate Scientists Report Breakthrough in Carbon Capture Technology",
      summary:
        "New method captures CO2 at 10x efficiency of current solutions, could be game-changer for climate goals.",
      talkingPoint:
        "Scientists found a carbon capture method that's 10x more efficient — potential game-changer for climate.",
      source: "Nature",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/carbon-capture/800/400",
      category: "science",
      environments: ["work", "school", "family"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.83,
    },
    {
      id: "demo-9",
      title: "Viral TikTok Recipe Takes the Internet by Storm",
      summary:
        "A simple 3-ingredient recipe has gained over 50 million views and is being recreated worldwide.",
      talkingPoint:
        "Have you seen that 3-ingredient TikTok recipe? 50 million views and counting.",
      source: "BuzzFeed",
      sourceType: "tiktok",
      url: "#",
      imageUrl: "https://picsum.photos/seed/tiktok-recipe/800/400",
      category: "lifestyle",
      environments: ["social", "family"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.82,
    },
    {
      id: "demo-10",
      title: "New Privacy Regulations Could Reshape Social Media Landscape",
      summary:
        "Proposed legislation would give users unprecedented control over their data, tech companies push back.",
      talkingPoint:
        "New privacy laws could force major changes to social media — users would get much more data control.",
      source: "The Verge",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/privacy-law/800/400",
      category: "technology",
      environments: ["work", "school"],
      publishedAt: new Date().toISOString(),
      sentiment: "neutral",
      relevanceScore: 0.8,
    },
    {
      id: "demo-11",
      title: "Housing Market Shows Signs of Cooling in Major Metro Areas",
      summary:
        "Home prices in several large cities are declining for the first time in years, offering hope for buyers.",
      talkingPoint:
        "Home prices are finally declining in major cities — could be good news for first-time buyers.",
      source: "CNBC",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/housing/800/400",
      category: "business",
      environments: ["family", "work"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.79,
    },
    {
      id: "demo-12",
      title: "Grammy-Winning Artist Drops Surprise Album Overnight",
      summary:
        "The unexpected release has already broken first-day streaming records across multiple platforms.",
      talkingPoint:
        "A Grammy winner just dropped a surprise album — already breaking first-day streaming records.",
      source: "Rolling Stone",
      sourceType: "news",
      url: "#",
      imageUrl: "https://picsum.photos/seed/music-drop/800/400",
      category: "entertainment",
      environments: ["social"],
      publishedAt: new Date().toISOString(),
      sentiment: "positive",
      relevanceScore: 0.78,
    },
  ];
}
