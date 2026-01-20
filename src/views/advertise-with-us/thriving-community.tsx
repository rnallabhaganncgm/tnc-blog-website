"use client";

import {
  FaTelegramPlane,
  FaLinkedinIn,
  FaYoutube,
  FaDiscord,
  FaInstagram,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

export default function ThrivingCommunity() {
  const platforms = [
    {
      name: "Twitter / X",
      handle: "@CryptoCoin",
      stats: "850K Followers",
      action: "Follow",
      icon: <BsTwitterX />,
      color: "bg-[#1DA1F2]/20 text-[#1DA1F2]",
    },
    {
      name: "Telegram",
      handle: "t.me/CryptoCoinChannel",
      stats: "120K Members",
      action: "Join Channel",
      icon: <FaTelegramPlane />,
      color: "bg-[#229ED9]/20 text-[#229ED9]",
    },
    {
      name: "LinkedIn",
      handle: "Company/CryptoCoin",
      stats: "95K Followers",
      action: "Connect",
      icon: <FaLinkedinIn />,
      color: "bg-[#0A66C2]/20 text-[#0A66C2]",
    },
    {
      name: "YouTube",
      handle: "CryptoCoinTV",
      stats: "180K Subscribers",
      action: "Subscribe",
      icon: <FaYoutube />,
      color: "bg-[#FF0000]/20 text-[#FF0000]",
    },
    {
      name: "Discord",
      handle: "discord.gg/cryptocoin",
      stats: "65K Members",
      action: "Join Server",
      icon: <FaDiscord />,
      color: "bg-[#5865F2]/20 text-[#5865F2]",
    },
    {
      name: "Instagram",
      handle: "@CryptoCoin",
      stats: "220K Followers",
      action: "Follow",
      icon: <FaInstagram />,
      color: "bg-[#E4405F]/20 text-[#E4405F]",
    },
  ];

  return (
    <section
      className="
        w-full text-white
        py-20 sm:py-24 lg:py-28
        px-4 sm:px-6
        bg-[radial-gradient(ellipse_at_top,rgba(255,220,280,0.05)_0%,rgba(255,255,255,0.08)_40%,rgba(0,0,0,0.50)_80%),linear-gradient(#0b0b0b,#000)]
      "
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-3 sm:mb-4">
          Join Our Thriving Community
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto text-xs sm:text-sm md:text-base mb-10 sm:mb-16">
          Connect with 2M+ crypto enthusiasts across all platforms.
          Get daily insights, breaking news, and exclusive content.
        </p>
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6 mb-10 sm:mb-16">
          {platforms.map((item, i) => (
            <div
              key={i}
              className="
                bg-gradient-to-b from-[#151515] to-[#0f0f0f]
                border border-white/5 rounded-lg
                p-3 sm:p-5 lg:p-6
                text-start overflow-hidden
              "
            >
              <div className="flex items-start gap-2 sm:gap-4">
                <div
                  className={`
                    flex-shrink-0 rounded-md flex items-center justify-center
                    w-6 h-6 sm:w-9 sm:h-9 lg:w-10 lg:h-10
                    ${item.color}
                  `}
                >
                  <span className="text-[10px] sm:text-base lg:text-lg">
                    {item.icon}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-[10px] sm:text-sm lg:text-base mb-0.5">
                    {item.name}
                  </h3>

                  <p className="text-[9px] sm:text-xs lg:text-sm text-white/60 mb-0.5 break-all">
                    {item.handle}
                  </p>

                  <p className="text-[9px] sm:text-xs lg:text-sm mb-1">
                    {item.stats}
                  </p>

                  <button className="text-[9px] sm:text-xs lg:text-sm text-[#14cfc7] hover:underline flex items-center gap-1">
                    {item.action}
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="bg-white text-black font-medium px-5 sm:px-8 py-2 sm:py-3 rounded-lg hover:bg-white/90 transition">
          Follow All Platforms
        </button>
      </div>
    </section>
  );
}
