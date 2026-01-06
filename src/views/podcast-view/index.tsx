import { Search } from "lucide-react";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { PodcastCard } from "./podcast-card";
import { PodcastCarousel } from "./podcast-carousel";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PodcastSeriesCard } from "./podcast-series-card";

const FEATURED_PODCASTS = [
  {
    id: "featured-1",
    title: "The Breakdown",
    subtitle: "Daily crypto news and analysis",
    description:
      "Your daily dose of crypto news, market analysis, and blockchain insights. We cover everything from Bitcoin and Ethereum to DeFi and NFTs.",
    imageUrl: "/assets/digital-asset.png",
    slug: "the-breakdown",
    category: "Featured Series",
    date: "Oct 25, 2024",
    duration: "15 min",
  },
  {
    id: "featured-2",
    title: "Web3 Revolution",
    subtitle: "Building the decentralized web",
    description:
      "Exploring the technologies and protocols that are shaping the future of the internet. From IPFS to DAO governance structures.",
    imageUrl: "/assets/event.png",
    slug: "web3-revolution",
    category: "Featured Series",
    date: "Oct 22, 2024",
    duration: "45 min",
  },
  {
    id: "featured-3",
    title: "Web3 Revolution",
    subtitle: "Building the decentralized web",
    description:
      "Exploring the technologies and protocols that are shaping the future of the internet. From IPFS to DAO governance structures.",
    imageUrl: "/assets/events-1.png",
    slug: "web3-revolution",
    category: "Featured Series",
    date: "Oct 22, 2024",
    duration: "45 min",
  },
];

const MOCK_PODCASTS = [
  {
    id: "1",
    title: "The Future of Decentralized Finance",
    description:
      "Join us as we explore the latest trends in DeFi, from yield farming to governance tokens, and what they mean for the future of banking.",
    date: "Oct 24, 2024",
    duration: "45 min",
    imageUrl: "/trending-news.png",
    slug: "future-of-defi",
    category: "DeFi",
    episodeNumber: "342",
  },
  {
    id: "2",
    title: "Understanding Blockchain Scalability",
    description:
      "Experts discuss the challenges of scaling blockchain networks and the promising solutions like Layer 2 rollups and sharding.",
    date: "Oct 20, 2024",
    duration: "32 min",
    imageUrl: "/trending-news.png",
    slug: "blockchain-scalability",
    category: "Technology",
    episodeNumber: "341",
  },
  {
    id: "3",
    title: "Crypto Market Analysis: Q4 2024",
    description:
      "A deep dive into the current market conditions, analyzing major coins and predicting trends for the end of the year.",
    date: "Oct 15, 2024",
    duration: "55 min",
    imageUrl: "/trending-news.png",
    slug: "crypto-market-q4",
    category: "Market Analysis",
    episodeNumber: "340",
  },
  {
    id: "4",
    title: "NFTs: Beyond the Hype",
    description:
      "Looking past the initial craze to see how Non-Fungible Tokens are being used for real-world assets, identity, and community building.",
    date: "Oct 10, 2024",
    duration: "40 min",
    imageUrl: "/trending-news.png",
    slug: "nfts-beyond-hype",
    category: "NFTs",
    episodeNumber: "339",
  },
];

export const podcastSeries = [
  {
    title: "The Breakdown",
    host: "Sarah Chen",
    episodesCount: 342,
    description:
      "Your daily dose of crypto news, market analysis, and blockchain insights.",
    imageUrl: "/images/podcast-1.jpg",
    slug: "the-breakdown",
  },
  {
    title: "Chain Reaction",
    host: "Michael Ross",
    episodesCount: 198,
    description:
      "Deep dives into Layer 1s, DeFi protocols, and the future of Web3.",
    imageUrl: "/images/podcast-2.jpg",
    slug: "chain-reaction",
  },
  {
    title: "BlockTalk",
    host: "Emily Carter",
    episodesCount: 126,
    description:
      "Conversations with founders, builders, and investors in crypto.",
    imageUrl: "/images/podcast-3.jpg",
    slug: "blocktalk",
  },
  {
    title: "Web3 Weekly",
    host: "Alex Morgan",
    episodesCount: 88,
    description:
      "Weekly roundup of everything that matters in crypto and blockchain.",
    imageUrl: "/images/podcast-4.jpg",
    slug: "web3-weekly",
  },
  {
    title: "DeFi Decoded",
    host: "Ryan Patel",
    episodesCount: 154,
    description:
      "Breaking down DeFi protocols, yield strategies, and risks.",
    imageUrl: "/images/podcast-5.jpg",
    slug: "defi-decoded",
  },
  {
    title: "Crypto Signals",
    host: "Laura Kim",
    episodesCount: 210,
    description:
      "Macro trends, on-chain data, and market psychology explained.",
    imageUrl: "/images/podcast-6.jpg",
    slug: "crypto-signals",
  },
];

export const PodcastView = () => {
  return (
    <MaxWidthWrapper className="py-10">
      <div className="mb-8">
        <h1 className="text-foreground text-2xl font-medium mb-4">Podcast</h1>
        <p className="w-full md:w-3/5 text-secondary-text text-base font-normal mb-8">
          Expert analysis, breaking news, and deep dives into cryptocurrency,
          blockchain technology, and the future of finance.
        </p>

        <PodcastCarousel podcasts={FEATURED_PODCASTS} />

        <div className="mt-8 relative w-full">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
            <Search className="h-5 w-5" />
          </div>
          <Input
            placeholder="Search podcasts..."
            className="w-full pl-12 h-14 rounded-xl bg-card border-border shadow-sm text-base focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="w-full mt-8 ">
          <TabsList className="w-full h-auto p-2  border border-border-coin bg-muted/50 rounded-2xl justify-start overflow-x-auto">
            {[
              "all",
              "featured",
              "news",
              "defi",
              "markets",
              "interviews",
              "policy",
              "nfts",
            ].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="
          rounded-xl px-6 py-1
          text-secondary-text
          data-[state=active]:bg-primary
          dark:data-[state=active]:bg-primary
          data-[state=active]:text-primary-foreground
        "
              >
                {tab.toUpperCase()}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {MOCK_PODCASTS.map(
          (podcast: {
            id: string;
            title: string;
            description: string;
            date: string;
            duration: string;
            imageUrl: string;
            slug: string;
            category: string;
            episodeNumber: string;
          }) => (
            <PodcastCard
              key={podcast.id}
              title={podcast.title}
              description={podcast.description}
              date={podcast.date}
              duration={podcast.duration}
              imageUrl={podcast.imageUrl}
              slug={podcast.slug}
              category={podcast.category}
              episodeNumber={podcast.episodeNumber}
            />
          )
        )}
      </div>
      <div className="mt-8 w-full justify-between flex items-center">
<h2 className="text-[2rem]">All Series</h2>
<span className="text-sm text-secondary-text">6 shows</span>
      </div>

      <div
        className="
          grid gap-8
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          mt-8
        "
      >
        {podcastSeries.map((series) => (
          <PodcastSeriesCard
            key={series.slug}
            title={series.title}
            host={series.host}
            episodesCount={series.episodesCount}
            description={series.description}
            imageUrl={series.imageUrl}
            slug={series.slug}
          />
        ))}
      </div>
    </MaxWidthWrapper>
  );
};
