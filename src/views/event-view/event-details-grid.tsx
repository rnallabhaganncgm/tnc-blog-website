import {
    Card,
    CardContent,
} from "@/components/ui/card";
import {
    Calendar,
    MapPin,
    Building2,
    Monitor,
    Mail,
} from "lucide-react";

interface EventDetailsGridProps {
    dateTime: string;
    venue: string;
    hostedBy: string;
    eventType: string;
    contactEmail: string;
}

const EventDetailsGrid = ({
    dateTime,
    venue,
    hostedBy,
    eventType,
    contactEmail,
}: EventDetailsGridProps) => {
    return (
        <div className="">
            <h2 className="uppercase text-xs/[1rem] text-primary tracking-[0.075rem]">Details</h2>
            <h3 className="text-base/normal  text-foreground mt-4 ">Event Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

                {/* Date & Time */}
                <Card className="rounded-2xl">
                    <CardContent className="p-6 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            <Calendar className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Date & Time
                            </p>
                            <p className="font-medium text-base">
                                {dateTime}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Venue */}
                <Card className="rounded-2xl">
                    <CardContent className="p-6 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Venue
                            </p>
                            <p className="font-medium text-base">
                                {venue}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Hosted By */}
                <Card className="rounded-2xl">
                    <CardContent className="p-6 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            <Building2 className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Hosted By
                            </p>
                            <p className="font-medium text-base">
                                {hostedBy}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Event Type */}
                <Card className="rounded-2xl">
                    <CardContent className="p-6 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            <Monitor className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Event Type
                            </p>
                            <p className="font-medium text-base">
                                {eventType}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Contact — full width */}
                <Card className="rounded-2xl md:col-span-2">
                    <CardContent className="p-6 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            <Mail className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Contact
                            </p>
                            <p className="font-medium text-base">
                                {contactEmail}
                            </p>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
};

export default EventDetailsGrid;
