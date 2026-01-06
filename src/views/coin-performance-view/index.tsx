"use client";

import React, { useState } from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { PriceGraph } from "./price-graph";
import { MarketStats } from "./market-stats";
import { PriceCalculator } from "./price-calculator";
import { CoinInfo } from "./coin-info";
import { CryptoTable } from "./crypto-table";
import { TableStats } from "./table-stats";
import { FiRefreshCw } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { LearnAboutCoin } from "./learn-about-coin";

export const CoinPerformanceView = () => {
    const [rotation, setRotation] = useState(0);
    const [timeText, setTimeText] = useState("2 minutes ago");

    const handleRefresh = () => {
        setRotation(prev => prev + 360);
        setTimeText("Just now");
    };
    return (
        <MaxWidthWrapper className="my-10">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* LEFT SIDE — PRICE + GRAPH */}
                <div className="lg:col-span-3">
                    <div className="flex flex-col mb-4">

                        {/* TITLE */}
                        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
                            Ethereum{" "}
                            <span className="text-sm font-medium text-muted-foreground">
                                (ETH) USD Price
                            </span>
                        </h2>

                        {/* PRICE ROW */}
                        <div className="flex flex-wrap items-baseline gap-4">
                            <h1 className="text-6xl font-semibold text-foreground tracking-tight">
                                $3,170.072
                            </h1>

                            <div className="flex items-center gap-2 text-xl font-medium text-[#22C55E]">
                                <FaArrowTrendUp />
                                <span>+2.34%</span>
                                <span className="font-normal">(+$2,400)</span>
                            </div>
                        </div>

                        {/* TIMESTAMP */}
                        <p className="text-sm text-gray-500 font-medium mt-1">
                            Last updated: 2:00 PM IST
                        </p>
                    </div>

                    {/* GRAPH */}
                    <PriceGraph />
                </div>

                {/* RIGHT SIDE — MARKET STATS */}
                <div className="lg:col-span-1 lg:sticky lg:top-0 h-fit flex flex-col gap-6">
                    <MarketStats />
                </div>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                <div className="lg:col-span-2">
                    <CoinInfo />
                </div>
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <PriceCalculator />
                    <LearnAboutCoin />
                </div>
            </div>

            <div className="mt-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-3xl font-medium text-foreground tracking-tight mb-2">Ethereum Tokens</h2>
                        <p className="text-muted-foreground">Track all ERC-20 tokens on the Ethereum blockchain</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">Updated {timeText}</span>
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 rounded-lg"
                            onClick={handleRefresh}
                        >
                            <FiRefreshCw
                                className="h-4 w-4 transition-transform duration-700 ease-in-out"
                                style={{ transform: `rotate(${rotation}deg)` }}
                            />
                        </Button>
                    </div>
                </div>
                <TableStats />
                <CryptoTable />
            </div>
        </MaxWidthWrapper>
    );
};
