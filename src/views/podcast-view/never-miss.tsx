"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NeverMiss() {
  return (
    <div className="w-full my-20 px-4">
      <div
        className="
          relative mx-auto max-w-6xl rounded-lg border
          bg-gradient-to-r from-white via-white to-[#EFFFFF]
          dark:from-[#0e0e10] dark:via-[#0e0e10] dark:to-gray-800
          p-12
        "
      >
        <div className="flex flex-col items-center text-center gap-6">
          <h2 className="text-3xl font-semibold text-black dark:text-white">
            Never Miss an Episode
          </h2>

          <p className="max-w-2xl text-sm text-muted-foreground dark:text-gray-400">
            Subscribe to the CoinDesk Podcast Network and stay informed about
            the latest in crypto, blockchain, and digital finance.
          </p>

          <div className="flex w-full max-w-xl items-center gap-3 mt-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-11 bg-white dark:bg-gray-900 dark:text-white dark:border-gray-700"
            />

            <Button className="h-11 px-6 bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90">
              Subscribe
            </Button>
          </div>

          <p className="text-xs text-muted-foreground dark:text-gray-500">
            Join 50,000+ listeners. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
