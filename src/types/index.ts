export type Environment = "work" | "social" | "family" | "school";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  environments: Environment[];
  interests: Record<Environment, string[]>;
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  talkingPoint: string;
  source: string;
  sourceType: SourceType;
  url: string;
  imageUrl?: string;
  category: string;
  environments: Environment[];
  publishedAt: string;
  sentiment?: "positive" | "negative" | "neutral";
  relevanceScore: number;
}

export type SourceType =
  | "news"
  | "twitter"
  | "instagram"
  | "tiktok"
  | "reddit"
  | "stocks"
  | "podcast";

export interface TrendingTopic {
  id: string;
  topic: string;
  description: string;
  talkingPoint: string;
  source: SourceType;
  volume: number;
  sentiment: "positive" | "negative" | "neutral";
  environments: Environment[];
  url?: string;
}

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  talkingPoint: string;
}

export interface FeedSection {
  title: string;
  icon: string;
  items: NewsItem[];
}

export interface EnvironmentConfig {
  id: Environment;
  label: string;
  description: string;
  icon: string;
  color: string;
  defaultInterests: string[];
}

export const ENVIRONMENT_CONFIGS: EnvironmentConfig[] = [
  {
    id: "work",
    label: "Work",
    description: "Industry news, market trends, and professional insights",
    icon: "Briefcase",
    color: "#3B82F6",
    defaultInterests: [
      "tech industry",
      "business strategy",
      "AI & automation",
      "leadership",
      "market trends",
      "startups",
    ],
  },
  {
    id: "social",
    label: "Social",
    description: "Pop culture, trending topics, and conversation starters",
    icon: "Users",
    color: "#8B5CF6",
    defaultInterests: [
      "pop culture",
      "movies & TV",
      "music",
      "viral trends",
      "sports",
      "memes",
    ],
  },
  {
    id: "family",
    label: "Family",
    description: "Current events, health, lifestyle, and feel-good stories",
    icon: "Home",
    color: "#10B981",
    defaultInterests: [
      "current events",
      "health & wellness",
      "parenting",
      "travel",
      "food & cooking",
      "personal finance",
    ],
  },
  {
    id: "school",
    label: "School",
    description: "Academic topics, campus culture, and student life",
    icon: "GraduationCap",
    color: "#F59E0B",
    defaultInterests: [
      "education",
      "science",
      "campus life",
      "study tips",
      "career prep",
      "student culture",
    ],
  },
];
