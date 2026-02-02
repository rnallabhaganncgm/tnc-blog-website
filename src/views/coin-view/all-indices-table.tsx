"use client";

import { useState } from "react";

const data = [
  { symbol: "Cristofer", value: 188.68, change: "-0.81%", assets: "BTC, ETH, XRP" },
  { symbol: "Cristofer", value: 188.68, change: "-0.81%", assets: "BTC, ETH, XRP" },
  { symbol: "Isabella", value: 210.45, change: "1.23%", assets: "LTC, ADA, DOT" },
  { symbol: "Jasper", value: 175.34, change: "-2.05%", assets: "LINK, BCH, UNI" },
  { symbol: "Maya", value: 195.12, change: "0.57%", assets: "SOL, MATIC, AAVE" },
  { symbol: "Oliver", value: 200.75, change: "-0.15%", assets: "FIL, THETA, VET" },
  { symbol: "Sofia", value: 240.9, change: "2.78%", assets: "XLM, TRX, HBAR" },
  { symbol: "Liam", value: 165.8, change: "-1.45%", assets: "EOS, ZEC, BAT" },
];

export default function AllIndicesTable() {
  const [active, setActive] = useState("1D");

  return (
    <section className="w-full max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-muted-foreground dark:text-gray-400">
          All Indices
        </h2>

        <div className="flex gap-6 text-sm text-muted-foreground dark:text-gray-400">
          {["1H", "1D", "1W", "1M", "1Y", "ALL"].map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`pb-2 ${
                active === t
                  ? "text-foreground dark:text-white border-b-2 border-foreground dark:border-white"
                  : "hover:text-foreground dark:hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="relative rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0e0e10] overflow-hidden">
        <div className="max-h-[430px] overflow-y-auto">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 bg-[#F6F5FF] dark:bg-[#0e0e10] text-xs text-muted-foreground dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 text-left">SYMBOL</th>
                <th className="px-6 py-4 text-left">DESCRIPTION</th>
                <th className="px-6 py-4 text-left">VALUE</th>
                <th className="px-6 py-4 text-left">CHART</th>
                <th className="px-6 py-4 text-left">CHANGE</th>
                <th className="px-6 py-4 text-left">TOP 3 ASSETS</th>
              </tr>
            </thead>

            <tbody>
              {data.map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-gray-200 dark:border-gray-800 last:border-b hover:bg-muted/40 dark:hover:bg-gray-800"
                >
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-[#DDF1FF] dark:bg-gray-800 text-sm font-medium text-gray-900 dark:text-gray-100">
                      {row.symbol}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-muted-foreground dark:text-gray-400">
                    Top 30 Tokens
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {row.value.toFixed(2)}
                  </td>

                  <td className="px-6 py-4">
                    <div className="w-32 h-8 bg-gradient-to-t from-red-200 to-red-400 rounded-md opacity-70 dark:from-red-900 dark:to-red-700" />
                  </td>

                  <td
                    className={`px-6 py-4 text-sm font-medium ${
                      row.change.startsWith("-")
                        ? "text-red-500"
                        : "text-green-500"
                    }`}
                  >
                    {row.change}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-200">
                    {row.assets}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="absolute top-2 right-1 h-[90%] w-[4px] bg-muted dark:bg-gray-700 rounded-full">
          <div className="w-full h-24 bg-teal-500 rounded-full mt-4" />
        </div>
      </div>
    </section>
  );
}
