"use client";

import Image from "next/image";

export default function AboutUsSection() {
  return (
    <section className="w-full bg-black text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-xs sm:text-sm tracking-widest text-white/60 mb-3 sm:mb-4">
          ABOUT US
        </p>
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold mb-5 sm:mb-6">
          Your Gateway to the Crypto Community
        </h2>
        <p className="text-center max-w-3xl mx-auto text-white/60 text-sm sm:text-base md:text-lg mb-12 sm:mb-16">
          We’ve built more than a platform—we’ve cultivated a passionate ecosystem
          of blockchain innovators, traders, and early adopters. Since 2017,
          our editorial excellence and authentic voice have made us the go-to
          destination for crypto insights that matter.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          
          {[
            {
              img: "/assets/about-1.png",
              title: "Niche Authority",
              desc:
                "Industry-leading editorial standards and 95% brand recall rate among crypto enthusiasts.",
            },
            {
              img: "/assets/about-2.png",
              title: "Multi-Market Reach",
              desc:
                "Localized content in English, Spanish, Portuguese, and Deutsch reaching 150+ countries.",
            },
            {
              img: "/assets/about-3.png",
              title: "Performance-Driven",
              desc:
                "3× higher engagement rates than industry average with proven ROI for partners.",
            },
            {
              img: "/assets/about-4.png",
              title: "Transparent Reporting",
              desc:
                "Real-time analytics dashboard and dedicated account management for every campaign.",
            },
          ].map((card, i) => (
           <div
            key={i}
            className="
              bg-gradient-to-b from-[#151515] to-[#0f0f0f]
              rounded-xl border border-white/5
              flex flex-col justify-between h-full
              min-h-[280px] sm:min-h-[300px] lg:min-h-[400px]
              p-6 sm:p-8 lg:p-10
            "
          >
              <Image
                src={card.img}
                alt={card.title}
                width={48}
                height={48}
                className="sm:w-[56px] sm:h-[56px] lg:w-[60px] lg:h-[60px]"
              />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-white/60">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
