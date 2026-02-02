"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

type FAQ = {
  id: number;
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    id: 1,
    question: "Is there a mobile app?",
    answer:
      "Yes! You can download our mobile app to get instant notifications, price alerts, and breaking crypto news. We verify all our news from credible blockchain, financial, and industry sources to ensure accuracy, but markets can change quickly.",
  },
  {
    id: 2,
    question: "Can I contribute articles or analysis?",
    answer:
      "Yes, we welcome guest contributors. You can submit articles and analysis through our contributor program after review.",
  },
  {
    id: 3,
    question: "Do you provide financial advice?",
    answer:
      "No. We provide news and educational content only. Always do your own research before making financial decisions.",
  },
  {
    id: 4,
    question: "How can I track specific coins?",
    answer:
      "You can track specific coins by enabling price alerts and adding them to your watchlist.",
  },
  {
    id: 5,
    question: "Can I trust the news sources here?",
    answer:
      "Yes. All content is verified from trusted blockchain, crypto, and financial sources.",
  },
];

export default function FrequentlyAsked() {
  const [openId, setOpenId] = useState<number>(0);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? 0 : id));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <span className="w-2 h-6 bg-primary" />
        <h2 className="text-3xl font-semibold text-black dark:text-white">
          FREQUENTLY ASKED QUESTIONS
        </h2>
      </div>

      <div className="space-y-2">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-all ${
                isOpen
                  ? "bg-[#93a8a8] dark:bg-gray-800 border-transparent"
                  : "bg-white dark:bg-black/50 border-gray-200 dark:border-gray-700"
              }`}
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center justify-between px-6 py-8 text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="text-lg font-medium text-black dark:text-white">
                    {String(faq.id).padStart(2, "0")}
                  </span>

                  <span
                    className={`font-medium text-xl ${
                      isOpen
                        ? "text-black dark:text-white"
                        : "text-[#2D2D7B] dark:text-gray-300"
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>

                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-[#E6ECFF] dark:bg-gray-700 text-[#2D2D7B] dark:text-gray-200">
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pl-[4.2rem] text-md text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
