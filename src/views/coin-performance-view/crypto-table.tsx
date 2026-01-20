"use client"

import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FiSearch } from "react-icons/fi";
import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const filters = ["All", "Stablecoins", "DeFi", "NFTs", "Gaming"];

const cryptoData = [
    {
        rank: 1,
        name: "Tether",
        // ... (omitting lines for brevity in prompt logic, but I must match exact context for replace)
        // I will just replace the top part and then the bottom part separately if needed, or do it in one if safe.
        // The file is 348 lines. replace_file_content works on contiguous blocks.
        // I need:
        // 1. Line 16: imports.
        // 2. Line 184: state.
        // 3. Line 218: JSX.
        // This requires `multi_replace_file_content`.

        // But wait, the previous tool `replace_file_content` is safer if I can target large blocks.
        // I'll try `multi_replace_file_content`.
        symbol: "USDT",
        price: "$0.9999",
        change24h: "+0.0%",
        change7d: "+0.0%",
        change30d: "-0.0%",
        marketCap: "$184.04B",
        volume24h: "$181.96B",
        ath: "$1.22",
        fromAth: "-18%",
        logo: "https://cryptologos.cc/logos/tether-usdt-logo.svg?v=040"
    },
    {
        rank: 2,
        name: "USD Coin",
        symbol: "USDC",
        price: "$1.00",
        change24h: "+0.0%",
        change7d: "+0.0%",
        change30d: "0.0%",
        marketCap: "$58.32B",
        volume24h: "$21.85B",
        ath: "$1.18",
        fromAth: "-15%",
        logo: "https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=040"
    },
    {
        rank: 3,
        name: "Wrapped Ether",
        symbol: "WETH",
        price: "$3087.45",
        change24h: "-2.8%",
        change7d: "+8.5%",
        change30d: "-15.2%",
        marketCap: "$8.95B",
        volume24h: "$4.32B",
        ath: "$4891.70",
        fromAth: "-37%",
    },
    {
        rank: 4,
        name: "Chainlink",
        symbol: "LINK",
        price: "$14.87",
        change24h: "-5.2%",
        change7d: "+12.3%",
        change30d: "-8.9%",
        marketCap: "$9.25B",
        volume24h: "$1.18B",
        ath: "$52.88",
        fromAth: "-72%",
    },
    {
        rank: 5,
        name: "Uniswap",
        symbol: "UNI",
        price: "$8.92",
        change24h: "-7.3%",
        change7d: "-3.4%",
        change30d: "-12.5%",
        marketCap: "$6.72B",
        volume24h: "$892.00M",
        ath: "$44.97",
        fromAth: "-80%",
    },
    {
        rank: 6,
        name: "Wrapped Bitcoin",
        symbol: "WBTC",
        price: "$96825.30",
        change24h: "-1.5%",
        change7d: "+5.8%",
        change30d: "-3.2%",
        marketCap: "$15.46B",
        volume24h: "$3.21B",
        ath: "$108353.00",
        fromAth: "-11%",
    },
    {
        rank: 7,
        name: "Dai",
        symbol: "DAI",
        price: "$0.9994",
        change24h: "+0.1%",
        change7d: "-0.0%",
        change30d: "+0.0%",
        marketCap: "$5.28B",
        volume24h: "$780.00M",
        ath: "$1.23",
        fromAth: "-19%",
    },
    {
        rank: 8,
        name: "Polygon",
        symbol: "MATIC",
        price: "$0.5423",
        change24h: "-9.2%",
        change7d: "-15.6%",
        change30d: "-28.4%",
        marketCap: "$5.02B",
        volume24h: "$645.00M",
        ath: "$2.92",
        fromAth: "-81%",
    },
    {
        rank: 9,
        name: "Shiba Inu",
        symbol: "SHIB",
        price: "$0.00002",
        change24h: "-12.8%",
        change7d: "-18.9%",
        change30d: "-35.6%",
        marketCap: "$14.65B",
        volume24h: "$2.34B",
        ath: "$0.00009",
        fromAth: "-71%",
    },
    {
        rank: 10,
        name: "Lido Staked Ether",
        symbol: "stETH",
        price: "$3085.12",
        change24h: "-2.7%",
        change7d: "+8.3%",
        change30d: "-15.0%",
        marketCap: "$28.94B",
        volume24h: "$1.82B",
        ath: "$4829.57",
        fromAth: "-36%",
    },
];

const getChangeColor = (value: string) => {
    if (value.startsWith("+")) return "text-[#22C55E] bg-[#22C55E]/10";
    if (value.startsWith("-") && value !== "-0.0%") return "text-[#EF4444] bg-[#EF4444]/10";
    if (value === "-0.0%" || value === "0.0%") return "text-[#EF4444] bg-[#EF4444]/10";
    return "text-muted-foreground";
};

const getBadgeStyles = (value: string) => {
    if (value.startsWith("+")) return "bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/20 border-none font-medium px-2 py-0.5 rounded";
    if (value.startsWith("-") && value !== "-0.0%") return "bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 border-none font-medium px-2 py-0.5 rounded";
    if (value === "-0.0%" || value === "0.0%") return "bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 border-none font-medium px-2 py-0.5 rounded";
    return "bg-muted text-muted-foreground hover:bg-muted/80 border-none font-medium px-2 py-0.5 rounded";
}


