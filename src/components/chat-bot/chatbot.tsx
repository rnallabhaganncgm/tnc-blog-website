'use client'

import { SendIcon, SparklesIcon, XIcon } from "lucide-react"
import React from "react"
import { Button } from "@/components/ui/button"
import { ChatInput } from "./chatbot-input"
import Image from "next/image"

const topics = [
  "Top News Today",
  "BTC & ETH Updates",
  "NFTs",
  "Trending News",
  "Market Summary",
]

export const ChatBotUi = ({ onClose }: { onClose: () => void }) => {
  const handleSend = (message: string) => {
    console.log("User sent:", message)
  }

  return (
    <div className="relative w-[28rem] h-[36rem] bg-card text-foreground rounded-2xl overflow-hidden border border-border shadow-sm flex flex-col">
      {/* 🌈 SVG Glow Background */}
      <Image
        src="/assets/blur-chatbot.svg"
        alt="background glow"
        width={400}
        height={350}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none opacity-70"
      />

      {/* ❌ Close Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose} // 👈 closes chatbot
        className="absolute top-4 right-4 w-6 h-6 p-0 text-muted-foreground hover:text-foreground transition-colors"
      >
        <XIcon className="size-5" />
      </Button>

      {/* 🧠 Header */}
      <div className="flex flex-col items-center gap-3 mt-10 text-center px-6">
        <SparklesIcon className="w-8 h-8 text-primary" />
        <h2 className="font-light text-lg text-foreground">Ask our AI anything</h2>
      </div>

      {/* 🗨️ Chat Scroll Area */}
      <div className="flex-1 overflow-y-auto px-6 mt-6 space-y-4">
        {/* Later chat messages can go here */}
      </div>

      {/* 💬 Topics + Input */}
      <div className="px-6 pb-6 space-y-4 mt-auto relative z-10">
        {/* Topic Section */}
        <div>
          <p className="text-sm text-secondary-text mb-2">
            Tap a topic to get instant AI-curated crypto insights:
          </p>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic, index) => (
              <Button
                key={index}
                variant="outline"
                className="rounded-lg text-foreground border border-border text-xs hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => handleSend(topic)}
              >
                {topic}
              </Button>
            ))}
          </div>
        </div>

        {/* Input Section */}
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  )
}
