"use client";

import React, { useState } from "react";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Separator } from "@/components/ui/separator";
import { BsCalendar4Event, BsPerson } from "react-icons/bs";
import Image from "next/image";
import EventFilterSelector from "./event-filter-selector";
import { Button } from "@/components/ui/button";
import EventCard from "./event-card";

/* =========================
   SELECT OPTIONS
========================= */

const eventTypeOptions = [
    { label: "Online", value: "on" },
    { label: "Offline", value: "off" },
    { label: "Hybrid", value: "hy" },
];

const cityOptions = [
    { label: "Chennai", value: "chennai" },
    { label: "Bangalore", value: "bangalore" },
];

const categoryOptions = [
    { label: "Ethereum", value: "eth" },
    { label: "Bitcoin", value: "btc" },
];

const dateOptions = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "week" },
    { label: "This Month", value: "month" },
    { label: "Next Month", value: "next-month" },
];

/* =========================
   POPULAR FILTER CONFIG
   (add 10 here, UI auto updates)
========================= */

const popularFilters = [
    {
        label: "Ethereum",
        value: "eth",
        target: "category",
    },
    {
        label: "Next Month",
        value: "next-month",
        target: "date",
    },
    {
        label: "Popular",
        value: "popular",
        target: "tag",
    },
] as const;

type PopularFilter = (typeof popularFilters)[number];

/* =========================
   COMPONENT
========================= */

export const CryptoEventsView = () => {
    const [eventType, setEventType] = useState("");
    const [city, setCity] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [activePopular, setActivePopular] = useState("");
    const events = Array.from({ length: 6 });

    const handlePopularClick = (filter: PopularFilter) => {
        setActivePopular(filter.value);

        if (filter.target === "category") {
            setCategory(filter.value);
            setDate("");
        }

        if (filter.target === "date") {
            setDate(filter.value);
            setCategory("");
        }
    };

    return (
        <MaxWidthWrapper className="my-5">
            {/* ================= HEADER ================= */}
            <div className="w-full flex flex-col md:flex-row justify-between gap-4">
                <div className="w-full max-w-lg">
                    <h1 className="text-[1.75rem] font-medium mb-2 mt-10">Crypto Events</h1>

                    <div className="flex gap-[1.19rem]">
                        <span className="text-base flex items-center gap-1">
                            <BsCalendar4Event className="mr-1" />
                            245 Events
                        </span>
                        <span className="text-base flex items-center gap-1">
                            <BsPerson className="mr-1" />
                            12.K People
                        </span>
                    </div>

                    <Separator className="w-full bg-[#00000029] my-6" />

                    <p className="text-xs text-muted-foreground mb-12 font-normal">
                        Step into the epicenter of crypto culture from high-energy Ethereum & Solana hackathons to game-changing Bitcoin and DeFi summits. Uncover the latest in zk proofs, layer-2 breakthroughs, and Web3 innovations, all while networking with the visionaries shaping tomorrow’s digital world
                    </p>
                </div>

                <Image
                    src="/assets/label.png"
                    alt="label"
                    width={400}
                    height={300}
                    className="h-[14.5rem] w-[21.8rem]"
                />
            </div>

            {/* ================= SELECT FILTERS ================= */}
            <div>
                <h1 className="text-foreground text-xl font-semibold">
                    Explore Upcoming Events
                </h1>

                <div className="gap-3.5 mt-5 flex flex-wrap">
                    <EventFilterSelector
                        value={eventType}
                        onChange={setEventType}
                        options={eventTypeOptions}
                        placeholder="Event Type"
                    />

                    <EventFilterSelector
                        value={city}
                        onChange={setCity}
                        options={cityOptions}
                        placeholder="City"
                    />

                    <EventFilterSelector
                        value={category}
                        onChange={setCategory}
                        options={categoryOptions}
                        placeholder="Category"
                    />

                    <EventFilterSelector
                        value={date}
                        onChange={setDate}
                        options={dateOptions}
                        placeholder="Date"
                    />
                </div>
            </div>

            {/* ================= POPULAR FILTER BUTTONS ================= */}
            <div className="mt-8 mb-16">
                <h2 className="text-sm font-semibold">Popular Filters</h2>

                <div className="gap-3.5 mt-5 flex flex-wrap">
                    {popularFilters.map((filter) => {
                        const isActive = activePopular === filter.value;

                        return (
                            <Button
                                key={filter.value}
                                variant="outline"
                                size="sm"
                                onClick={() => handlePopularClick(filter)}
                                className={`
                  text-[0.82638rem]
                  rounded-[0.53125rem]
                  py-[0.35419rem] px-[0.70831rem]
                  font-normal
                  border-[0.944px]
                  transition
                  ${isActive
                                        ? "bg-black text-white border-black"
                                        : "border-[#00000033]"
                                    }
                `}
                            >
                                {filter.label}
                            </Button>
                        );
                    })}
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((_, index) => (
                    <EventCard key={index} />
                ))}
            </div>
        </MaxWidthWrapper>
    );
};
