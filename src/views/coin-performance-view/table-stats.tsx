import React from "react";
import { FaArrowTrendUp, FaDollarSign, FaCoins } from "react-icons/fa6";
import { FiActivity } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";

export const TableStats = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <StatsCard
                icon={<FaArrowTrendUp size={18} />}
                label="TOTAL MARKET CAP"
                value="$5B"
                change="+2.3%"
                isPositive={true}
            />
            <StatsCard
                icon={<FaDollarSign size={18} />}
                label="24H TRADING VOLUME"
                value="$225.72B"
                change="-5.1%"
                isPositive={false}
            />
            <StatsCard
                icon={<FaCoins size={18} />}
                label="TOTAL TOKENS"
                value="100"
                subtext="Tracked"
            />
            <StatsCard
                icon={<FiActivity size={18} />}
                label="AVG 24H CHANGE"
                value="-8.0%"
                subtext="Across all"
            />
        </div>
    );
};

interface StatsCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    change?: string;
    isPositive?: boolean;
    subtext?: string;
}

const StatsCard = ({ icon, label, value, change, isPositive, subtext }: StatsCardProps) => {
    return (
        <Card className="shadow-sm border border-border">
            <CardContent className="p-6">
                <div className="text-[#00C2CB] mb-4">
                    {icon}
                </div>
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                    {label}
                </h3>
                <div className="flex flex-col">
                    <span className="text-3xl font-bold text-foreground tracking-tight mb-1">
                        {value}
                    </span>
                    {change && (
                        <span className={`text-sm font-semibold ${isPositive ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                            {change}
                        </span>
                    )}
                    {subtext && (
                        <span className="text-sm text-muted-foreground">
                            {subtext}
                        </span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};
