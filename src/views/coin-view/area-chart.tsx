"use client"

import { Area, AreaChart, XAxis } from "recharts"
import React from "react"

import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
    { time: "00:00", price: 35200 },
    { time: "01:00", price: 36800 },
    { time: "02:00", price: 34100 },
    { time: "03:00", price: 35700 },
    { time: "04:00", price: 52000 },
    { time: "05:00", price: 29800 },
    { time: "06:00", price: 41000 },
    { time: "07:00", price: 38600 },
    { time: "08:00", price: 61000 },
    { time: "09:00", price: 40200 },
    { time: "10:00", price: 42000 },
    { time: "11:00", price: 39500 },
    { time: "12:00", price: 47000 },
    { time: "13:00", price: 45200 },
    { time: "14:00", price: 31500 },
    { time: "15:00", price: 40200 },
    { time: "16:00", price: 36300 },
    { time: "17:00", price: 54000 },
    { time: "18:00", price: 33000 },
    { time: "19:00", price: 37200 },
    { time: "20:00", price: 40500 },
    { time: "21:00", price: 38700 },
    { time: "22:00", price: 57500 },
    { time: "23:00", price: 42100 },
]

const chartConfig = {
    price: {
        label: "Price",
        color: "var(--chart)",
    },
} satisfies ChartConfig

export const ChartAreaGradient = () => {
    return (
        <>
    

            <ChartContainer config={chartConfig} className="w-full h-full">
                <AreaChart data={chartData}>
                    <XAxis dataKey="time" hide />

                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                    />

                    {/* 🔥 Your exact gradient in SVG form */}
                    <defs>
                        <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                            {/* Start strong but not solid */}
                            <stop offset="0%" stopColor="#E74C3C" stopOpacity="0.65" />

                            {/* Mid fade */}
                            <stop offset="28.5%" stopColor="#E74C3C" stopOpacity="0.25" />

                            {/* Fully transparent near bottom */}
                            <stop offset="100%" stopColor="#FFF" stopOpacity="0" />
                        </linearGradient>
                    </defs>


                    <Area
                        dataKey="price"
                        type="natural"
                        stroke="#E74C3C"
                        fill="url(#fillPrice)"
                        fillOpacity={10}
                        strokeWidth={2}
                    />
                </AreaChart>
            </ChartContainer>
        
        </>
    )
}
