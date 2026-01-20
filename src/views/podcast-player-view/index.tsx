import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Share2, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "./audio-player";
import { NewsletterCard } from "./newsletter-card";
import { RatingCard } from "./rating-card";
import { MoreEpisodesCard } from "./more-episodes-card";
import { TimestampsSection } from "./timestamps-section";
import { EpisodeNotesSection } from "./episode-notes-section";
import { HostsGuestsSection } from "./hosts-guests-section";
import { EpisodeNavigation } from "./episode-navigation";
import Link from "next/link";

export const PodcastPlayerView = () => {
  return (
    <MaxWidthWrapper className="py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
        {/* Left Column - Main Content */}
        <div className="space-y-6">
          {/* Back to Series */}
          <Button variant="ghost" size="sm" asChild className="gap-2 -ml-2">
            <Link href="/podcast">
              <ChevronLeft className="h-4 w-4" />
              Back to Series
            </Link>
          </Button>

          {/* Series and Episode Header */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-primary font-medium">The Breakdown</span>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground">Episode 342</span>
          </div>

          {/* Episode Title */}
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            Bitcoin ETF Approval: What It Means for Institutional Adoption
          </h1>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>November 12, 2024</span>
            <span>•</span>
            <span>42:15</span>
            <span>•</span>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-secondary rounded-full text-xs">
                Bitcoin ETF
              </span>
              <span className="px-3 py-1 bg-secondary rounded-full text-xs">
                SEC Approval
              </span>
              <span className="px-3 py-1 bg-secondary rounded-full text-xs">
                Institutional Adoption
              </span>
            </div>
          </div>

          {/* Share Button */}
          <Button variant="outline" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share Episode
          </Button>

          {/* Audio Player */}
          <AudioPlayer audioSrc="/assets/podcast.mp3" />

          {/* About This Episode */}
          <div className="space-y-6 mt-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">About This Episode</h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  In this episode, we break down the SEC&apos;s historic approval
                  of spot Bitcoin ETFs and analyze the implications for
                  institutional investors, retail traders, and the broader
                  crypto market. We examine the approval process, key players
                  involved, and what this milestone means for mainstream crypto
                  acceptance.
                </p>

                <p>
                  With over $4 billion in first-week trading volume, these ETFs
                  represent a watershed moment for cryptocurrency legitimacy. We
                  discuss the regulatory landscape, these ETFs compare to
                  existing custody solutions, and how this compares to
                  Bitcoin&apos;s evolution in traditional finance.
                </p>

                <p>
                  Join us as we explore both the opportunities and challenges
                  this creates for the crypto ecosystem, from potential price
                  impacts to regulatory precedents for other digital assets.
                </p>
              </div>
            </div>

            {/* Topics Covered */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Topics Covered</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm">
                  Bitcoin ETF
                </span>
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm">
                  SEC Approval
                </span>
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm">
                  Institutional Adoption
                </span>
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm">
                  Regulation
                </span>
              </div>
            </div>
          </div>

          {/* Timestamps Section */}
          <TimestampsSection />

          {/* Episode Notes Section */}
          <EpisodeNotesSection />

          {/* Hosts & Guests Section */}
          <HostsGuestsSection />
        </div>

        {/* Right Column - Sidebar Cards */}
        <div className="space-y-6">
          <NewsletterCard />
          <RatingCard />
          <MoreEpisodesCard />
        </div>
      </div>

      {/* Full-width Footer Navigation */}
      <EpisodeNavigation />
    </MaxWidthWrapper>
  );
};
