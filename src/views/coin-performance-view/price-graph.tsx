"use client";

import React, { useState } from "react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { FaChartLine, FaChartBar } from "react-icons/fa";
import { TbChartCandle } from "react-icons/tb";

const data = [
    { time: "0:00", value: 105000, volume: 2400 },
    { time: "2:00", value: 104000, volume: 1398 },
    { time: "4:00", value: 106000, volume: 9800 },
    { time: "6:00", value: 105500, volume: 3908 },
    { time: "8:00", value: 107000, volume: 4800 },
    { time: "10:00", value: 106000, volume: 3800 },
    { time: "12:00", value: 103000, volume: 4300 },
    { time: "14:00", value: 105000, volume: 2400 },
    { time: "16:00", value: 106000, volume: 1398 },
    { time: "18:00", value: 104500, volume: 9800 },
    { time: "20:00", value: 105500, volume: 3908 },
    { time: "22:00", value: 103500, volume: 4800 },
    { time: "23:59", value: 104000, volume: 3800 },
];

const timeRanges = ["1H", "24H", "7D", "1M", "3M", "1Y", "ALL"];

export const PriceGraph = () => {
    const [activeRange, setActiveRange] = useState("24H");
    const [chartType, setChartType] = useState<"area" | "bar">("area");

    return (
        <div className="w-full bg-card border border-border rounded-xl p-4 shadow-sm mt-6 pl-6">
            {/* Header Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                {/* Time Range Selector */}
                <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-lg">
                    {timeRanges.map((range) => (
                        <button
                            key={range}
                            onClick={() => setActiveRange(range)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeRange === range
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-background hover:text-foreground"
                                }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>

                {/* Chart Type Toggles */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setChartType("area")}
                        className={`p-2 rounded-md transition-colors ${chartType === "area"
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/50"
                            }`}
                    >
                        <FaChartLine />
                    </button>
                    <button
                        onClick={() => setChartType("bar")}
                        className={`p-2 rounded-md transition-colors ${chartType === "bar"
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/50"
                            }`}
                    >
                        <FaChartBar />
                    </button>
                </div>
            </div>

            {/* Chart Area */}
            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === "area" ? (
                        <AreaChart
                            data={data}
                            margin={{
                                top: 10,
                                right: 20,
                                left: 0,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#444" opacity={0.15} />
                            <XAxis
                                dataKey="time"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                orientation="left"
                                domain={['auto', 'auto']}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                                tickFormatter={(value) => `$${value / 1000}k`}
                                dx={-10}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "var(--popover)",
                                    borderColor: "var(--border)",
                                    borderRadius: "8px",
                                }}
                                itemStyle={{ color: "var(--foreground)" }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#3B82F6"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorValue)"
                            />
                        </AreaChart>
                    ) : (
                        <BarChart
                            data={data}
                            margin={{
                                top: 10,
                                right: 20,
                                left: 0,
                                bottom: 0,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#444" opacity={0.15} />
                            <XAxis
                                dataKey="time"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                orientation="left"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                                dx={-10}
                            />
                            <Tooltip
                                cursor={{ fill: "transparent" }}
                                contentStyle={{
                                    backgroundColor: "var(--popover)",
                                    borderColor: "var(--border)",
                                    borderRadius: "8px",
                                }}
                                itemStyle={{ color: "var(--foreground)" }}
                            />
                            <Bar
                                dataKey="volume"
                                fill="#3B82F6"
                                radius={[4, 4, 0, 0]}
                                barSize={40}
                            />
                        </BarChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
};
