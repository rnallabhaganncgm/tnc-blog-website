import { Card, CardContent } from "@/components/ui/card";
import {
  Mic,
  Award,
  Users,
  Handshake,
  Box,
  GraduationCap,
} from "lucide-react";

interface EventHighlightsGridProps {
  speakersCount: string;
  workshopsCount: string;
  attendeesCount: string;

  networkingTitle: string;
  networkingDesc: string;

  expoTitle: string;
  expoDesc: string;

  certificationTitle: string;
  certificationDesc: string;
}

const EventHighlightsGrid = ({
  speakersCount,
  workshopsCount,
  attendeesCount,
  networkingTitle,
  networkingDesc,
  expoTitle,
  expoDesc,
  certificationTitle,
  certificationDesc,
}: EventHighlightsGridProps) => {
  return (
    <div className="mt-16">
      <p className="uppercase text-xs/[1rem] text-primary tracking-[0.075rem]">
        Why Attend
      </p>

      <h2 className="text-base/normal  text-foreground mt-4">
        Event Highlights
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        
        {/* Speakers */}
        <Card className="rounded-2xl bg-[linear-gradient(135deg,#EFF6FF_0%,#FAF5FF_100%)] dark:bg-[linear-gradient(135deg,#14191f_0%,#0d0b0f_100%)]">
          <CardContent className="p-6 space-y-3">
            <Mic className="h-6 w-6 text-primary" />
            <p className="text-2xl text-foreground">{speakersCount}</p>
            <p className="text-sm text-muted-foreground">
              Global Speakers
            </p>
          </CardContent>
        </Card>

        {/* Workshops */}
        <Card className="rounded-2xl bg-[linear-gradient(135deg,#EFF6FF_0%,#FAF5FF_100%)] dark:bg-[linear-gradient(135deg,#14191f_0%,#0d0b0f_100%)]">
          <CardContent className="p-6 space-y-3">
            <Award className="h-6 w-6 text-primary" />
            <p className="text-2xl text-foreground">{workshopsCount}</p>
            <p className="text-sm text-muted-foreground">
              Workshops
            </p>
          </CardContent>
        </Card>

        {/* Attendees */}
        <Card className="rounded-2xl bg-[linear-gradient(135deg,#EFF6FF_0%,#FAF5FF_100%)] dark:bg-[linear-gradient(135deg,#14191f_0%,#0d0b0f_100%)]">
          <CardContent className="p-6 space-y-3">
            <Users className="h-6 w-6 text-primary" />
            <p className="text-2xl text-foreground">{attendeesCount}</p>
            <p className="text-sm text-muted-foreground">
              Attendees
            </p>
          </CardContent>
        </Card>

        {/* Included */}
        <Card className="rounded-2xl bg-[linear-gradient(135deg,#EFF6FF_0%,#FAF5FF_100%)] dark:bg-[linear-gradient(135deg,#14191f_0%,#0d0b0f_100%)]">
          <CardContent className="p-6 space-y-3">
            <Handshake className="h-6 w-6 text-primary" />
            <p className="text-xl text-foreground">{networkingTitle}</p>
            <p className="text-sm text-muted-foreground">
              {networkingDesc}
            </p>
          </CardContent>
        </Card>

        {/* Available */}
        <Card className="rounded-2xl bg-[linear-gradient(135deg,#EFF6FF_0%,#FAF5FF_100%)] dark:bg-[linear-gradient(135deg,#14191f_0%,#0d0b0f_100%)]">
          <CardContent className="p-6 space-y-3">
            <Box className="h-6 w-6 text-primary" />
            <p className="text-xl text-foreground ">{expoTitle}</p>
            <p className="text-sm text-muted-foreground">
              {expoDesc}
            </p>
          </CardContent>
        </Card>

        {/* Offered */}
        <Card className="rounded-2xl bg-[linear-gradient(135deg,#EFF6FF_0%,#FAF5FF_100%)] dark:bg-[linear-gradient(135deg,#14191f_0%,#0d0b0f_100%)]">
          <CardContent className="p-6 space-y-3">
            <GraduationCap className="h-6 w-6 text-primary" />
            <p className="text-xl text-foreground">{certificationTitle}</p>
            <p className="text-sm text-muted-foreground">
              {certificationDesc}
            </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default EventHighlightsGrid;
