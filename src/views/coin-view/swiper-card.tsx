"use client"

import { useRef, useState } from "react"
import { ChartAreaGradient } from "@/views/coin-view/area-chart"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

export const SwiperCard = () => {
  const sliderRef = useRef<HTMLDivElement>(null)

  const [isDown, setIsDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const cards = [
    { gemId: "GEMID", category: "Small Cap", price: "78.45", change: "+2.50%", changeColor: "#2ECC71" },
    { gemId: "BTCX", category: "Large Cap", price: "61,234.12", change: "-1.25%", changeColor: "#E74C3C" },
    { gemId: "ETHQ", category: "Mid Cap", price: "3,245.88", change: "+0.85%", changeColor: "#2ECC71" },
    { gemId: "SOLZ", category: "Trending", price: "142.67", change: "+4.92%", changeColor: "#2ECC71" },
    { gemId: "AVAX", category: "Layer 1", price: "38.12", change: "-0.62%", changeColor: "#E74C3C" },
    { gemId: "MATIC", category: "Layer 2", price: "0.89", change: "+1.75%", changeColor: "#2ECC71" },
    { gemId: "DOT", category: "Infrastructure", price: "7.45", change: "+0.41%", changeColor: "#2ECC71" },
  ]

  /* ---------- Swipe handlers ---------- */

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return
    setIsDown(true)
    setStartX(e.pageX - sliderRef.current.offsetLeft)
    setScrollLeft(sliderRef.current.scrollLeft)
  }

  const handleMouseLeave = () => setIsDown(false)
  const handleMouseUp = () => setIsDown(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !sliderRef.current) return
    e.preventDefault()
    const x = e.pageX - sliderRef.current.offsetLeft
    const walk = (x - startX) * 1.4
    sliderRef.current.scrollLeft = scrollLeft - walk
  }

  /* ---------- Touch handlers ---------- */

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!sliderRef.current) return
    setStartX(e.touches[0].pageX)
    setScrollLeft(sliderRef.current.scrollLeft)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!sliderRef.current) return
    const walk = (e.touches[0].pageX - startX) * 1.4
    sliderRef.current.scrollLeft = scrollLeft - walk
  }

  return (
    <div className="w-full">
      <div
        ref={sliderRef}
        className="
          flex gap-6 overflow-x-scroll scroll-smooth
          cursor-grab active:cursor-grabbing
          scrollbar-hide
        "
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="min-w-[21.75rem] h-[15.6875rem] p-6 rounded-[0.875rem] flex flex-col border border-border-coin bg-background select-none"
          >
            {/* Top row */}
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full border border-border-coin text-muted-foreground text-xs font-medium">
                {card.gemId}
              </span>

              <span className="px-3 py-1 rounded-full border border-border-coin text-muted-foreground text-xs font-medium">
                {card.category}
              </span>

              <Link
                href="#"
                className="ml-auto flex items-center gap-2 text-sm text-foreground underline"
              >
                See Indices
                <ArrowUpRight
                  size={22}
                  className="bg-foreground text-background p-0.5"
                />
              </Link>
            </div>

            {/* Price + Chart */}
            <div className="flex flex-col flex-1 mt-2">
              <div>
                <div className="text-4xl font-bold leading-none">
                  {card.price}
                </div>
                <div
                  className="text-lg font-medium mt-1"
                  style={{ color: card.changeColor }}
                >
                  {card.change}
                </div>
              </div>

              <div className="mt-auto h-[5.5rem] w-full">
                <ChartAreaGradient />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
