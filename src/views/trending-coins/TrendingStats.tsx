interface StatsProps {
  stats: {
    marketCap: string;
    volume24h: string;
    totalAssets: string;
    btcDominance: string;
    ethDominance: string;
    topSector: string;
  };
}

export default function TrendingStats({ stats }: StatsProps) {
  const items = [
    { label: "Market Cap", value: stats.marketCap },
    { label: "24H Vol", value: stats.volume24h },
    { label: "Total Assets", value: stats.totalAssets },
    { label: "BTC Dominance", value: stats.btcDominance },
    { label: "ETH Dominance", value: stats.ethDominance },
    { label: "Top Sector", value: stats.topSector },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
      {items.map((item) => (
        <div
          key={item.label}
          className="
            rounded-xl
            bg-white dark:bg-[#0e0e10]
            border border-gray-200 dark:border-gray-800
            p-5
            text-center
            shadow-sm
            hover:shadow-md
            transition
          "
        >
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {item.value}
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
