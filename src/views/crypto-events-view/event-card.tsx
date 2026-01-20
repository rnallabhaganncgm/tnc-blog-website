import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface EventCardProps {
  viewType?: "grid" | "list";
  eventName?: string;
  location?: string;
  eventType?: string;
  dateRange?: string;
  imageSrc?: string;
}

const EventCard = ({
  viewType = "grid",
  eventName = "",
  location = "",
  eventType = "",
  dateRange = "",
  imageSrc = "",
}: EventCardProps) => {

  /* ================= GRID VIEW ================= */
  if (viewType === "grid") {
    return (
      <Card className="w-full overflow-hidden border bg-background p-3">
        <div className="relative h-64 w-full">
          <Image
            src={imageSrc}
            alt={eventName}
            fill
            className="object-cover rounded-xl"
          />

          <Badge className="absolute top-4 right-4 bg-background text-black px-4 py-1.5 rounded-full">
            {dateRange}
          </Badge>
        </div>

        <CardContent className="p-0 mt-3">
          <div className="flex justify-between">
            <div>
              <h4 className="text-base font-normal">{eventName}</h4>
              <p className="text-[#000000B2] text-lg">{location}</p>
            </div>
            <span className="text-base">{eventType}</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  /* ================= LIST VIEW ================= */
  return (
    <div className="grid grid-cols-[1fr_200px_200px] items-center px-6 py-5 border-b">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 relative rounded-lg overflow-hidden">
          <Image
            src={imageSrc}
            alt={eventName}
            fill
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-medium">{eventName}</p>
          <p className="text-xs text-muted-foreground">{location}</p>
        </div>
      </div>

      <div className="text-sm">{eventType}</div>
      <div className="text-sm">{dateRange}</div>
    </div>
  );
};

export default EventCard;
