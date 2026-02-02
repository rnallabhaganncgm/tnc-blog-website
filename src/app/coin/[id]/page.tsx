import LeftPanel from "@/views/trending-coins/panel-views/leftpanel";
import MiddlePanel from "@/views/trending-coins/panel-views/middlepanel";
import RightPanel from "@/views/trending-coins/panel-views/rightpanel";
import AboutSection from "@/views/trending-coins/panel-views/AboutSection";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import OrganizationTeam from "@/views/trending-coins/panel-views/OrganizationTeam";
import { getCoinDetails } from "@/lib/coingecko";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CoinDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const coin = await getCoinDetails(id);

  return (
    <div className="min-h-screen">
      <MaxWidthWrapper>
        <div className="grid grid-cols-12 gap-6 py-6">
          <div className="col-span-12 lg:col-span-3">
            <LeftPanel coin={coin} />
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="h-[calc(100vh-120px)] overflow-y-auto space-y-6 pr-2 scrollbar-hide">
              <MiddlePanel coinId={id} />

              {coin && (
                <AboutSection
                  name={coin.name}
                  description={coin.description?.en || "No description available."}
                  hashingAlgorithm={coin.hashing_algorithm}
                  genesisDate={coin.genesis_date}
                />
              )}

              <OrganizationTeam />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3">
            <RightPanel />
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
