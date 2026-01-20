"use client";

import Image from "next/image";
import { X } from "lucide-react";

export default function TrendingBanner() {
  return (
    <div className="w-full py-6">
      <div className="relative mx-auto max-w-7xl px-4">
        {/* LG IMAGE OVERLAY */}
        <div
          className="
            absolute
            top-1/2
            left-10
            -translate-y-1/2
            hidden
            lg:block
            w-[300px]
            h-[200px]
            z-22
          "
        >
          <Image
            src="/assets/trending-post.png"
            alt="Trending"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* BANNER */}
        <div
          className="
            relative
            flex
            items-center
            bg-gradient-to-r
            from-[#111214]
            via-[#1a1c1f]
            to-[#2a2d32]
            h-[92px]
            md:h-[100px]
            lg:h-[160px]
            pl-4
            md:pl-8
            lg:pl-[170px]
          "
        >
          {/* IMAGE (MOBILE + MD) */}
          <div
            className="
              relative
              flex-shrink-0
              w-[72px]
              h-[72px]
              mr-4
              md:w-[120px]
              md:h-[100px]
              md:ml-2
              lg:hidden
            "
          >
            <Image
              src="/assets/trending-post.png"
              alt="Trending"
              fill
              className="object-cover rounded-md"
            />
          </div>

          {/* CONTENT */}
          <div className="flex-1 pr-4 lg:ml-44">
            <p className="text-teal-400 text-xs md:text-sm font-medium">
              Trending News
            </p>
            <div className="mt-1 h-[2px] w-28 bg-teal-400 rounded-full" />

            <p className="mt-6 text-white text-xs md:text-sm lg:text-lg leading-snug line-clamp-2">
              JUST IN:&nbsp;
              <span className="font-light">
                President-elect Donald Trump to meet with Coinbase CEO Brian <br></br>
                Armstrong.
              </span>
            </p>
          </div>

          {/* ETH ICON */}
          <div className="hidden sm:flex items-center pr-6 lg:mt-8 md:w-26 md:mt-6 lg:w-42">
            <Image
              src="/assets/ethereum.png"
              alt="Ethereum"
              width={140}
              height={38}
              className="opacity-80"
            />
          </div>

          {/* CLOSE */}
          <button className="absolute right-3 top-3 text-gray-400 hover:text-white">
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
