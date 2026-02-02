"use client";

import Image from "next/image";
import { useState } from "react";

const topArticles = [
  {
    title: "Bitcoin Market Update",
    desc: "BTC faces resistance near key levels.",
    time: "2 days ago",
    img: "https://picsum.photos/400/200?random=11",
  },
  {
    title: "Institutions Accumulate BTC",
    desc: "Large wallets show renewed accumulation.",
    time: "5 days ago",
    img: "https://picsum.photos/400/200?random=12",
  },
  {
    title: "Bitcoin Hashrate Hits High",
    desc: "Network security reaches new peak.",
    time: "1 week ago",
    img: "https://picsum.photos/400/200?random=13",
  },
  {
    title: "BTC ETF Flows Increase",
    desc: "Spot ETFs see positive inflows.",
    time: "1 week ago",
    img: "https://picsum.photos/400/200?random=14",
  },
];

const latestArticles = [
  {
    title: "Bitcoin Volatility Spikes",
    desc: "Short-term traders dominate price action.",
    time: "2 hours ago",
    img: "https://picsum.photos/400/200?random=21",
  },
  {
    title: "Whale Transfers Detected",
    desc: "Large BTC movements spotted on-chain.",
    time: "6 hours ago",
    img: "https://picsum.photos/400/200?random=22",
  },
  {
    title: "BTC Tests Support",
    desc: "Market watches key demand zone.",
    time: "10 hours ago",
    img: "https://picsum.photos/400/200?random=23",
  },
  {
    title: "Crypto Market Opens Mixed",
    desc: "Bitcoin steady while altcoins lag.",
    time: "1 day ago",
    img: "https://picsum.photos/400/200?random=24",
  },
];

export default function RightPanel() {
  const [activeTab, setActiveTab] = useState<"top" | "latest">("top");

  const articles = activeTab === "top" ? topArticles : latestArticles;

  return (
    <div className="space-y-4">
      <div className="flex bg-white dark:bg-[#0e0e10] rounded-xl border border-gray-200 dark:border-gray-800 p-1 shadow-sm">
        <button
          onClick={() => setActiveTab("top")}
          className={`flex-1 rounded-lg py-1.5 text-sm font-medium transition ${
            activeTab === "top"
              ? "bg-blue-600 text-white"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          Top
        </button>

        <button
          onClick={() => setActiveTab("latest")}
          className={`flex-1 rounded-lg py-1.5 text-sm font-medium transition ${
            activeTab === "latest"
              ? "bg-blue-600 text-white"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          Latest
        </button>
      </div>
      {articles.map((item, i) => (
        <div
          key={i}
          className="rounded-xl bg-white dark:bg-[#0e0e10] border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition"
        >
          <Image
            src={item.img}
            alt={item.title}
            width={400}
            height={200}
            className="w-full h-32 object-cover"
            unoptimized
          />

          <div className="p-4">
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
              {item.title}
            </p>

            <p className="text-xs text-gray-600 dark:text-gray-400">
              {item.desc}
            </p>

            <p className="text-xs text-gray-400 mt-2">
              {item.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
