"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function OurTopClients() {
  const logosRow1 = [
    "Coinjoy",
    "Blockchain",
    "BEXPO",
    "HODL",
    "Circle",
    "Binance",
    "Coinbase",
  ];

  const logosRow2 = [
    "Kraken",
    "Coinbase",
    "Binance",
    "Circle",
    "HODL",
    "BLOCKCHAIN EXPO",
    "Blockchain Forum",
  ];

  return (
    <section className="w-full bg-black text-white py-28 px-6 overflow-hidden text-center">
      <p className="text-xs tracking-widest text-white/60 mb-4">
        TRUSTED PARTNERS
      </p>
      <h2 className="text-4xl md:text-5xl font-semibold mb-4">
        Our Top Clients
      </h2>
      <p className="text-white/60 max-w-xl mx-auto mb-16">
        Join industry leaders who trust us to amplify their message
      </p>
        <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden mb-6">
        <div className="flex gap-6 animate-marquee-right px-6">
            {[...logosRow1, ...logosRow1].map((item, i) => (
            <div
                key={i}
                className="min-w-[160px] bg-[#141414] border border-white/5 rounded-lg py-8 text-sm text-white/70 text-center"
            >
                {item}
            </div>
            ))}
        </div>
        </div>
        <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden mb-20">
        <div className="flex gap-6 animate-marquee-left px-6">
            {[...logosRow2, ...logosRow2].map((item, i) => (
            <div
                key={i}
                className="min-w-[160px] bg-[#141414] border border-white/5 rounded-lg py-8 text-sm text-white/70 text-center"
            >
                {item}
            </div>
            ))}
        </div>
        </div>
      <div className="relative mx-auto max-w-md bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] border border-white/10 rounded-2xl p-8 text-left">
        <Image
          src="/assets/top-client-icon.png"
          alt="Quote"
          width={28}
          height={28}
          className="mb-4"
        />
        <p className="text-white/70 text-sm leading-relaxed mb-6">
          Working with CryptoCoin delivered 320% ROI on our campaign.
          Their audience is exactly who we needed to reach—informed,
          engaged, and ready to act. The transparency and support from
          their team made scaling effortless.
        </p>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10">
            <Image
              src="/assets/client-cmt.png"
              alt="Client"
              width={36}
              height={36}
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-medium">Sarah Chen</p>
            <p className="text-xs text-white/50">
              CMO, DeFi Protocol X
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <button className="w-8 h-8 flex items-center justify-center">
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            <span className="w-2 h-2 rounded-full bg-[#14cfc7]" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>

          <button className="w-8 h-8 flex items-center justify-center">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <style jsx>{`
        .animate-marquee-right {
          animation: marquee-right 35s linear infinite;
        }
        .animate-marquee-left {
          animation: marquee-left 35s linear infinite;
        }

        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
