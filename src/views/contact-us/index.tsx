"use client"

import MaxWidthWrapper from "@/components/max-width-wrapper"
import React from "react"
import { MailCard } from "@/views/contact-us/mail-card"
import { Separator } from "@/components/ui/separator"
import { ContactFormCard } from "./contact-form"
import { FaqAccordion } from "./faq-accordian"

export const ContactUs = () => {
    return (
        <>
            <MaxWidthWrapper>
                <h1 className="text-3xl font-medium mb-2 mt-10">Contact Us</h1>
                <p className="text-base text-muted-foreground mb-12 font-normal">
                    We’re here to assist you with any questions or inquiries. Kindly refer to the appropriate contact information.
                </p>
                <div className="w-full flex flex-col gap-8 md:flex-row">
                    <div className="flex-1 min-w-0">
                        <MailCard
                            title="Event Inquiries"
                            description="Email us for all event-related information and support."
                            email="events@thenewscrypto.com"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <MailCard
                            title="Support"
                            description="For technical issues or platform access support, write to us."
                            email="support@thenewscrypto.com"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <MailCard
                            title="Partnerships"
                            description="Reach out for collaboration and partnership opportunities."
                            email="partners@thenewscrypto.com"
                        />
                    </div>
                </div>
            </MaxWidthWrapper>
            <Separator className="w-full bg-[#00000029] my-15" />
            <MaxWidthWrapper>
                <div className="flex justify-center" >
                    <ContactFormCard />
                </div>

                <div className=" w-full mt-10 flex justify-between gap-10  ">
                    <div className="space-y-3 w-full max-w-sm flex-shrink-0">
                        <h2 className=" flex line-clamp-2 text-foreground text-5xl font-medium">
                            Do you have questions?
                        </h2>
                        <p className="flex line-clamp-2 text-secondary-text text-base">Find quick answers to the most common questions about our services, features, and support. </p>
                    </div>
                    <div className="">
                        <FaqAccordion />
                    </div>
                </div>
            </MaxWidthWrapper>
        </>
    )
}
