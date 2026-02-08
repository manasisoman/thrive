import { TrendingTopic, Environment } from "@/types";

const REDDIT_CLIENT_ID = process.env.REDDIT_CLIENT_ID || "";
const REDDIT_SECRET = process.env.REDDIT_SECRET || "";

function assignEnvironments(
  topic: string,
  subreddit?: string
): Environment[] {
  const lower = topic.toLowerCase();
  const envs: Environment[] = [];

  if (/work|job|career|business|startup|tech|ai|market|lead/.test(lower))
    envs.push("work");
  if (/game|movie|music|sport|meme|trend|viral|celeb|funny/.test(lower))
    envs.push("social");
  if (/family|health|cook|recipe|parent|home|travel|pet/.test(lower))
    envs.push("family");
  if (/school|university|study|science|research|exam|student/.test(lower))
    envs.push("school");

  if (subreddit) {
    const sub = subreddit.toLowerCase();
    if (
      ["technology", "programming", "business", "entrepreneur"].includes(sub)
    )
      envs.push("work");
    if (["funny", "gaming", "movies", "music", "sports", "nba"].includes(sub))
      envs.push("social");
    if (
      [
        "cooking",
        "parenting",
        "personalfinance",
        "health",
        "travel",
      ].includes(sub)
    )
      envs.push("family");
    if (
      ["science", "askscience", "college", "education", "todayilearned"].includes(
        sub
      )
    )
      envs.push("school");
  }

  const result: Environment[] = envs.length > 0 ? envs : ["social"];
  return [...new Set(result)] as Environment[];
}

export async function fetchRedditTrends(): Promise<TrendingTopic[]> {
  if (REDDIT_CLIENT_ID && REDDIT_SECRET) {
    try {
      // Get OAuth token
      const authRes = await fetch(
        "https://www.reddit.com/api/v1/access_token",
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${Buffer.from(`${REDDIT_CLIENT_ID}:${REDDIT_SECRET}`).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: "grant_type=client_credentials",
        }
      );
      const auth = await authRes.json();

      const res = await fetch(
        "https://oauth.reddit.com/r/popular/hot?limit=10",
        {
          headers: { Authorization: `Bearer ${auth.access_token}` },
          next: { revalidate: 900 },
        }
      );
      const data = await res.json();

      return data.data.children.map(
        (
          post: {
            data: {
              id: string;
              title: string;
              selftext: string;
              subreddit: string;
              ups: number;
              permalink: string;
            };
          },
          i: number
        ) => ({
          id: `reddit-${post.data.id}`,
          topic: post.data.title,
          description:
            post.data.selftext?.substring(0, 200) || post.data.title,
          talkingPoint:
            post.data.title.length > 100
              ? post.data.title.substring(0, 97) + "..."
              : post.data.title,
          source: "reddit" as const,
          volume: post.data.ups,
          sentiment: "neutral" as const,
          environments: assignEnvironments(
            post.data.title,
            post.data.subreddit
          ),
          url: `https://reddit.com${post.data.permalink}`,
        })
      );
    } catch {
      console.error("Reddit API failed, using demo data");
    }
  }

  return getDemoTrends();
}

export function getDemoTrends(): TrendingTopic[] {
  return [
    {
      id: "trend-1",
      topic: "#AIatWork",
      description:
        "Professionals sharing how AI tools are transforming their daily workflows and productivity.",
      talkingPoint:
        "#AIatWork is trending — people are sharing wild productivity gains from AI tools.",
      source: "twitter",
      volume: 245000,
      sentiment: "positive",
      environments: ["work", "school"],
      url: "#",
    },
    {
      id: "trend-2",
      topic: "Sunday Meal Prep Challenge",
      description:
        "TikTok trend where creators show their full week of meals prepped in under 2 hours.",
      talkingPoint:
        "The Sunday Meal Prep Challenge is all over TikTok — people are prepping a whole week in 2 hours.",
      source: "tiktok",
      volume: 180000,
      sentiment: "positive",
      environments: ["social", "family"],
      url: "#",
    },
    {
      id: "trend-3",
      topic: "Remote Work Culture Debate",
      description:
        "Heated discussion on whether return-to-office mandates help or hurt company culture.",
      talkingPoint:
        "The RTO debate is heating up again — Twitter is split on whether it helps or hurts culture.",
      source: "twitter",
      volume: 320000,
      sentiment: "neutral",
      environments: ["work"],
      url: "#",
    },
    {
      id: "trend-4",
      topic: "Study With Me Livestreams",
      description:
        "Students worldwide joining live study sessions on YouTube and TikTok for accountability.",
      talkingPoint:
        "'Study With Me' livestreams are blowing up — students are using them for accountability.",
      source: "tiktok",
      volume: 95000,
      sentiment: "positive",
      environments: ["school"],
      url: "#",
    },
    {
      id: "trend-5",
      topic: "Protein Coffee Trend",
      description:
        "The new fitness drink combining cold brew with protein powder is going viral on Instagram.",
      talkingPoint:
        "Protein coffee is everywhere on Instagram right now — cold brew mixed with protein powder.",
      source: "instagram",
      volume: 150000,
      sentiment: "positive",
      environments: ["social", "family"],
      url: "#",
    },
    {
      id: "trend-6",
      topic: "Side Hustle Economy",
      description:
        "Reddit threads about the most profitable side hustles are going viral, with creators sharing real income numbers.",
      talkingPoint:
        "Reddit's going wild with side hustle posts — people are sharing actual income numbers.",
      source: "reddit",
      volume: 210000,
      sentiment: "neutral",
      environments: ["work", "school"],
      url: "#",
    },
    {
      id: "trend-7",
      topic: "Digital Detox Movement",
      description:
        "Growing trend of people sharing their experiences taking week-long breaks from social media.",
      talkingPoint:
        "The digital detox movement is growing — people sharing how a week offline changed them.",
      source: "instagram",
      volume: 78000,
      sentiment: "positive",
      environments: ["family", "social"],
      url: "#",
    },
    {
      id: "trend-8",
      topic: "AI-Generated Art Controversy",
      description:
        "Artists and tech communities clash over the ethics and impact of AI art generators.",
      talkingPoint:
        "The AI art debate is back — artists and tech people are really going at it online.",
      source: "twitter",
      volume: 290000,
      sentiment: "negative",
      environments: ["work", "social", "school"],
      url: "#",
    },
  ];
}
