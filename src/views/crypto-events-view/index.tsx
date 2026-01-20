"use client";

import React, { useState } from "react";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Separator } from "@/components/ui/separator";
import { BsCalendar4Event, BsPerson } from "react-icons/bs";
import Image from "next/image";
import EventFilterSelector from "./event-filter-selector";
import { Button } from "@/components/ui/button";
import EventCard from "./event-card";
import { FiSearch } from "react-icons/fi";
import { HiOutlineViewGrid, HiOutlineViewList } from "react-icons/hi";

/* =========================
   SELECT OPTIONS
========================= */

const categoryOptions = [
  { label: "Ethereum", value: "eth" },
  { label: "Bitcoin", value: "btc" },
];

const eventTypeOptions = [
  { label: "Online", value: "online" },
  { label: "Offline", value: "offline" },
  { label: "Hybrid", value: "hybrid" },
];

const cityOptions = [
  { label: "Chennai", value: "chennai" },
  { label: "Bangalore", value: "bangalore" },
];

const dateOptions = [
  { label: "Today", value: "today" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "Next Month", value: "next" },
];

/* =========================
   POPULAR FILTERS
========================= */

const popularFilters = [
  { label: "Ethereum", value: "eth", target: "category" },
  { label: "Next Month", value: "next", target: "date" },
  { label: "Popular", value: "popular", target: "tag" },
] as const;

/* =========================
   EVENTS DATA
========================= */

const events = [
  {
    name: "Ethereum NYC",
    location: "Dubai, UAE",
    type: "Conference",
    date: "12–14 March 2025",
    image: "/assets/event.png",
  },
  {
    name: "CryptoSummit Asia 2025",
    location: "Marina Bay Sands, Singapore",
    type: "Conference",
    date: "12–14 March 2025",
    image: "/assets/event.png",
  },
  {
    name: "NFT Vision Fest",
    location: "NFT Vision Fest",
    type: "Conference",
    date: "5–7 June 2025",
    image: "/assets/event.png",
  },
  {
    name: "Web3 Innovators Summit",
    location: "Online",
    type: "Webinar",
    date: "9–11 October 2025",
    image: "/assets/event.png",
  },
  {
    name: "Solana DevCon",
    location: "Lisbon Congress Centre, Portugal",
    type: "Conference",
    date: "21–23 April 2025",
    image: "/assets/event.png",
  },
  {
    name: "Bitcoin Future Forum",
    location: "Messe München, Munich, Germany",
    type: "Conference",
    date: "3–5 December 2025",
    image: "/assets/event.png",
  },
];

/* =========================
   COMPONENT
========================= */

export const CryptoEventsView = () => {
  const [category, setCategory] = useState("");
  const [eventType, setEventType] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [activePopular, setActivePopular] = useState("");
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  const handlePopularClick = (filter: any) => {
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
    <MaxWidthWrapper className="my-10">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between gap-6">
        <div className="max-w-lg">
          <h1 className="text-[1.75rem] font-medium mb-2">
            Crypto Events
          </h1>

          <div className="flex gap-5">
            <span className="flex items-center gap-1">
              <BsCalendar4Event /> 245 Events
            </span>
            <span className="flex items-center gap-1">
              <BsPerson /> 12K People
            </span>
          </div>

          <Separator className="my-6" />

          <p className="text-xs text-muted-foreground">
            Step into the epicenter of crypto culture from high-energy hackathons
            to global blockchain summits.
          </p>
        </div>

        <Image
          src="/assets/label.png"
          alt="label"
          width={360}
          height={260}
        />
      </div>

      {/* ================= EXPLORE + SEARCH ================= */}
      <div className="flex items-center justify-between mt-12">
        <h2 className="text-xl font-semibold">
          Explore Upcoming Events
        </h2>

        <div className="relative w-[18rem]">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events"
            className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm outline-none"
          />
        </div>
      </div>

      {/* ================= FILTER SELECTORS ================= */}
      <div className="flex flex-wrap gap-4 mt-6">
        <EventFilterSelector
          value={category}
          onChange={setCategory}
          options={categoryOptions}
          placeholder="Category"
        />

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
          placeholder="Location"
        />

        <EventFilterSelector
          value={date}
          onChange={setDate}
          options={dateOptions}
          placeholder="Date"
        />
      </div>

      {/* ================= POPULAR FILTERS + VIEW ================= */}
      <div className="flex items-center justify-between mt-8 mb-6">
        <div>
          <h3 className="text-sm font-semibold mb-3">Popular Filters</h3>
          <div className="flex gap-3 flex-wrap">
            {popularFilters.map((filter) => (
              <Button
                key={filter.value}
                variant="outline"
                size="sm"
                onClick={() => handlePopularClick(filter)}
                className={
                  activePopular === filter.value
                    ? "bg-black text-white"
                    : ""
                }
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setViewType("grid")}
            className={`p-2 border rounded-md ${
              viewType === "grid" ? "bg-black text-white" : ""
            }`}
          >
            <HiOutlineViewGrid size={18} />
          </button>

          <button
            onClick={() => setViewType("list")}
            className={`p-2 border rounded-md ${
              viewType === "list" ? "bg-black text-white" : ""
            }`}
          >
            <HiOutlineViewList size={18} />
          </button>
        </div>
      </div>

      {/* ================= EVENTS ================= */}
      {viewType === "grid" ? (
        <div className="grid grid-cols-2 gap-6">
          {events.map((event, index) => (
            <EventCard
              key={index}
              viewType="grid"
              eventName={event.name}
              location={event.location}
              eventType={event.type}
              dateRange={event.date}
              imageSrc={event.image}
            />
          ))}
        </div>
      ) : (
        <div className="border rounded-xl overflow-hidden">
          <div className="grid grid-cols-[1fr_200px_200px] bg-[#D9FFFF] px-6 py-4 text-sm font-medium">
            <span>Event / Location</span>
            <span>Event Type</span>
            <span>Date</span>
          </div>

          {events.map((event, index) => (
            <EventCard
              key={index}
              viewType="list"
              eventName={event.name}
              location={event.location}
              eventType={event.type}
              dateRange={event.date}
              imageSrc={event.image}
            />
          ))}
        </div>
      )}
    </MaxWidthWrapper>
  );
};
