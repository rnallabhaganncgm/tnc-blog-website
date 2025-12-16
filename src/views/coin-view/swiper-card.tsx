"use client"

import { ChartAreaGradient } from "@/views/coin-view/area-chart"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

export const SwiperCard = () => {
  return (
    <div
      className="w-[21.75rem] h-[15.6875rem] p-6 rounded-[0.875rem] flex flex-col border border-border-coin "
    >

      {/* Top row */}
      <div className="flex items-center gap-2 mb-4">
        
        {/* Badges */}
        <span className="px-3 py-1 rounded-full border border-border-coin text-muted-foreground text-xs font-medium">
          GEMID
        </span>

        <span className="px-3 py-1 rounded-full  border border-border-coin text-muted-foreground text-xs font-medium">
          Small Cap
        </span>

        {/* Right link */}
        <Link
          href="#"
          className="ml-auto flex items-center gap-2 text-sm text-foreground underline "
        >
          See Indices
          <ArrowUpRight size={25} className="bg-foreground text-background p-0.5" />
        </Link>
      </div>

      {/* Price + Chart */}
      <div className="flex flex-col flex-1 mt-2">
        <div>
          <div className="text-4xl font-bold leading-none">78.45</div>
          <div className="text-[#E74C3C] text-lg font-medium mt-1">
            + 2.50%
          </div>
        </div>

        {/* Chart at bottom */}
        <div className="mt-auto h-[5.5rem] w-full">
          <ChartAreaGradient />
        </div>
      </div>
    </div>
  )
}
