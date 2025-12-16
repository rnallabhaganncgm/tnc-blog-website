"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"

type MailCardProps = {
  title: string
  description: string
  email: string
}

export function MailCard({
  title,
  description,
  email,
}: MailCardProps) {
  return (
    <Card className="h-[20rem] w-auto rounded-t-none rounded-b-xl border border-border pt-3 pb-6 px-6 relative">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-primary rounded-none" />
      <CardContent className="pt-6 pb-0 px-0 flex flex-col justify-between h-full">
        <div>
          <h2 className="text-[1.75rem] font-medium mb-3">{title}</h2>
          <p className="text-base text-muted-foreground mb-8">{description}</p>
        </div>
        <div className="mt-auto">
          <span className="bg-[#09C1BF33] px-2 py-1 text-base tracking-tighter">
            <a
              href={`mailto:${email}`}
              className="underline text-foreground hover:text-primary transition-colors duration-200"
            >
              {email}
            </a>
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
