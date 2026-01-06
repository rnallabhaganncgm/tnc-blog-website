"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

// Types
interface PodcastCardProps {
  title: string;
  description: string;
  date: string;
  duration: string;
  imageUrl: string;
  slug: string;
  category?: string;
  episodeNumber?: string;
}

export function PodcastCard({
  title,
  date,
  duration,
  imageUrl,
  slug,
  category = "The Breakdown",
  episodeNumber,
}: PodcastCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Link href={`/podcast/${slug}`}>
      <div
        className="
      group
      h-[20rem]
      grid grid-rows-2
      overflow-hidden
      rounded-3xl
      transition-all duration-300
      hover:shadow-2xl hover:scale-[1.02]
      cursor-pointer
      border
      border-border-coin
      
    "
        style={{
          background: isDark
            ? "linear-gradient(180deg, #0A0A0A 0%, #111111 100%)"
            : "linear-gradient(180deg, #F8F9FB 0%, #FFFFFF 100%)",
          boxShadow: isDark
            ? "0 10px 30px -5px rgba(0, 0, 0, 0.5)"
            : "0 10px 30px -5px rgba(0, 0, 0, 0.15)",
        }}
      >
        {/* IMAGE — 50% */}
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Duration Badge */}
          <div className="absolute top-3 right-3">
            <div
              className="px-2 py-1 rounded-full text-xs backdrop-blur-md"
              style={{ background: "#000000B2", color: "#FFFFFF" }}
            >
              {duration}
            </div>
          </div>
        </div>

        {/* CONTENT — 50% */}
        <div className="p-6 pt-7 flex flex-col justify-between gap-3  ">
          {/* Category */}
          <span
            className="inline-block w-fit px-3 py-1 rounded-full text-xs font-medium "
            style={{
              background: isDark ? "rgba(147,197,253,0.15)" : "#F8F9FB",
              color: isDark ? "#93C5FD" : "#3B82F6",
            }}
          >
            {category}
          </span>

          {/* Title (2 lines max) */}
          <h3 className="text-sm font-bold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-secondary-text">
            {episodeNumber && <span>Episode {episodeNumber}</span>}
            <span className="ml-auto">{date}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
