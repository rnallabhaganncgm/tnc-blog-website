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
  if (viewType === "grid") {
    return (
      <Card className="w-full overflow-hidden border bg-background p-2">
        <div className="relative h-52 w-full">
          <Image
            src={imageSrc}
            alt={eventName}
            fill
            className="object-cover rounded-lg"
          />

          <Badge className="absolute top-3 right-3 bg-background dark:bg-gray-700 text-black dark:text-white px-3 py-1 text-xs rounded-full">
            {dateRange}
          </Badge>
        </div>
        <CardContent className="p-0 mt-2">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h4 className="text-sm font-normal leading-tight">
                {eventName}
              </h4>
              <p className="text-sm text-[#000000B2] dark:text-white">
                {location}
              </p>
            </div>

            <span className="text-sm whitespace-nowrap">
              {eventType}
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }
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
