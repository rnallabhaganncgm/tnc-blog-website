"use client"
import Link from "next/link"


type TermsCardProps = {
    icon: React.ReactNode
    title: string
    description: string
    link: string
    linkLabel: string
}

export function DisclaimerCard({
    icon,
    title,
    description,
    link,
    linkLabel,
}: TermsCardProps) {
    return (
        <div className="w-full p-8 rounded-[1rem] bg-muted border flex flex-col justify-center shadow-sm">
            <div className="mb-4">{icon}</div>
            <h2 className="text-2xl font-semibold mb-2">{title}</h2>
            <p className="text-muted-foreground mb-6">{description}</p>
            <Link
                href={link}
                className="text-primary text-lg font-medium flex items-center gap-2 hover:underline"
            >
                {linkLabel}
                <span>&rarr;</span>
            </Link>
        </div>
    )
}
