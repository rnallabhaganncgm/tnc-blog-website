"use client";

import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { BookOpen, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import SectionHeader from "@/components/section-header";

/* =========================
   TEMP UI DATA (UI ONLY)
========================= */

const posts = [
  {
    id: 1,
    title: "Bitcoin Market Shows Strong Recovery Signals",
    slug: "/news/bitcoin-market-recovery",
    image: "/assets/related-1.png",
    date: "Mar 12, 2025",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Ethereum Upgrade Could Reduce Gas Fees",
    slug: "/news/ethereum-upgrade-gas-fees",
    image: "/assets/related-2.png",
    date: "Mar 10, 2025",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Web3 Startups Attract New Investors in 2025",
    slug: "/news/web3-startups-investment",
    image: "/assets/related-3.png",
    date: "Mar 08, 2025",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "Crypto Regulations Tighten Across Europe",
    slug: "/news/crypto-regulations-europe",
    image: "/assets/related-2.png",
    date: "Mar 05, 2025",
    readTime: "7 min read",
  },
];

const RelatedNews = () => {
  return (
    <div className="mx-auto">
      <div className="flex justify-between items-center mb-8">
        <SectionHeader title="" subTitle="Related News" />
        <Button
          variant="outline"
          className="flex items-center gap-2 rounded-md border border-black px-3 py-2 text-sm"
        >
          More Articles <StickyNote />
        </Button>
      </div>

      <div
        className="
          grid grid-cols-1 gap-5
          md:flex md:overflow-x-auto md:snap-x md:snap-mandatory md:pb-4
          lg:grid lg:grid-cols-4 lg:overflow-visible
          scrollbar-hide
        "
      >
        {posts.map((post) => (
          <div
            key={post.id}
            className="md:w-1/2 md:flex-shrink-0 md:snap-start lg:w-auto"
          >
            <Card className="rounded-xl overflow-hidden p-0 border h-full">
              <CardHeader className="p-[0.88rem]">
                <div className="relative h-48 w-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover rounded-2xl"
                  />
                </div>
              </CardHeader>

              <CardContent className="px-4 pt-2 pb-0">
                <Link
                  href={post.slug}
                  className="block text-base font-medium mb-2 hover:text-primary line-clamp-2"
                >
                  {post.title}
                </Link>
              </CardContent>

              <CardFooter className="px-4 pb-4">
                <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedNews;
