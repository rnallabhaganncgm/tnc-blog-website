// src/lib/coingecko.ts

/**
 * Crypto Market Data API
 * Using CoinGecko API (Free tier: 10-50 calls/minute)
 */

export interface CoinROI {
  times: number;
  currency: string;
  percentage: number;
}

export interface CryptoMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number | null;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  roi: CoinROI | null; // ✅ FIXED (no `any`)
  last_updated: string;
  sparkline_in_7d?: {
    price: number[];
  };
  price_change_percentage_7d_in_currency?: number;
}

const BASE_URL = "https://api.coingecko.com/api/v3";

/**
 * Fetch market data for all cryptocurrencies
 */
export async function getMarketData(
  page = 1,
  perPage = 100,
  currency = "usd"
): Promise<CryptoMarketData[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?` +
        `vs_currency=${currency}&` +
        `order=market_cap_desc&` +
        `per_page=${perPage}&` +
        `page=${page}&` +
        `sparkline=true&` +
        `price_change_percentage=7d`,
      {
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch market data");
    }

    return (await response.json()) as CryptoMarketData[];
  } catch (error) {
    console.error("Error fetching market data:", error);
    return [];
  }
}

/**
 * Fetch biggest gainers (24h)
 */
export async function getBiggestGainers(
  limit = 10,
  currency = "usd"
): Promise<CryptoMarketData[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?` +
        `vs_currency=${currency}&` +
        `order=market_cap_desc&` +
        `per_page=100&` +
        `sparkline=false`,
      {
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch gainers");
    }

    const data = (await response.json()) as CryptoMarketData[];

    return data
      .sort(
        (a, b) =>
          (b.price_change_percentage_24h || 0) -
          (a.price_change_percentage_24h || 0)
      )
      .slice(0, limit);
  } catch (error) {
    console.error("Error fetching gainers:", error);
    return [];
  }
}

/**
 * Fetch biggest losers (24h)
 */
export async function getBiggestLosers(
  limit = 10,
  currency = "usd"
): Promise<CryptoMarketData[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?` +
        `vs_currency=${currency}&` +
        `order=market_cap_desc&` +
        `per_page=100&` +
        `sparkline=false`,
      {
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch losers");
    }

    const data = (await response.json()) as CryptoMarketData[];

    return data
      .sort(
        (a, b) =>
          (a.price_change_percentage_24h || 0) -
          (b.price_change_percentage_24h || 0)
      )
      .slice(0, limit);
  } catch (error) {
    console.error("Error fetching losers:", error);
    return [];
  }
}

/**
 * Fetch trending coins
 */
export async function getTrendingCoins() {
  try {
    const response = await fetch(`${BASE_URL}/search/trending`, {
      next: { revalidate: 300 }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch trending coins");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching trending coins:", error);
    return { coins: [] };
  }
}

/**
 * Fetch individual coin details
 */
export async function getCoinDetails(id: string) {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/${id}?` +
        `localization=false&` +
        `tickers=false&` +
        `market_data=true&` +
        `community_data=true&` +
        `developer_data=true&` +
        `sparkline=true`,
      {
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch coin details");
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching coin details for ${id}:`, error);
    return null;
  }
}

/**
 * Fetch coin historical chart data
 */
export async function getCoinMarketChart(
  id: string,
  days: string = "7"
) {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/${id}/market_chart?` +
        `vs_currency=usd&` +
        `days=${days}`,
      {
        next: { revalidate: 300 }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch market chart");
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching market chart for ${id}:`, error);
    return null;
  }
}

/**
 * Format large numbers
 */
export function formatNumber(num: number): string {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

/**
 * Format price
 */
export function formatPrice(price: number): string {
  if (price >= 1)
    return `$${price.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  if (price >= 0.01) return `$${price.toFixed(4)}`;
  return `$${price.toFixed(8)}`;
}

/**
 * Format percentage change
 */
export function formatPercentage(
  percentage: number | null | undefined
): string {
  if (percentage === null || percentage === undefined || isNaN(percentage)) {
    return "N/A";
  }
  const sign = percentage >= 0 ? "+" : "";
  return `${sign}${percentage.toFixed(2)}%`;
}
