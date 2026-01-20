"use client";

import { ArrowUpRight } from "lucide-react";
import { FaFileAlt, FaCalendarAlt } from "react-icons/fa";

export default function MediaKit() {
  return (
    <section className="relative w-full bg-black py-20 sm:py-24 lg:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
      <div className="max-w-6xl mx-auto flex justify-center">
        <div
          className="
            w-full
            bg-gradient-to-b from-[#151515] to-[#0f0f0f]
            border border-white/5
            rounded-2xl
            px-6 sm:px-8 lg:px-12
            py-10 sm:py-12 lg:py-16
            flex flex-row
            gap-6 sm:gap-8 lg:gap-12
            min-h-[420px] sm:min-h-[480px] lg:min-h-[560px]
          "
        >
          <div className="flex-1 text-white flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#14cfc7]/20 text-[#14cfc7] text-[10px] sm:text-xs font-medium px-3 py-1 rounded-full mb-4 sm:mb-6">
                MEDIA KIT
              </span>

              <h2 className="text-sm sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-snug max-w-lg">
                Your brand deserves the spotlight. Get our Media Kit and see how
                we elevate projects to global visibility.
              </h2>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <button className="bg-[#14cfc7] text-black font-medium px-2 sm:px-8 lg:px-10 py-2.5 sm:py-3 rounded-lg flex items-center gap-2 hover:opacity-90 transition text-sm sm:text-base">
                  Get Media Kit
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button className="text-white font-medium px-2 sm:px-8 lg:px-10 py-2.5 sm:py-3 rounded-lg flex items-center gap-2 hover:bg-white/20 transition text-sm sm:text-base">
                  <FaCalendarAlt className="w-4 h-4" />
                  Schedule Call
                </button>
              </div>

              <p className="text-[10px] sm:text-xs text-white/50">
                PDF Document · 2.8 MB · 16 Pages · Updated November 2025
              </p>
            </div>
          </div>

          <div className="relative w-[160px] sm:w-[180px] lg:w-[220px] mt-15">
            <span className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3 z-10 bg-[#14cfc7] text-black text-[9px] sm:text-xs font-semibold px-2.5 py-1 rounded-full">
              NEW
            </span>
            <div
              className="
                w-full
                h-[220px] sm:h-[260px] lg:h-[300px]
                rounded-2xl
                overflow-hidden
                border border-white/10
                bg-gradient-to-b from-[#1f3a3a] to-[#0f0f0f]
                flex flex-col
              "
            >
              <div className="h-[45%] flex items-center justify-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg bg-[#14cfc7]/20 text-[#14cfc7] flex items-center justify-center">
                  <FaFileAlt className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                </div>
              </div>

              <div className="px-3 sm:px-4 space-y-2 mb-auto">
                <div className="h-2 bg-white/10 rounded" />
                <div className="h-2 bg-white/10 rounded w-4/5" />
                <div className="h-2 bg-white/10 rounded w-3/5" />
              </div>

              <div className="p-3 sm:p-4">
                <div className="bg-black/50 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                  <p className="text-[10px] sm:text-xs text-white/60 mb-1">
                    Quick Stats
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#14cfc7]">
                    10M+ Reach
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-[10px] sm:text-xs text-white/40 mt-6">
        150+ campaigns running now
      </p>
    </section>
  );
}
