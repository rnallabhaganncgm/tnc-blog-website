import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

interface Episode {
  id: string;
  title: string;
  duration: string;
  image: string;
}

const episodes: Episode[] = [
  {
    id: "1",
    title: "Altcoin Season Indicators: What to Watch For",
    duration: "35:50",
    image: "/assets/podcast-thumb.jpg",
  },
];

export const MoreEpisodesCard = () => {
  return (
    <div className="bg-card border rounded-2xl p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">More Episodes</h2>
        <Button variant="ghost" asChild>
          <Link href="/podcast">View All</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {episodes.map((episode) => (
          <Link
            key={episode.id}
            href={`/podcast/${episode.id}`}
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-colors"
          >
            <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={episode.image}
                alt={episode.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-lg leading-tight">
                {episode.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{episode.duration}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
