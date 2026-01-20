"use client"

import MaxWidthWrapper from "@/components/max-width-wrapper"
import React from "react"
import { PriceCard } from "./price-card"
import PriceDetails from "./price-details"
import { SwiperCard } from "./swiper-card"
import AllIndicesTable from "./all-indices-table"
import Disclosure from "./disclosure"
import Image from "next/image"

export const Coins = () => {
  return (
    <div className="mt-5">
      <MaxWidthWrapper>
        {/* Top Price Section */}
        <div className="w-full h-full">
          <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-5">
            <div className="order-1">
              <PriceCard />
            </div>

            <div className="order-2">
              <PriceDetails />
            </div>
          </div>
        </div>
      </MaxWidthWrapper>

      {/* Swiper Card Centered */}
      <div className="flex justify-center mt-10">
        <SwiperCard />
      </div>

      {/* Info Section */}
      <MaxWidthWrapper>
        <div className="flex flex-col lg:flex-row flex-1 gap-10 mt-16">
          
          {/* Left Text Block */}
          <div className="order-1 flex-1">
            <h1 className="line-clamp-2 text-3xl font-semibold">
              Explore the Future of Digital Asset Investment with GMCI
            </h1>

            <div className="space-y-[1.38rem] mt-6 text-secondary-text text-base font-normal">
              <p>
                Unlock smarter ways to invest in crypto through GMCI’s expertly curated indices.
                Each index is designed to simplify portfolio management while helping you navigate
                the fast-paced digital economy.
              </p>

              <p>
                Level Up Your Crypto Game with GMCI Indices — Experience the smarter side of crypto
                investing. GMCI brings you a range of thoughtfully designed indices that help you 
                diversify with confidence and stay ahead of market trends.
              </p>

              <p>
                Why GMCI? Built by experts, GMCI Indices decode the complexity of digital assets 
                into clear, actionable insights. From the all-encompassing GMCI 30 to the specialized 
                GMCI DeFi, every index delivers precision, clarity, and reliable performance tracking.
              </p>
              <h3 className="text-[#068482] ">Learn How GMCI Works </h3>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-2 flex-1 flex justify-center lg:justify-end">
            <Image
              src="/assets/digital-asset.png"
              alt="digital-asset"
              width={560}
              height={460}
              className="mx-auto lg:mx-0"
            />
          </div>

        </div>
      </MaxWidthWrapper>

      <div className="mt-20">
        <MaxWidthWrapper>
        <AllIndicesTable />
      </MaxWidthWrapper>
      </div>

      <div className="mt-20">
        <MaxWidthWrapper>
        <Disclosure />
      </MaxWidthWrapper>
      </div>

    </div>
  )
}
