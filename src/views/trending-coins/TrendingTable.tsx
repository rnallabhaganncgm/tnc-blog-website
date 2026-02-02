"use client";

import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  CryptoMarketData,
  formatNumber,
  formatPrice,
  formatPercentage,
} from "@/lib/coingecko";

const getColor = (value: number | null | undefined) =>
  value !== undefined && value !== null && value >= 0
    ? "text-green-600"
    : "text-red-600";

interface Props {
  data: CryptoMarketData[];
  page: number;
}

export default function TrendingTable({ data, page }: Props) {
  const router = useRouter();
  const pathname = usePathname();


  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0e0e10] shadow-sm">
      <div className="max-h-[600px] overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-[#0e0e10] text-gray-500 dark:text-gray-400 sticky top-0 z-10">
            <tr>
              <th className="p-4 text-left font-medium">#</th>
              <th className="p-4 text-left font-medium">Name</th>
              <th className="p-4 text-right font-medium">Price</th>
              <th className="p-4 text-right font-medium">24H %</th>
              <th className="p-4 text-right font-medium">7D %</th>
              <th className="p-4 text-right font-medium">Market Cap</th>
              <th className="p-4 text-right font-medium">24H Vol</th>
              <th className="p-4 text-right font-medium">ATH</th>
              <th className="p-4 text-right font-medium">% ATH</th>
            </tr>
          </thead>

          <tbody>
            {data.map((coin, index) => (
              <tr
                key={coin.id}
                onClick={() => router.push(`/coin/${coin.id}`)}
                className="border-t border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer"
              >
                <td className="p-4 text-gray-700 dark:text-gray-300">
                  {(page - 1) * 50 + index + 1}
                </td>

                <td className="p-4 flex items-center gap-3">
                  <Image
                    src={coin.image}
                    alt={coin.name}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {coin.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">
                      {coin.symbol}
                    </p>
                  </div>
                </td>

                <td className="p-4 text-right text-gray-900 dark:text-white">
                  {formatPrice(coin.current_price)}
                </td>

                <td
                  className={`p-4 text-right ${getColor(
                    coin.price_change_percentage_24h
                  )}`}
                >
                  {formatPercentage(coin.price_change_percentage_24h)}
                </td>

                <td
                  className={`p-4 text-right ${getColor(
                    coin.price_change_percentage_7d_in_currency
                  )}`}
                >
                  {formatPercentage(
                    coin.price_change_percentage_7d_in_currency
                  )}
                </td>

                <td className="p-4 text-right text-gray-700 dark:text-gray-300">
                  {formatNumber(coin.market_cap)}
                </td>

                <td className="p-4 text-right text-gray-700 dark:text-gray-300">
                  {formatNumber(coin.total_volume)}
                </td>

                <td className="p-4 text-right text-gray-700 dark:text-gray-300">
                  {formatPrice(coin.ath)}
                </td>

                <td
                  className={`p-4 text-right ${getColor(
                    coin.ath_change_percentage
                  )}`}
                >
                  {formatPercentage(coin.ath_change_percentage)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center p-4 border-t dark:border-gray-800">
        <button
          disabled={page === 1}
          onClick={() => router.push(`${pathname}?page=${page - 1}`)}
        >
          ← Previous
        </button>

        <button
          onClick={() => router.push(`${pathname}?page=${page + 1}`)}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
