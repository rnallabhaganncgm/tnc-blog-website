'use client'

import { useState } from "react"
import Image from "next/image"
import { ChatBotUi } from "./chatbot"

const ChatBot = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative z-50">
      {/* 🤖 Launcher Button */}
      {!open && (
        <span
          onClick={() => setOpen(true)}
          className="cursor-pointer rounded-full shadow-lg hover:scale-105 transition-transform duration-300 animate-bounce"
        >
          <Image
            src="/assets/ai.png"
            alt="Chatbot"
            width={60}
            height={60}
            className="w-20 h-20"
            priority
          />
        </span>
      )}

      {/* 💬 Chatbot UI Popover */}
      {open && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <ChatBotUi onClose={() => setOpen(false)} /> 
        </div>
      )}
    </div>
  )
}

export default ChatBot
