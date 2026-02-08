# Thrive

Daily personalized nuggets of info to make you thrive at work, home, and with friends.

## What is Thrive?

Thrive is a personalized news hub that aggregates information from multiple sources and presents it as environment-specific talking points. Whether you're heading to the office, meeting friends, or having dinner with family, Thrive makes sure you have something relevant to say.

### Features

- **Environment-based feeds** — Work, Social, Family, School — each with tailored content
- **Talking Points** — Concise, ready-to-use conversation starters for every article
- **Multi-source aggregation** — News APIs, Twitter/X trends, TikTok trends, Instagram, Reddit, stock market data
- **Daily Digest** — Quick morning briefing with the top things you need to know
- **Stock Market Snapshot** — Key market movements with conversational talking points
- **Personalization** — Choose your environments and interests to customize your feed
- **Save for later** — Bookmark items to revisit

### Data Sources

| Source | Content Type | Environment |
|--------|-------------|-------------|
| NewsAPI / NewsData.io | Breaking news, top headlines | All |
| Twitter/X | Trending hashtags, conversations | Work, Social |
| TikTok | Viral trends, cultural moments | Social, Family |
| Instagram | Lifestyle trends, visual culture | Social, Family |
| Reddit | Community discussions, deep dives | All |
| Alpha Vantage | Stock prices, market movements | Work, Family |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### API Keys (Optional)

Copy the example environment file and add your API keys for live data:

```bash
cp .env.example .env.local
```

Without API keys, Thrive uses curated demo content that demonstrates all features.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Pages

- `/` — Landing page with overview
- `/onboarding` — Set up your environments and interests
- `/dashboard` — Main feed with environment tabs
- `/settings` — Manage preferences and API keys

## Tech Stack

- **Next.js 16** (App Router) with TypeScript
- **Tailwind CSS v4** for styling
- **SQLite** via better-sqlite3 for user data
- **Lucide React** for icons
- **date-fns** for time formatting

## Project Structure

```
src/
├── app/
│   ├── api/feed/       # Feed aggregation API
│   ├── dashboard/      # Main dashboard page
│   ├── onboarding/     # User onboarding flow
│   ├── settings/       # User preferences
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Landing page
├── components/
│   ├── DailyDigest.tsx     # Daily talking points summary
│   ├── EnvironmentTabs.tsx # Work/Social/Family/School tabs
│   ├── Header.tsx          # App header with navigation
│   ├── NewsCard.tsx        # Article card with talking point
│   └── StockTicker.tsx     # Market snapshot widget
├── lib/
│   ├── aggregator.ts       # Feed aggregation & filtering
│   ├── db.ts               # SQLite database layer
│   └── sources/
│       ├── news.ts         # News API integrations
│       ├── stocks.ts       # Stock market data
│       └── trends.ts       # Social media trends
└── types/
    └── index.ts            # TypeScript type definitions
```
