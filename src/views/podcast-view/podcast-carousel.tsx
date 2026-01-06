"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useTheme } from "next-themes";

interface Podcast {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  slug: string;
  category: string;
}

interface PodcastCarouselProps {
  podcasts: Podcast[];
}

export function PodcastCarousel({ podcasts }: PodcastCarouselProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className="w-full mb-12 relative group">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
          renderBullet: function (_index, className) {
            return (
              '<span class="' +
              className +
              ' transition-all duration-300 h-2 "></span>'
            );
          },
        }}
        navigation={{
          nextEl: "#feature-next-btn",
          prevEl: "#feature-prev-btn",
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="w-full"
      >
        {podcasts.map((podcast) => (
          <SwiperSlide key={podcast.id}>
            <div
              className="w-full p-6 md:p-12 pb-0 md:pb-20 flex flex-col md:flex-row gap-8 md:gap-12 items-center relative rounded-2xl border border-border "
              style={{
                background: isDark
                  ? "linear-gradient(180deg, #0A0A0A 0%, #111111 100%)"
                  : "linear-gradient(180deg, #F8F9FB 0%, #FFFFFF 100%)",
                boxShadow: isDark
                  ? "0 10px 15px -3px rgba(0, 0, 0, 0.7), 0 4px 6px -4px rgba(0, 0, 0, 0.7)"
                  : "0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)",
              }}
            >
              {/* Image Section */}
              <div className="w-full h-full md:w-2xs md:h-2xs aspect-square relative shrink-0">
                <Image
                  src={podcast.imageUrl}
                  alt={podcast.title}
                  fill
                  className="object-cover rounded-xl shadow-md"
                />
              </div>

              {/* Content Section */}
              <div className="w-full md:w-2/3 flex flex-col justify-center text-left">
                <span className="text-muted-foreground uppercase text-sm mb-4">
                  {podcast.category}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                  {podcast.title}
                </h2>
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4">
                  {podcast.subtitle}
                </h3>
                <p className="text-secondary-text text-base mb-6 leading-relaxed max-w-2xl">
                  {podcast.description}
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button
                    variant="default"
                    className="bg-foreground text-background rounded-xl px-8 py-2 text-sm"
                  >
                    Listen Now
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-xl px-8 py-2 text-sm border-border hover:bg-accent hover:text-accent-foreground"
                  >
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation & Pagination Wrapper - Positioned Inside Card */}
      <div className=" absolute bottom-3 md:bottom-5 left-0 w-full z-10 flex items-center justify-between px-6 md:px-10 pointer-events-none">
        {/* Centered Pagination */}
        <div className="absolute left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <div
            className="
    custom-pagination !w-auto flex gap-2

    [&>.swiper-pagination-bullet]:w-2
    [&>.swiper-pagination-bullet]:h-2
    [&>.swiper-pagination-bullet]:rounded-full
    [&>.swiper-pagination-bullet]:transition-all

    [&>.swiper-pagination-bullet]:bg-muted-foreground/40
    dark:[&>.swiper-pagination-bullet]:bg-white
    dark:[&>.swiper-pagination-bullet]:ring-1
    dark:[&>.swiper-pagination-bullet]:ring-gray-300

    [&>.swiper-pagination-bullet-active]:!w-8
    [&>.swiper-pagination-bullet-active]:!rounded-full
    [&>.swiper-pagination-bullet-active]:!bg-primary
    dark:[&>.swiper-pagination-bullet-active]:!ring-0
  "
          ></div>
        </div>

        {/* Right Aligned Navigation */}
        <div className="ml-auto flex gap-3 pointer-events-auto">
          <Button
            id="feature-prev-btn"
            variant="outline"
            size="icon"
            className="rounded-full w-12 h-12 border-border hover:border-foreground transition-colors bg-background"
          >
            <ChevronLeft className="size-6 text-foreground" />
          </Button>
          <Button
            id="feature-next-btn"
            variant="outline"
            size="icon"
            className="rounded-full w-12 h-12 border-border hover:border-foreground transition-colors bg-background"
          >
            <ChevronRight className="size-6 text-foreground" />
          </Button>
        </div>
      </div>
    </div>
  );
}
