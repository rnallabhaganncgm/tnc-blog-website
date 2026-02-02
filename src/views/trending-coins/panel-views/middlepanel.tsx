"use client";

import { useEffect, useState } from "react";
import {
  FiBarChart2,
  FiInfo,
  FiTrendingUp,
  FiVideo,
  FiUsers,
} from "react-icons/fi";
import { MdOutlineShowChart } from "react-icons/md";
import { getCoinMarketChart } from "@/lib/coingecko";

type TimeRange = "1" | "7" | "30";

interface Props {
  coinId: string; 
}

export default function MiddlePanel({ coinId }: Props) {
  const [range, setRange] = useState<TimeRange>("1");
  const [prices, setPrices] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadChart() {
      setLoading(true);
      const data = await getCoinMarketChart(coinId, range);
      setPrices(data?.prices?.map((p: number[]) => p[1]) || []);
      setLoading(false);
    }

    loadChart();
  }, [coinId, range]);

  const points = prices.length
    ? prices
        .map((price, i) => {
          const x = (i / (prices.length - 1)) * 100;
          const min = Math.min(...prices);
          const max = Math.max(...prices);
          const y = 40 - ((price - min) / (max - min)) * 35;
          return `${x},${y}`;
        })
        .join(" ")
    : "";

  return (
    <div className="max-h-[calc(100vh-0px)] overflow-y-auto pr-2 space-y-8 scrollbar-hide">
      <div className="bg-white dark:bg-[#0e0e10] border border-gray-200 dark:border-gray-800 rounded-xl px-6 py-4">
        <div className="flex items-center gap-8 text-sm">
          <button className="flex items-center gap-2 text-blue-600 font-medium">
            <FiBarChart2 /> Chart
          </button>
          <button className="flex items-center gap-2 text-gray-500">
            <FiInfo /> About
          </button>
          <button className="flex items-center gap-2 text-gray-500">
            <FiTrendingUp /> Technicals
          </button>
          <button className="flex items-center gap-2 text-gray-500">
            <FiVideo /> Video
          </button>
          <button className="flex items-center gap-2 text-gray-500">
            <FiUsers /> Team
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0e0e10] border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
        <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200 dark:border-gray-800 text-sm">
          <div className="flex gap-2">
            {[
              { label: "1D", value: "1" },
              { label: "7D", value: "7" },
              { label: "1M", value: "30" },
            ].map((t) => (
              <button
                key={t.value}
                onClick={() => setRange(t.value as TimeRange)}
                className={`px-3 py-1 rounded-md border ${
                  range === t.value
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                    : "bg-white dark:bg-gray-800 text-gray-500"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 px-3 py-1 border rounded-md text-gray-500">
            <MdOutlineShowChart /> Indicators
          </button>
        </div>

        <div className="relative h-[360px]">
          <svg
            viewBox="0 0 100 40"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
            </defs>
            {Array.from({ length: 6 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                x2="100"
                y1={(i * 40) / 5}
                y2={(i * 40) / 5}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.2"
              />
            ))}

            {!loading && points && (
              <>
                <polygon
                  points={`${points} 100,40 0,40`}
                  fill="url(#areaGradient)"
                />
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="0.8"
                  points={points}
                />
                {prices.length > 0 && (
                  <line
                    x1="0"
                    x2="100"
                    y1={
                      40 -
                      ((prices[prices.length - 1] - Math.min(...prices)) /
                        (Math.max(...prices) - Math.min(...prices))) *
                        35
                    }
                    y2={
                      40 -
                      ((prices[prices.length - 1] - Math.min(...prices)) /
                        (Math.max(...prices) - Math.min(...prices))) *
                        35
                    }
                    stroke="#60a5fa"
                    strokeDasharray="1,1"
                    strokeWidth="0.4"
                  />
                )}
              </>
            )}
          </svg>

          {loading && (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">
              Loading chart…
            </div>
          )}
        </div>
        <div className="flex gap-4 px-6 py-3 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500">
          {["1D", "5D", "1M", "3M", "6M", "YTD", "1Y", "5Y", "ALL"].map((r) => (
            <button key={r} className="hover:text-gray-900">
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
