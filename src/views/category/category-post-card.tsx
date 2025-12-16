"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter,
} from "@/components/ui/card"
import { BookOpen } from "lucide-react"

type BlogNewsCardProps = {
    imageUrl: string
    title: string
    description: string
    publishedAgo: string
    publishedDate: string
    readTime: string
    link: string
}

export function CategoryPostCard({
    imageUrl,
    title,
    description,
    publishedAgo,
    publishedDate,
    readTime,
    link,
}: BlogNewsCardProps) {
    return (
        <Card className="w-full h-[12.1875rem] flex flex-row rounded-2xl overflow-hidden p-[0.88rem] gap-[1.5rem]">

            {/* LEFT - IMAGE */}
            <CardContent className="p-0 h-full">
                <Link href={link} className="block w-full h-full aspect-video rounded-2xl overflow-hidden">
                    <Image
                        src={imageUrl}
                        alt={title}
                        width={300}
                        height={200}
                        className="w-full h-full object-cover"
                    />
                </Link>
            </CardContent>

            {/* RIGHT - CONTENT */}
            <div className="flex flex-col justify-between flex-1">

                {/* TITLE + DESCRIPTION */}
                <CardHeader className="p-0">
                    <CardTitle className="text-sm font-medium">{title}</CardTitle>
                    <CardDescription className="text-xs">
                        {description}
                    </CardDescription>
                </CardHeader>

                {/* FOOTER */}
                <CardFooter className="p-0 pt-2 text-xs text-muted-foreground">
                    <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-1">
                            <span>{publishedAgo}</span>
                            <span className="mx-1">•</span>
                            <span>{publishedDate}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            <span>{readTime}</span>
                        </div>
                    </div>
                </CardFooter>

            </div>
        </Card>
    )
}
