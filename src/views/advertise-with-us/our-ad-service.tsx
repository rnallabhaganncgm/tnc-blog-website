"use client";

import {
  FaDesktop,
  FaNewspaper,
  FaShareAlt,
  FaEnvelope,
  FaVideo,
  FaBullseye,
  FaCheck,
} from "react-icons/fa";

export default function OurAdService() {
  const services = [
    {
      title: "Display Ads",
      price: "From $2,500",
      icon: <FaDesktop />,
      desc:
        "High-visibility banner placements across our platform with GEO and device targeting included at no extra cost.",
      features: [
        "Premium homepage placements",
        "Native banner formats",
        "Text ad integrations",
        "Multiple size options (728x90, 300x250, 160x600)",
        "CPM or flat-rate pricing",
        "Real-time performance tracking",
      ],
    },
    {
      title: "Editorial Services",
      price: "From $3,500",
      icon: <FaNewspaper />,
      desc:
        "Native articles written by our editorial team or published as-is. Permanently indexed with full SEO optimization.",
      features: [
        "Sponsored press releases",
        "Blockbuster news coverage",
        "Product/project reviews",
        "Sponsored editorial posts",
        "Average 15K+ organic views per article",
        "Permanent placement (no removal)",
        "SEO optimization included",
        "Social media amplification",
      ],
    },
    {
      title: "Social Media Amplification",
      price: "From $1,800",
      icon: <FaShareAlt />,
      desc:
        "Cross-platform promotion to 2M+ engaged followers with custom content creation and influencer collaborations.",
      features: [
        "Twitter/X promotion (850K followers)",
        "Telegram announcements (120K members)",
        "Instagram posts & stories (220K followers)",
        "YouTube integrations (180K subscribers)",
        "LinkedIn sponsored content",
        "Custom creative production",
        "Influencer partnerships",
        "Community management support",
      ],
    },
    {
      title: "Newsletter Sponsorship",
      price: "From $4,500",
      icon: <FaEnvelope />,
      desc:
        "Exclusive placement in our daily/weekly newsletter sent to 1.3M+ verified subscribers with 42% average open rate.",
      features: [
        "Dedicated email blast option",
        "Native sponsored section",
        "Top-of-newsletter placement",
        "Click-through tracking",
        "Audience segmentation available",
        "Limited slots per month (exclusivity)",
      ],
    },
    {
      title: "Video Integration",
      price: "From $5,000",
      icon: <FaVideo />,
      desc:
        "YouTube video sponsorships with pre-roll, mid-roll, and dedicated video options averaging 50K+ views.",
      features: [
        "Dedicated review videos",
        "Sponsored integrations",
        "Pre-roll/mid-roll placements",
        "Full production support",
        "Cross-posting to social channels",
        "Influencer collaboration opportunities",
      ],
    },
    {
      title: "Custom Campaigns",
      price: "Custom Quote",
      icon: <FaBullseye />,
      desc:
        "Multi-channel integrated strategies tailored to your specific KPIs, goals, and budget requirements.",
      features: [
        "Event coverage & live reporting",
        "Webinar hosting & co-marketing",
        "AMAs and community takeovers",
        "Long-term partnership programs",
        "Dedicated account manager",
        "Custom analytics dashboard",
        "Performance guarantees available",
      ],
    },
  ];

  return (
    <section className="w-full text-white py-28 px-6 bg-black">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xs tracking-widest text-white/60 mb-4">
          WHAT WE OFFER
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold mb-4">
          Our Advertising Services
        </h2>
        <p className="text-white/60 max-w-3xl mx-auto mb-20">
          Boost your brand visibility with targeted advertising—from banners
          and press releases to social media campaigns, all tailored for
          maximum impact and measurable results.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-start">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-gradient-to-b from-[#151515] to-[#0f0f0f] border border-white/5 rounded-2xl p-6 flex flex-col min-h-[620px]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-15 h-15 text-3xl rounded-lg bg-[#14cfc7]/20 text-[#14cfc7] flex items-center justify-center">
                  {service.icon}
                </div>
                <span className="text-xs bg-white/10 px-3 py-1 rounded-full">
                  {service.price}
                </span>
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {service.title}
              </h3>

              <p className="text-sm text-white/60 mb-6">
                {service.desc}
              </p>

              <ul className="space-y-3 text-sm mb-8">
                {service.features.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaCheck className="text-[#14cfc7] mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="mt-auto text-sm text-[#14cfc7] hover:underline"
              >
                Explore More →
              </a>
            </div>
          ))}
        </div>
        <div className="mt-24 flex justify-center">
        <div
            className="
            w-full max-w-4xl
            bg-gradient-to-b from-[#151515] to-[#0f0f0f]
            border border-white/5
            rounded-2xl
            px-8 py-10
            text-center
            "
        >
            <h3 className="text-lg font-semibold mb-6">
            Flexible Payment Options
            </h3>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
            {[
                "USDC",
                "USDT",
                "BUSD",
                "Ethereum",
                "Bitcoin",
                "PayPal",
                "Bank Transfer",
            ].map((method, i) => (
                <span
                key={i}
                className="
                    flex items-center gap-2
                    bg-black/40
                    border border-white/10
                    px-4 py-2
                    rounded-md
                    text-sm
                "
                >
                <span className="w-2 h-2 rounded-full bg-[#14cfc7]" />
                {method}
                </span>
            ))}
            </div>
            <p className="text-xs text-white/50 max-w-2xl mx-auto">
            We accept USDC, USDT, BUSD (TRC20/ERC20), ETH, BTC, PayPal, and USD bank
            transfers. No credit card payments.
            </p>
        </div>
        </div>
      </div>
    </section>
  );
}