const data = [...cryptoData, ...cryptoData, ...cryptoData, ...cryptoData, ...cryptoData].map((item, index) => ({ ...item, rank: index + 1 }));

export const CryptoTable = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [rotation, setRotation] = useState(0);

    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / rowsPerPage);

    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = Math.min(startIndex + rowsPerPage, totalItems);

    const currentData = data.slice(startIndex, endIndex);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    return (
        <div className="flex flex-col gap-4 mt-8">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-card p-2 rounded-xl border border-border">
                <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
                    {filters.map((filter) => (
                        <Button
                            key={filter}
                            variant="ghost"
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-lg px-4 py-2 h-auto text-sm font-medium transition-all ${activeFilter === filter
                                ? "bg-[#00C2CB] text-white hover:bg-[#00C2CB]/90 hover:text-white"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                }`}
                        >
                            {filter}
                        </Button>
                    ))}
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 text-muted-foreground hover:text-foreground"
                        onClick={() => setRotation(rotation + 360)}
                    >
                        <RefreshCw
                            className="h-4 w-4 transition-transform duration-700 ease-in-out"
                            style={{ transform: `rotate(${rotation}deg)` }}
                        />
                    </Button>
                    <div className="relative w-full sm:w-[300px]">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search tokens..."
                            className="pl-9 bg-transparent border-gray-200 dark:border-gray-800 rounded-lg focus-visible:ring-1 focus-visible:ring-offset-0"
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-border shadow-sm bg-card overflow-hidden">
                <Table>
                    <TableHeader className="bg-muted/30">
                        <TableRow>
                            <TableHead className="w-[50px] font-semibold text-xs uppercase tracking-wider">#</TableHead>
                            <TableHead className="font-semibold text-xs uppercase tracking-wider">Name</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">Price</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">24H %</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">7D %</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">30D %</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">Market Cap</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">24H Volume</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">ATH</TableHead>
                            <TableHead className="text-right font-semibold text-xs uppercase tracking-wider">% From ATH</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentData.map((coin, index) => (
                            <TableRow
                                key={`${coin.name}-${index}`}
                                className={`hover:bg-muted/20 border-b border-border/50 ${index % 2 !== 0 ? "bg-[#F8F9FB]/30 dark:bg-[#1E1E1E]/30" : "bg-card"
                                    }`}
                            >
                                <TableCell className="font-medium text-muted-foreground w-[50px]">{coin.rank}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        {/* Placeholder for Icon */}
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white
                                        ${coin.name === 'Tether' ? 'bg-[#26A17B]' :
                                                coin.name === 'USD Coin' ? 'bg-[#2775CA]' :
                                                    coin.name === 'Wrapped Ether' ? 'bg-[#627EEA]' :
                                                        coin.name === 'Chainlink' ? 'bg-[#2A5ADA]' :
                                                            coin.name === 'Uniswap' ? 'bg-[#FF007A]' :
                                                                coin.name === 'Wrapped Bitcoin' ? 'bg-[#F7931A]' :
                                                                    coin.name === 'Dai' ? 'bg-[#F5AC37]' :
                                                                        coin.name === 'Polygon' ? 'bg-[#8247E5]' :
                                                                            coin.name === 'Shiba Inu' ? 'bg-[#FFA409]' :
                                                                                'bg-[#00A3FF]'
                                            }`}>
                                            {coin.symbol[0]}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-medium text-base text-foreground">{coin.name}</span>
                                            <span className="text-xs text-muted-foreground">{coin.symbol}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-bold text-base tabular-nums">{coin.price}</TableCell>
                                <TableCell className="text-right">
                                    <Badge className={getBadgeStyles(coin.change24h)}>{coin.change24h}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Badge className={getBadgeStyles(coin.change7d)}>{coin.change7d}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Badge className={`${getBadgeStyles(coin.change30d)} !bg-transparent !border-none !shadow-none ${getChangeColor(coin.change30d).split(' ')[0]}`}>{coin.change30d}</Badge>
                                </TableCell>
                                <TableCell className="text-right text-muted-foreground tabular-nums">{coin.marketCap}</TableCell>
                                <TableCell className="text-right text-muted-foreground tabular-nums">{coin.volume24h}</TableCell>
                                <TableCell className="text-right text-muted-foreground tabular-nums">{coin.ath}</TableCell>
                                <TableCell className="text-right">
                                    <Badge className="bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 border-none font-medium px-2 py-0.5 rounded">{coin.fromAth}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-4 rounded-xl border border-border bg-[#F8F9FB] dark:bg-[#1E1E1E] mt-2 shadow-sm relative">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Rows per page</span>
                    <Select
                        value={rowsPerPage.toString()}
                        onValueChange={(value) => {
                            setRowsPerPage(Number(value));
                            setCurrentPage(1);
                        }}
                    >
                        <SelectTrigger className="h-8 w-20">
                            <SelectValue placeholder={rowsPerPage} />
                        </SelectTrigger>
                        <SelectContent side="top">
                            {[5, 10, 20, 50].map((pageSize) => (
                                <SelectItem key={pageSize} value={`${pageSize}`}>
                                    {pageSize}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <span className="text-sm font-medium text-muted-foreground sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    {startIndex + 1}-{endIndex} of {totalItems}
                </span>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};
