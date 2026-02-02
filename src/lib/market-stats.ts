import { CryptoMarketData } from "@/lib/coingecko";

export interface MarketStats {
  marketCap: string;
  volume24h: string;
  totalAssets: string;
  btcDominance: string;
  ethDominance: string;
  topSector: string;
}

const formatLarge = (num: number) => {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  return `$${num.toLocaleString()}`;
};

export function calculateMarketStats(
  data: CryptoMarketData[]
): MarketStats {
  const totalMarketCap = data.reduce(
    (sum, coin) => sum + coin.market_cap,
    0
  );

  const totalVolume = data.reduce(
    (sum, coin) => sum + coin.total_volume,
    0
  );

  const btc = data.find((c) => c.symbol === "btc");
  const eth = data.find((c) => c.symbol === "eth");

  const btcDom = btc
    ? ((btc.market_cap / totalMarketCap) * 100).toFixed(1)
    : "0";

  const ethDom = eth
    ? ((eth.market_cap / totalMarketCap) * 100).toFixed(1)
    : "0";

  return {
    marketCap: formatLarge(totalMarketCap),
    volume24h: formatLarge(totalVolume),
    totalAssets: data.length.toString(),
    btcDominance: `${btcDom}%`,
    ethDominance: `${ethDom}%`,
    topSector: "Gambling (9%)", // ❗ static (free API limitation)
  };
}
