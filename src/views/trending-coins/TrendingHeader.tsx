export default function TrendingHeader() {
  return (
    <div className="mb-8">
      <p className="text-sm text-gray-400 dark:text-gray-500 mb-2">
        Home › Trending
      </p>

      <h1 className="text-3xl text-black dark:text-white font-bold mb-2">
        Crypto Ranking in Real-Time
      </h1>

      <p className="text-gray-400 dark:text-gray-500 max-w-4xl">
        Cryptocurrency rankings updated by market cap, trading volume,
        percentage change for the last 24 hours, 7 days and 30 days.
      </p>
    </div>
  );
}
