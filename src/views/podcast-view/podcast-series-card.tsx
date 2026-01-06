"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

interface PodcastSeriesCardProps {
  title: string;
  host: string;
  episodesCount: number;
  description: string;
  imageUrl: string;
  slug: string;
}

export function PodcastSeriesCard({
  title,
  host,
  episodesCount,
  description,
  imageUrl,
  slug,
}: PodcastSeriesCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Link href={`/podcast/${slug}`}>
      <div
        className="
          group
          h-[38.62031rem]
          flex flex-col
          overflow-hidden
          rounded-3xl
          transition-all duration-300
          hover:scale-[1.02]
          cursor-pointer
        "
        style={{
          background: isDark
            ? "linear-gradient(180deg, #0A0A0A 0%, #111111 100%)"
            : "linear-gradient(180deg, #F8F9FB 0%, #FFFFFF 100%)",
          boxShadow: isDark
            ? "0 20px 40px -10px rgba(0,0,0,0.6)"
            : "0 20px 40px -10px rgba(0,0,0,0.15)",
        }}
      >
        {/* IMAGE (TOP) */}
        <div className="relative w-full h-[55%] overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* CONTENT (BOTTOM) */}
        <div
          className="
            flex-1
            px-8 py-10
            flex flex-col
            text-left
          "
          style={{
            background: isDark ? "#0E0E0E" : "#FFFFFF",
          }}
        >
          {/* Title */}
          <h2 className="text-3xl font-semibold text-foreground mb-2">
            {title}
          </h2>

          {/* Host */}
          <p className="text-secondary-text text-base mb-4">
            {host}
          </p>

          {/* Episodes badge */}
          <span
            className="w-fit px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            style={{
              background: isDark ? "rgba(56,189,248,0.15)" : "#E6F6FD",
              color: isDark ? "#38BDF8" : "#0284C7",
            }}
          >
            {episodesCount} Episodes
          </span>

          {/* Description */}
          <p className="text-secondary-text text-base leading-relaxed mb-10">
            {description}
          </p>

          {/* CTA */}
          <div className="mt-auto flex justify-center">
            <span className="text-primary text-lg font-medium hover:underline">
              Listen
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
