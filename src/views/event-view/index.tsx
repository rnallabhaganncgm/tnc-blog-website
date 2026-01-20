import { GoPeople } from "react-icons/go";
import { CiCalendar, CiLocationOn } from "react-icons/ci";
import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/components/ui/avatar";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { BsDot } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import EventDetailsGrid from "./event-details-grid";
import EventHighlightsGrid from "./event-hightlights";
import RelatedEventsGrid from "./related-event";


export const EventView = () => {
    const tags = [
        "Blockchain Conference",
        "Web3 Meetup",
        "Ethereum Summit",
    ];

    const hashtags = [
        "Blockchain",
        "Web3",
        "Ethereum",
        "Crypto",
    ];
    const highlights = [
        "Workshops",
        "Keynotes",
        "Networking",
        "Expo Zone",
    ];
    return (
        <>
            <MaxWidthWrapper className="my-10">
                <div className="flex w-full items-center justify-between h-12">

                    {/* Left */}
                    <div className="flex items-center gap-2">
                        <Avatar className="w-9 h-9">
                            <AvatarImage
                                src="/assets/eth-avatar.png"
                                alt="Ethereum Foundation"
                            />
                            <AvatarFallback>EF</AvatarFallback>
                        </Avatar>

                        <div className="flex flex-col gap-0.5">
                            <span className="font-medium">Presented by</span>
                            <span className="text-xs">Ethereum Foundation</span>
                        </div>
                    </div>

                    {/* Right */}
                    <span className="flex items-center gap-1 text-sm text-secondary-text">
                        <GoPeople size={16} />
                        85 Going
                    </span>
                </div>

                <h1 className="text-foreground tracking-[-0.09375rem] text-6xl mt-10">Ethereum NYC 2025</h1>
                <div className="w-33 h-[0.44344rem] bg-primary mt-3 mb-6"></div>
                <h2 className="text-secondary-text text-2xl/[2rem] ">Global Blockchain & Web3 Conference</h2>
                <div className="flex flex-wrap gap-2 items-center text-secondary-text mt-6">
                    <span className="flex items-center gap-1 text-sm">
                        <CiCalendar size={16} />
                        12–14 March 2025
                    </span>
                    <BsDot size={16} />
                    <span className="flex items-center gap-1 text-sm">
                        <CiLocationOn size={16} />
                        Dubai, UAE
                    </span>

                </div>
                <div className="flex flex-wrap gap-2 text-secondary-text items-center mt-6 text-xs/[1rem]">
                    {hashtags.map((hashtag, index) => (
                        <span
                            key={index}
                            className="border border-border rounded-full py-1 px-3"
                        >
                            #{hashtag}
                        </span>
                    ))}
                </div>
                <div className="w-full max-w-sm flex mt-5 gap-5">
                    <Button
                        variant="default"
                        size="lg"
                        className="bg-foreground flex-1 rounded-lg h-9 text-sm/tight"
                    >
                        Register
                    </Button>

                    <Button
                        variant="outline"
                        size="lg"
                        className="flex-1 rounded-lg h-9 text-sm/tight"
                    >
                        Share
                    </Button>
                </div>



                {/* Tags */}
                <div className="flex flex-wrap gap-2 text-secondary-text items-center mt-5 text-sm/tight">
                    {tags.map((tag, index) => (
                        <span
                            key={index}
                            className="border border-border rounded-full py-2 px-4"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </MaxWidthWrapper>
            <Separator className="w-full bg-[#EDEDED]" />
            <MaxWidthWrapper className="my-10" >
                <h2 className="uppercase text-xs/[1rem] text-[#999999] tracking-[0.075rem]">About Event</h2>
                <h3 className="text-4xl/[2.8125rem] tracking-tighter text-foreground mt-4 ">Join the future of decentralized technology</h3>
                <p className="text-secondary-text text-[1.125rem]/[2.0625rem] mt-10 ">
                    Ethereum NYC 2025 brings together developers, founders, and protocol researchers shaping the future of decentralized technology.

                    Explore cutting-edge innovations, network with industry leaders, and participate in hands-on workshops over three action-packed days in the heart of New York City.
                </p>

                <h2 className="uppercase text-xs/[1rem] text-[#999999] tracking-[0.075rem] mt-15">Highlights</h2>

                <div className="flex flex-wrap gap-2 text-foreground mt-5">
                    {highlights.map((highlight, index) => (
                        <span
                            key={index}
                            className="flex items-center gap-1 text-[1.125rem]/[1.75rem]"
                        >
                            {highlight}
                            {index !== highlights.length - 1 && (
                                <BsDot size={16} className="text-primary" />
                            )}
                        </span>
                    ))}
                </div>


            </MaxWidthWrapper>
            <Separator className="w-full bg-[#EDEDED]" />
            <MaxWidthWrapper className="my-10" >
                <EventDetailsGrid
                    dateTime="12 March, 10:00 AM → 14 March, 5:00 PM"
                    venue="Dubai World Trade Centre, Sheikh Zayed Road, Dubai"
                    hostedBy="Ethereum Foundation"
                    eventType="In-Person / Hybrid"
                    contactEmail="events@ethereumnyc.org"
                />

            </MaxWidthWrapper>
            <Separator className="w-full bg-[#EDEDED]" />
            <MaxWidthWrapper className="my-10" >
                <EventHighlightsGrid
                    speakersCount="50+"
                    workshopsCount="20+"
                    attendeesCount="3000+"
                    networkingTitle="Included"
                    networkingDesc="Investor Networking"
                    expoTitle="Available"
                    expoDesc="Expo Zone & Product Demos"
                    certificationTitle="Offered"
                    certificationDesc="Certification Workshops"
                />

            </MaxWidthWrapper>
            <Separator className="w-full bg-[#EDEDED]" />

            <MaxWidthWrapper className="my-16">
            {/* LOCATION */}
            <div className="mb-10">
                <h2 className="uppercase text-xs text-primary tracking-[0.12rem]">
                Location
                </h2>
                <h3 className="text-4xl font-medium mt-2">Venue</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* LEFT – MAP PLACEHOLDER */}
                <div className="rounded-2xl border border-[#E5F4FF] bg-[#EEF9F9] h-[320px] flex items-center justify-center">
                <CiLocationOn size={48} className="text-primary" />
                </div>

                {/* RIGHT – VENUE DETAILS */}
                <div className="rounded-2xl border border-[#E5F4FF] p-6">
                <div className="flex items-start gap-3">
                    <CiLocationOn size={20} className="text-primary mt-1" />
                    <div>
                    <h4 className="text-lg font-medium">
                        Dubai World Trade Centre
                    </h4>
                    <p className="text-sm text-secondary-text mt-1">
                        Sheikh Zayed Road, Dubai, UAE
                    </p>
                    </div>
                </div>

                <Separator className="my-6" />

                <div>
                    <h5 className="text-sm font-medium mb-2">Getting there</h5>
                    <p className="text-sm text-secondary-text leading-relaxed">
                    Located in the heart of Dubai with easy access to metro and major highways.
                    </p>

                    <p className="text-sm text-secondary-text mt-4">
                    Nearby hotels: Sheraton Grand, Conrad Dubai, Novotel WTC
                    </p>
                </div>

                <Button
                    variant="outline"
                    className="mt-8 w-full rounded-full flex items-center gap-2"
                >
                    <CiLocationOn size={16} />
                    Get Directions
                </Button>
                </div>
            </div>
            </MaxWidthWrapper>

            <Separator className="w-full bg-[#EDEDED]" />

            <MaxWidthWrapper className="my-10" >
                <RelatedEventsGrid
                    events={[
                        {
                            image: "/assets/event.png",
                            title: "Web3 Asia Summit 2025",
                            date: "May 8–10, 2025",
                            location: "Singapore",
                            href: "/events/web3-asia-summit-2025",
                        },
                        {
                            image: "/assets/event.png",
                            title: "Crypto Security Expo 2025",
                            date: "June 20–22, 2025",
                            location: "London, UK",
                            href: "/events/crypto-security-expo-2025",
                        },
                        {
                            image: "/assets/event.png",
                            title: "DeFi Future Conference 2025",
                            date: "July 15–17, 2025",
                            location: "New York, USA",
                            href: "/events/defi-future-conference-2025",
                        },
                    ]}
                />
            </MaxWidthWrapper>




        </>
    );
};
