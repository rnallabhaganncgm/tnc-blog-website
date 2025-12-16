import MaxWidthWrapper from '@/components/max-width-wrapper'
import React from 'react'
import BlogBreadcrumb from '@/views/post-view/blog-breadcrumb'
import PostCard from '@/views/author/author-post-card'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { FaLinkedinIn } from 'react-icons/fa'
import { IoMailSharp } from 'react-icons/io5'

export const AuthorView = () => {

    const allCards = Array.from({ length: 15 }).map((_, idx) => ({
        imageUrl: "/assets/alt-2.png",
        title: `Cardano's Update #${idx + 1}`,
        description:
            "With its latest upgrade, Cardano is expected to improve its smart contract functionality, attracting more developers to its platform.",
        publishedAgo: "15 mins ago",
        publishedDate: "Nov 11, 2024",
        readTime: "7 mins read",
        link: `/news/cardano-update-${idx + 1}`
    }))

    return (
        <>
            <MaxWidthWrapper>

                <div className="mx-auto mb-6">
                    <BlogBreadcrumb categoryName="Uncategorized" />
                </div>
                <div className='flex flex-row gap-10 mt-5'>
                    <div>
                        <Image
                            src="/assets/author.png"
                            alt="Author Image"
                            width={320}
                            height={480}
                            className="rounded-[0.75rem] object-cover"
                        />
                    </div>
                    <div>
                        <h1 className="text-2xl font-medium mb-2">Karthik Sharma</h1>
                        <h3 className="text-[0.75rem] text-muted-foreground mb-4">DeFi & Web3 Writer</h3>
                        <p className='text-muted-foreground text-sm text-medium'>Karthik Sharma is a blockchain researcher and market analyst at NC Global Media. With a background in finance and data analytics, he breaks down complex on-chain data into actionable insights.He has contributed analytical reports for CoinTelegraph Research and Messari and frequently speaks on market psychology in crypto investing.Disclosure: Karthik holds BTC and SOL.
                        </p>
                        <div className='flex items-start gap-2 mt-4'>
                            <FaLinkedinIn size={20} className='text-muted-foreground hover:text-primary transition-colors cursor-pointer' />
                            <IoMailSharp size={20} className='text-muted-foreground hover:text-primary transition-colors cursor-pointer' />
                    </div>
                </div>
                </div>
                
                <div className="space-y-4 justify-start mt-10 ">
                    <Separator className='w-full bg-muted-foreground' />
                    <h1 className="text-2xl font-semibold text-muted-foreground">
                        Stories by Karthik Sharma
                    </h1>
                    <Separator className='w-full bg-muted-foreground' />
                </div>

                {/* GRID SECTION */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-15">
                    {allCards.map((card, idx) => (
                        <PostCard
                            key={idx}
                            imageUrl={card.imageUrl}
                            title={card.title}
                            dateHuman={card.publishedAgo}
                            dateFull={card.publishedDate}
                            readTime={card.readTime}
                            slug={card.link}
                        />
                    ))}
                </div>

            </MaxWidthWrapper>
        </>

    )
}
