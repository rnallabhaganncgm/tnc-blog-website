"use client";

import { ArrowLeft, ArrowRight, BookOpen, StickyNote } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";
import { getReadTime, humanizeDate } from "@/lib/utils";
import { Post } from "@/types";
import SectionHeader from "@/components/section-header";

interface Props {
  posts: Post[];
}

export default function PressReleaseSwiper({ posts }: Props) {
  return (
    <div className="mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-8">
        <SectionHeader title="Releases" subTitle="Press Release" />

        <Button
          variant="outline"
          className="flex items-center gap-2 px-3 py-2 text-sm"
        >
          More articles <StickyNote />
        </Button>
      </div>
      <div className="flex flex-col gap-4 sm:hidden">
        {posts.map((post) => (
          <div
            key={post.ID}
            className="flex items-center gap-4 border rounded-xl p-2"
          >
            <div className="flex-1">
              <Link
                href={post.slug}
                className="font-semibold text-base leading-tight hover:text-primary line-clamp-2"
              >
                {post.post_title}
              </Link>
              <div className="flex items-center text-xs text-muted-foreground mt-2 gap-2">
                <span>{humanizeDate(post.post_date)}</span>
                <span>•</span>
                <span>{getReadTime(post.post_content)}</span>
              </div>
            </div>
            <div className="relative w-38 h-22 flex-shrink-0">
              <Image
                src={post.thumbnail_url || "/placeholder.png"}
                alt={post.post_title}
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="relative hidden sm:block">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-8 z-10 flex items-center justify-center p-3 rounded-full border border-foreground">
          <Button
            id="prevBtn"
            size="icon"
            className="bg-foreground rounded-full shadow-lg disabled:opacity-50"
          >
            <ArrowLeft className="h-6 w-6 text-background" />
          </Button>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 -mr-8 z-10 flex items-center justify-center p-3 rounded-full border border-foreground">
          <Button
            id="nextBtn"
            size="icon"
            className="bg-foreground rounded-full shadow-lg disabled:opacity-50"
          >
            <ArrowRight className="h-6 w-6 text-background" />
          </Button>
        </div>
        <div className="w-[90%] mx-auto">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            navigation={{ prevEl: "#prevBtn", nextEl: "#nextBtn" }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {posts.map((post) => (
              <SwiperSlide key={post.ID}>
                <div className="w-full">
                  <div className="relative w-full h-48">
                    <Image
                      src={post.thumbnail_url || "/placeholder.png"}
                      alt={post.post_title}
                      fill
                      className="object-cover rounded-2xl"
                    />
                  </div>
                  <div className="mt-3">
                    <Link
                      href={post.slug}
                      className="font-semibold text-foreground text-lg leading-tight hover:text-primary line-clamp-2"
                    >
                      {post.post_title}
                    </Link>
                    <div className="flex items-center text-sm text-muted-foreground mt-2 gap-2">
                      <span>{humanizeDate(post.post_date)}</span>
                      <span>•</span>
                      <span>{getReadTime(post.post_content)}</span>

                      <div className="flex items-center ml-auto gap-2">
                        <BookOpen className="h-4 w-4 text-[#717171]" />
                        <span>Read</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
