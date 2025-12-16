"use client"

import React, { useState } from "react"
import MaxWidthWrapper from "@/components/max-width-wrapper"
import SocialShare from "@/views/post-view/social-share"
import BlogBreadcrumb from "@/views/post-view/blog-breadcrumb"
import Subscriber from "@/views/post-view/subscriber"
import { BannerSidebar } from "@/views/post-view/banner-sidebar"
import { CategoryPostCard } from "@/views/category/category-post-card"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from "@/components/ui/pagination"
import { Separator } from "@/components/ui/separator"


const POSTS_PER_PAGE = 5

// Demo card data
const allCards = Array.from({ length: 32 }).map((_, idx) => ({
    imageUrl: "/assets/alt-2.png",
    title: `Cardano's Update #${idx + 1}`,
    description: "With its latest upgrade, Cardano is expected to improve its smart contract functionality, attracting more developers to its platform.",
    publishedAgo: "15 mins ago",
    publishedDate: "Nov 11, 2024",
    readTime: "7 mins read",
    link: `/news/cardano-update-${idx + 1}`
}))

export const Category = () => {
    const [page, setPage] = useState(1)
    const lastPage = Math.ceil(allCards.length / POSTS_PER_PAGE)
    const paginatedCards = allCards.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)

    // Helper for rendering page numbers (with ... skip)
    const renderPageNumbers = () => {
        const numbers = []
        for (let i = 1; i <= lastPage; i++) {
            if (i === 1 || i === lastPage || Math.abs(page - i) < 2) {
                numbers.push(
                    <PaginationItem key={i}>
                        <PaginationLink isActive={page === i} onClick={() => setPage(i)}>
                            {i}
                        </PaginationLink>
                    </PaginationItem>
                )
            } else if (
                (i === page - 2 && page > 3) ||
                (i === page + 2 && page < lastPage - 2)
            ) {
                numbers.push(
                    <PaginationItem key={`skip-${i}`}>
                        <span className="px-1">...</span>
                    </PaginationItem>
                )
            }
        }
        return numbers
    }

    return (
        <MaxWidthWrapper className="min-h-screen bg-background text-foreground">
            <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[auto_4fr_1.5fr] gap-8 mt-5">
                <SocialShare />
                <div className="flex flex-col space-y-10">
                    <BlogBreadcrumb categoryName={"Uncategorized"} />

                    <div className="space-y-6">

                        <div className="flex flex-col justify-start mb-8">
                            <h1 className="text-2xl font-medium text-foreground">Bitcoin News</h1>
                            <h2 className="text-base text-secondary-text mt-4">The King of Crypto</h2>
                            <Separator className="w-full bg-border my-3" />
                            <p className="text-sm text-secondary-text my-2">Bitcoin, created in 2008 by the mysterious Satoshi Nakamoto, is the world’s first and most successful cryptocurrency. Powered by blockchain technology, it operates without banks or governments — secured by miners and driven by global users. From market trends to adoption and innovation, explore how Bitcoin continues to shape the future of decentralized finance.</p>
                        </div>
                        {paginatedCards.map(card => (
                            <CategoryPostCard key={card.title} {...card} />
                        ))}
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious
                                        isActive={page > 1}
                                        onClick={() => setPage(page > 1 ? page - 1 : 1)}
                                    />
                                </PaginationItem>
                                {renderPageNumbers()}
                                <PaginationItem>
                                    <PaginationNext
                                        isActive={page < lastPage}
                                        onClick={() => setPage(page < lastPage ? page + 1 : lastPage)}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                    <Subscriber />
                </div>

                <aside className="flex flex-col space-y-6">
                    <BannerSidebar />
                </aside>
            </div>
        </MaxWidthWrapper>
    )
}
