import React from "react";

const marketData = [
    { label: "MARKET CAP", value: "$2.1T" },
    { label: "CIRCULATING SUPPLY", value: "19.9M" },
    { label: "VOLUME (24H)", value: "$70.8B" },
    { label: "ALL TIME HIGH", value: "$126,08.00" },
    { label: "FDV", value: "$2.1 T" },
    { label: "TOTAL SUPPLY", value: "19.9M" },
];

export const MarketStats = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-[#1A1E29] dark:text-white mb-6">
                Market Statistics
            </h2>
            <div className="flex flex-col gap-4">
                {marketData.map((item, index) => (
                    <div
                        key={index}
                        className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col gap-2"
                    >
                        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                            {item.label}
                        </span>
                        <span className="text-2xl font-medium text-foreground">
                            {item.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
