"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="p-3 sm:p-4 lg:p-5 lg:pt-0 pt-0">
      <div className="relative w-full min-h-[94vh] rounded-[20px] lg:rounded-[24px] bg-[#d9d9d7] overflow-hidden">
        <div
          className="
            relative z-10
            flex items-center
            min-h-[520px]
            px-6 sm:px-10 md:px-12 lg:px-16
            pt-24 sm:pt-28 md:pt-32 lg:pt-20 lg:mt-25 lg:ml-5
            2xl:mt-40 2xl:ml-30
          "
        >
          <div className="max-w-[720px] text-left sm:text-left md:text-left lg:text-left">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl 2xl:text-3xl text-black mb-4">
              Advertise With Us
            </p>

            <h1
              className="
                font-semibold text-black leading-[1.15]
                text-4xl sm:text-5xl md:text-6xl lg:text-5xl 2xl:text-7xl
                mb-6
              "
            >
              Where Crypt
              <span className="text-[#06a89a]">o</span>
              <br className="hidden lg:block" />
              Bran
              <span className="text-[#06a89a]">d</span>
              s Go Global
            </h1>
            <p className="text-base sm:text-lg md:text-xl 2xl:text-2xl lg:text-xl text-black/70 mb-8">
              Tap into millions of traders, investors, and <br /> Web3 builders.
              Get the visibility your project <br /> deserves.
            </p>
            <div
              className="
                flex flex-col sm:flex-row items-start sm:items-center
                gap-4
              "
            >
              <button
                className="
                  bg-black text-white font-medium rounded-md
                  px-10 sm:px-12 md:px-16 lg:px-10 2xl:px-20
                  py-3 sm:py-3.5 md:py-4
                  flex items-center gap-2
                  w-full sm:w-auto
                "
              >
                Get Started
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="hidden sm:block text-black/70">or</p>

              <button
                className="
                  border border-black/40 text-black font-medium rounded-md
                  px-10 sm:px-12 md:px-16 lg:px-10 2xl:px-20
                  py-3 sm:py-3.5 md:py-4
                  flex items-center gap-2
                  w-full sm:w-auto
                "
              >
                <FaTelegramPlane className="w-4 h-4" />
                Message on Telegram
              </button>
            </div>
          </div>
        </div>
        <Image
          src="/assets/hero-bg.png"
          alt="Hero visual"
          width={920}
          height={620}
          priority
          className="
            absolute
            bottom-0
            right-1/2 translate-x-1/2
            sm:right-6 sm:translate-x-0
            lg:right-0
            w-[260px] sm:w-[420px] md:w-[560px] lg:w-[720] 2xl:w-[920px]
            h-auto
            object-contain
          "
        />
      </div>
    </section>
  );
}
