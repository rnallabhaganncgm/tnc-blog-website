"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import {
    Card,
    CardHeader,
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { BookOpen } from "lucide-react"
import { VscTriangleRight } from "react-icons/vsc"

type Props = {
    imageUrl: string
    title: string
    dateHuman: string
    dateFull: string
    readTime: string
    slug: string
}

export default function AuthorPostCard({
    imageUrl,
    title,
    dateHuman,
    dateFull,
    readTime,
    slug,
}: Props) {
    return (
        <Card className="rounded-xl overflow-hidden p-0 border gap-0">

            {/* IMAGE */}
            <CardHeader className="p-[0.88rem] gap-0">
                <div className="relative h-48 w-full">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover rounded-2xl"
                    />
                </div>
            </CardHeader>

            {/* TITLE + DESCRIPTION */}
            <CardContent className="px-4 pt-2 pb-0 gap-0 mb-5">
                <Link
                    href={slug}
                    className="text-base font-medium mb-2 hover:text-primary line-clamp-2"
                >
                    {title}
                </Link>


            </CardContent>

            {/* FOOTER */}
            <CardFooter className="px-4 pb-4 gap-0 flex flex-col space-y-5">
                <div className="flex flex-wrap items-center justify-between w-full text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <span>{dateHuman}</span>
                        <span className="mx-1">•</span>
                        <span>{dateFull}</span>
                    </div>

                    <div className="flex items-center gap-2 mt-2 sm:mt-0">
                        <BookOpen className="w-4 h-4" />
                        <span>{readTime}</span>
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-between w-full text-[0.8125rem] text-muted-foreground">
                    <div className="flex items-center font-light">
                        <span>By Karthik Sharma </span>


                    </div>

                    <div className="flex items-center gap-2 mt-2 sm:mt-0">

                        <div className="flex text-secondary-text space-x-1 items-center text-[0.8125rem] ">
                            <span>News</span>
                            <VscTriangleRight />
                            <span>Market News</span>
                        </div>
                    </div>
                </div>

            </CardFooter>

        </Card>
    )
}
