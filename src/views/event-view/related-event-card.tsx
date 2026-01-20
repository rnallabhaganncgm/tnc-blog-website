import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

interface RelatedEventCardProps {
  image: string;
  title: string;
  date: string;
  location: string;
  href: string;
}

const RelatedEventCard = ({
  image,
  title,
  date,
  location,
  href,
}: RelatedEventCardProps) => {
  return (
    <Card className="overflow-hidden rounded-2xl bg-background border-border p-0 m-0 gap-0">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <CardContent className="p-6 space-y-4">
        <h3 className="text-base/tight font-normal">
          {title}
        </h3>

        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            {date}
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            {location}
          </div>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline"
        >
          Learn More
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
};

export default RelatedEventCard;
