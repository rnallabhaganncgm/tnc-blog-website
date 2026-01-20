"use client";

import React, { useState } from "react";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const BTC_PRICE = 105_381;

export const PriceCalculator = () => {
    const [btcAmount, setBtcAmount] = useState("0.99999998");
    const [usdValue, setUsdValue] = useState("105381.00");

    const handleBtcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setBtcAmount(val);

        const num = parseFloat(val);
        setUsdValue(!isNaN(num) ? (num * BTC_PRICE).toFixed(2) : "");
    };

    const handleUsdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setUsdValue(val);

        const num = parseFloat(val);
        setBtcAmount(!isNaN(num) ? (num / BTC_PRICE).toFixed(8) : "");
    };

    const formatUSD = (value: string | number) => {
        const num = Number(value);
        return isNaN(num)
            ? "$0.00"
            : `$${num.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}`;
    };

    const totalValue = formatUSD(usdValue);
    const fees = formatUSD(Number(usdValue) * 0.001);

    return (
        <Card className="max-w-md mx-auto shadow-sm">
            <CardHeader>
                <CardTitle className="text-3xl font-semibold text-center tracking-tight">
                    Price Calculator
                </CardTitle>
            </CardHeader>

            <CardContent>
                {/* INPUTS */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch md:items-end gap-3 mb-8">
                    {/* BTC */}
                    <div>
                        <Label className="text-xs font-semibold text-muted-foreground uppercase mb-2 block">
                            BTC Amount
                        </Label>
                        <Input
                            type="number"
                            value={btcAmount}
                            onChange={handleBtcChange}
                            className="h-18 text-lg font-medium bg-blue-50"
                            placeholder="0.00"
                        />
                        <p className="text-sm text-muted-foreground mt-2">Bitcoin</p>
                    </div>

                    {/* SWAP */}
                    <div className="flex items-center justify-center md:pb-8">
                        <Button
                            size="icon"
                            className="h-10 w-10 rounded-full bg-blue-500 hover:bg-blue-600 text-white"
                        >
                            <FaArrowRightArrowLeft size={14} />
                        </Button>
                    </div>

                    {/* USD */}
                    <div>
                        <Label className="text-xs font-semibold text-muted-foreground uppercase mb-2 block">
                            USD Value
                        </Label>
                        <Input
                            type="number"
                            value={usdValue}
                            onChange={handleUsdChange}
                            className="h-18 text-lg font-medium bg-blue-50"
                            placeholder="0.00"
                        />
                        <p className="text-sm text-muted-foreground mt-2">US Dollar</p>
                    </div>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-3 gap-3 mb-10">
                    <Stat label="Total Value" value={totalValue} />
                    <Stat
                        label="Current Price"
                        value={`$${BTC_PRICE.toLocaleString()}`}
                    />
                    <Stat label="Est. Fees (0.1%)" value={fees} />
                </div>

                {/* CTA */}
                <Button
                    variant="default"
                    className="w-full h-10 bg-foreground ">
                    Calculate
                </Button>
            </CardContent>
        </Card>
    );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
    <div className="rounded-xl border border-border bg-muted/30 p-4 text-center space-y-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {label}
        </p>
        <p className="text-sm font-semibold text-foreground tabular-nums">
            {value}
        </p>
    </div>
);
