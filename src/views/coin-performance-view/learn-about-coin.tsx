import Image from "next/image";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import Link from "next/link";

interface Article {
    title: string;
    image: string;
    date: string;
    relativeDate: string;
    readTime: string;
    link: string;
}

const articles: Article[] = [
    {
        title: "Ripple's Legal Victory Boosts XRP Price by 15%",
        image: "/trending-news.png",
        date: "Nov 11, 2024",
        relativeDate: "10 mins ago",
        readTime: "6 mins read",
        link: "#",
    },
    {
        title: "Cardano's New Update Promises Enhanced Smart Contract Features",
        image: "/trending-news.png",
        date: "Nov 11, 2024",
        relativeDate: "15 mins ago",
        readTime: "7 mins read",
        link: "#",
    },
    {
        title: "Bitcoin Surges Past $40k as Institutional Interest Grows",
        image: "/trending-news.png",
        date: "Nov 10, 2024",
        relativeDate: "1 hour ago",
        readTime: "5 mins read",
        link: "#",
    },
    {
        title: "Ethereum 2.0 Staking Reaches New Milestones",
        image: "/trending-news.png",
        date: "Nov 09, 2024",
        relativeDate: "3 hours ago",
        readTime: "4 mins read",
        link: "#",
    }
];

// ... imports ...

export const LearnAboutCoin = ({ coinName = "BITCOIN" }: { coinName?: string }) => {
    return (
        <div className="w-full">
            <h2 className="text-xl font-bold uppercase tracking-tight mb-4 text-center pb-2">
                LEARN ABOUT {coinName}
            </h2>

            <div className="flex flex-col gap-4">
                {articles.slice(0, 2).map((post, index) => (
                    <Card
                        key={index}
                        className="rounded-xl overflow-hidden p-0 border gap-0"
                    >
                        <CardHeader className="p-[0.88rem] gap-0">
                            <div className="relative h-48 w-full">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover rounded-2xl"
                                />
                            </div>
                        </CardHeader>
                        <CardContent className="px-4 pt-2 pb-0 gap-0">
                            <Link
                                href={post.link}
                                className="text-base font-medium mb-2 hover:text-primary line-clamp-2"
                            >
                                {post.title}
                            </Link>
                        </CardContent>
                        <CardFooter className="px-4 pb-4 gap-0">
                            <div className="flex flex-wrap items-center justify-between w-full text-xs text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <span>{post.relativeDate}</span>
                                    <span className="mx-1">•</span>
                                    <span>{post.date}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                    <BookOpen className="w-4 h-4" />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};
