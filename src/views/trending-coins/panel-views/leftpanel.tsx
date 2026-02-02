"use client";

import Image from "next/image";
import {
  FiGlobe,
  FiFileText,
  FiSearch,
  FiExternalLink,
} from "react-icons/fi";
import { FaXTwitter, FaRedditAlien, FaDiscord } from "react-icons/fa6";
import { useState, ReactNode } from "react";
import {
  formatNumber,
  formatPrice,
  formatPercentage,
} from "@/lib/coingecko";

interface CoinMarketData {
  current_price: {
    usd: number;
  };
  market_cap: {
    usd: number;
  };
  total_volume: {
    usd: number;
  };
  price_change_percentage_24h: number;
}

interface CoinImage {
  large: string;
}

interface CoinLinks {
  homepage: string[];
  whitepaper?: string;
  blockchain_site: string[];
  twitter_screen_name?: string;
  subreddit_url?: string;
  chat_url: string[];
}

interface CoinDetails {
  name: string;
  symbol: string;
  market_cap_rank: number;
  image: CoinImage;
  market_data: CoinMarketData;
  links: CoinLinks;
}

interface Props {
  coin: CoinDetails;
}

interface LinkRowProps {
  icon: ReactNode;
  label: string;
  url: string;
}

interface InputRowProps {
  label: string;
  value: number;
  suffix: string;
  onChange: (value: number) => void;
}


export default function LeftPanel({ coin }: Props) {
  const price = coin.market_data.current_price.usd;
  const [btc, setBtc] = useState(1);
  const [usd, setUsd] = useState(price);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white dark:bg-[#0e0e10] p-5 border border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Image
            src={coin.image.large}
            alt={coin.name}
            width={40}
            height={40}
            className="w-10 h-10"
          />

          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {coin.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {coin.symbol.toUpperCase()} · #{coin.market_cap_rank}
            </p>
          </div>
        </div>

        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {formatPrice(price)}
        </p>

        <span
          className={`inline-block mt-2 text-sm font-medium ${
            coin.market_data.price_change_percentage_24h >= 0
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {formatPercentage(
            coin.market_data.price_change_percentage_24h
          )}
        </span>

        <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border">
            <p className="text-gray-500 dark:text-gray-400">Market Cap</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {formatNumber(coin.market_data.market_cap.usd)}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border">
            <p className="text-gray-500 dark:text-gray-400">24h Volume</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {formatNumber(coin.market_data.total_volume.usd)}
            </p>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white dark:bg-[#0e0e10] p-5 border shadow-sm text-sm">
        <h3 className="font-semibold mb-4">Links & Resources</h3>

        <div className="space-y-3">
          {coin.links.homepage[0] && (
            <LinkRow
              icon={<FiGlobe />}
              label="Website"
              url={coin.links.homepage[0]}
            />
          )}

          {coin.links.whitepaper && (
            <LinkRow
              icon={<FiFileText />}
              label="Whitepaper"
              url={coin.links.whitepaper}
            />
          )}

          {coin.links.blockchain_site[0] && (
            <LinkRow
              icon={<FiSearch />}
              label="Explorer"
              url={coin.links.blockchain_site[0]}
            />
          )}

          <hr className="border-gray-200 dark:border-gray-800 my-3" />

          <div className="flex items-center justify-between">
            <span className="text-gray-500">Socials</span>
            <div className="flex gap-3 text-gray-500">
              {coin.links.twitter_screen_name && <FaXTwitter />}
              {coin.links.subreddit_url && <FaRedditAlien />}
              {coin.links.chat_url[0] && <FaDiscord />}
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white dark:bg-[#0e0e10] p-5 border shadow-sm text-sm">
        <h3 className="font-semibold mb-4">
          {coin.symbol.toUpperCase()} Converter
        </h3>

        <InputRow
          label={`${coin.symbol.toUpperCase()} to USD`}
          value={btc}
          suffix={coin.symbol.toUpperCase()}
          onChange={(v) => {
            setBtc(v);
            setUsd(v * price);
          }}
        />

        <InputRow
          label={`USD to ${coin.symbol.toUpperCase()}`}
          value={usd}
          suffix="USD"
          onChange={(v) => {
            setUsd(v);
            setBtc(v / price);
          }}
        />
      </div>
    </div>
  );
}

function LinkRow({ icon, label, url }: LinkRowProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-gray-500">
        {icon}
        <span>{label}</span>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-blue-600 hover:underline"
      >
        {new URL(url).hostname} <FiExternalLink />
      </a>
    </div>
  );
}

function InputRow({ label, value, onChange, suffix }: InputRowProps) {
  return (
    <div className="mb-3">
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <div className="flex items-center border rounded-lg px-3 py-2">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 bg-transparent outline-none"
        />
        <span className="text-gray-400 font-medium">{suffix}</span>
      </div>
    </div>
  );
}
