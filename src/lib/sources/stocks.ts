import { StockData } from "@/types";

const ALPHA_VANTAGE_KEY = process.env.ALPHA_VANTAGE_KEY || "";

interface AlphaVantageQuote {
  "Global Quote": {
    "01. symbol": string;
    "05. price": string;
    "09. change": string;
    "10. change percent": string;
  };
}

const WATCHED_SYMBOLS = [
  { symbol: "SPY", name: "S&P 500 ETF" },
  { symbol: "QQQ", name: "Nasdaq 100 ETF" },
  { symbol: "AAPL", name: "Apple" },
  { symbol: "MSFT", name: "Microsoft" },
  { symbol: "GOOGL", name: "Alphabet" },
  { symbol: "AMZN", name: "Amazon" },
  { symbol: "NVDA", name: "NVIDIA" },
  { symbol: "TSLA", name: "Tesla" },
];

function generateStockTalkingPoint(
  name: string,
  changePercent: number
): string {
  const direction = changePercent >= 0 ? "up" : "down";
  const abs = Math.abs(changePercent).toFixed(1);

  if (Math.abs(changePercent) > 5) {
    return `${name} is ${direction} ${abs}% — that's a huge move, worth keeping an eye on.`;
  } else if (Math.abs(changePercent) > 2) {
    return `${name} moved ${direction} ${abs}% today — notable shift in the market.`;
  } else {
    return `${name} is ${direction} ${abs}% — pretty typical day for the stock.`;
  }
}

export async function fetchStockData(): Promise<StockData[]> {
  if (ALPHA_VANTAGE_KEY) {
    try {
      const results: StockData[] = [];

      // Fetch top 3 symbols to stay within rate limits
      for (const { symbol, name } of WATCHED_SYMBOLS.slice(0, 3)) {
        const res = await fetch(
          `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`,
          { next: { revalidate: 300 } }
        );
        const data: AlphaVantageQuote = await res.json();
        const quote = data["Global Quote"];

        if (quote) {
          const price = parseFloat(quote["05. price"]);
          const change = parseFloat(quote["09. change"]);
          const changePercent = parseFloat(
            quote["10. change percent"].replace("%", "")
          );

          results.push({
            symbol,
            name,
            price,
            change,
            changePercent,
            talkingPoint: generateStockTalkingPoint(name, changePercent),
          });
        }
      }

      if (results.length > 0) return results;
    } catch {
      console.error("Alpha Vantage fetch failed, using demo data");
    }
  }

  return getDemoStocks();
}

export function getDemoStocks(): StockData[] {
  return [
    {
      symbol: "SPY",
      name: "S&P 500 ETF",
      price: 528.34,
      change: 4.52,
      changePercent: 0.86,
      talkingPoint:
        "S&P 500 is up 0.9% today — steady growth, market's feeling optimistic.",
    },
    {
      symbol: "QQQ",
      name: "Nasdaq 100 ETF",
      price: 461.78,
      change: 6.23,
      changePercent: 1.37,
      talkingPoint:
        "Nasdaq is up 1.4% — tech stocks are leading the charge today.",
    },
    {
      symbol: "AAPL",
      name: "Apple",
      price: 198.45,
      change: -1.23,
      changePercent: -0.62,
      talkingPoint:
        "Apple is down 0.6% — pretty typical day for the stock, nothing to worry about.",
    },
    {
      symbol: "NVDA",
      name: "NVIDIA",
      price: 875.3,
      change: 24.5,
      changePercent: 2.88,
      talkingPoint:
        "NVIDIA moved up 2.9% today — the AI chip demand keeps driving it higher.",
    },
    {
      symbol: "TSLA",
      name: "Tesla",
      price: 245.67,
      change: -8.34,
      changePercent: -3.28,
      talkingPoint:
        "Tesla is down 3.3% today — notable shift, worth watching the EV market.",
    },
    {
      symbol: "MSFT",
      name: "Microsoft",
      price: 425.12,
      change: 3.45,
      changePercent: 0.82,
      talkingPoint:
        "Microsoft is up 0.8% — pretty typical day for the stock.",
    },
  ];
}
