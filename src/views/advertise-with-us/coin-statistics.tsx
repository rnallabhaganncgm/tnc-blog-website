"use client";

import Image from "next/image";

export default function CoinStatistics() {
  return (
    <section className="w-full bg-black text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="bg-[#1c1c1c] rounded-md p-2 sm:p-3 mb-5">
          <Image
            src="/assets/header-logo.png"
            alt="Header Logo"
            width={56}
            height={16}
            className="object-contain"
            priority
          />
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 text-center">
          CryptoCoin Statistics
        </h2>
        <p className="text-center max-w-4xl text-white/60 text-xs sm:text-sm md:text-base mb-10 sm:mb-14">
          As a global crypto news platform, we deliver timely updates, market insights,
          and industry stories to a worldwide audience of traders, investors, and
          blockchain enthusiasts. Partner with us to put your brand in front of the
          community that’s shaping the future of finance.
        </p>
        <div className="w-full max-w-5xl bg-gradient-to-b from-[#151515] to-[#0f0f0f] rounded-2xl border border-white/10 px-5 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <div className="grid grid-cols-3 gap-y-6 sm:gap-y-8 lg:gap-y-12 gap-x-2 sm:gap-x-4 lg:gap-x-6 place-items-center">
            
            {[
              { value: "4.2M+", label: "Monthly Readers" },
              { value: "950K+", label: "Telegram members" },
              { value: "2.5M+", label: "Social followers" },
              { value: "3.8M+", label: "Monthly Unique Visitors" },
              { value: "1.3M+", label: "Newsletter subscribers" },
              { value: "12M+", label: "Monthly page views" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-start w-full max-w-[160px] sm:max-w-[180px] lg:max-w-[220px]"
              >
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">
                  {stat.value}
                </p>
                <span className="w-16 sm:w-20 lg:w-28 h-[1px] bg-white/20 my-1.5 sm:my-2" />

                <p className="text-[10px] sm:text-xs md:text-sm text-white/60">
                  {stat.label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
