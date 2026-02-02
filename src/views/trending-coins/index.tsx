export const dynamic = "force-dynamic";

import TrendingHeader from "./TrendingHeader";
import TrendingStats from "./TrendingStats";
import TrendingTable from "./TrendingTable";
import MaxWidthWrapper from "@/components/max-width-wrapper";

import { getMarketData } from "@/lib/coingecko";
import { calculateMarketStats } from "@/lib/market-stats";

export default async function TrendingPage({
  searchParams = {},
}: {
  searchParams?: { page?: string };
}) {
  const page = Number(searchParams.page ?? 1);

  const marketData = await getMarketData(page, 50);
  const stats = calculateMarketStats(marketData);

  return (
    <div className="min-h-screen text-white p-6">
      <MaxWidthWrapper>
        <TrendingHeader />
      </MaxWidthWrapper>

      <MaxWidthWrapper>
        <TrendingStats stats={stats} />
      </MaxWidthWrapper>

      <MaxWidthWrapper>
        <TrendingTable key={page} data={marketData} page={page} />
      </MaxWidthWrapper>
    </div>
  );
}
