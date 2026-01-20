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
          p-12
        "
      >
        {/* Content */}
        <div className="flex flex-col items-center text-center gap-6">
          {/* Title */}
          <h2 className="text-3xl font-semibold text-black">
            Never Miss an Episode
          </h2>

          {/* Subtitle */}
          <p className="max-w-2xl text-sm text-muted-foreground">
            Subscribe to the CoinDesk Podcast Network and stay informed about
            the latest in crypto, blockchain, and digital finance.
          </p>

          {/* Input + Button */}
          <div className="flex w-full max-w-xl items-center gap-3 mt-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-11"
            />
            <Button className="h-11 px-6 bg-black text-white hover:bg-black/90">
              Subscribe
            </Button>
          </div>

          {/* Helper text */}
          <p className="text-xs text-muted-foreground">
            Join 50,000+ listeners. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
