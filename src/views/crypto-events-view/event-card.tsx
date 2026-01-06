import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface EventCardProps {
  title?: string;
  subtitle?: string;
  eventName?: string;
  eventType?: string;
  location?: string;
  dateRange?: string;
  imageSrc?: string;
}

const EventCard = ({
  title = "Cybersecurity",
  subtitle = "Cutting-edge on-chain security technology",
  eventName = "Ethereum NYC",
  eventType = "Conference",
  location = "Dubai, UAE",
  dateRange = "12—14 March 2025",
  imageSrc = "/assets/event.png",
}: EventCardProps) => {
  return (
    <Card className="w-full max-w-2xl overflow-hidden border-[#00000033] bg-background p-3 gap-3">
      
      {/* ================= IMAGE SECTION ================= */}
      <div className="relative h-70 w-full">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover rounded-xl"
          priority
        />

        {/* Date Badge */}
        <Badge
          variant="secondary"
          className="absolute top-4 right-4 bg-background text-foreground font-medium px-4 py-1.5 rounded-full"
        >
          {dateRange}
        </Badge>
      </div>

      {/* ================= CONTENT (UNCHANGED) ================= */}
      <CardContent className="p-0 mt-0">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h4 className="text-base font-normal text-foreground">
              {eventName}
            </h4>
            <p className="text-[#000000B2] text-lg">
              {location}
            </p>
          </div>
          <span className="text-foreground text-base">
            {eventType}
          </span>
        </div>

        
      </CardContent>
    </Card>
  );
};

export default EventCard;
