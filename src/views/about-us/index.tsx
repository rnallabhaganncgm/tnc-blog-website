import MaxWidthWrapper from "@/components/max-width-wrapper";
import Link from "next/link";
import { FaTelegramPlane, FaYoutube, FaLinkedinIn, FaInstagram, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TeamMemberCard } from "@/views/about-us/team-member-card";

export const AboutUs = () => {
    return (
        <>
            <MaxWidthWrapper className="my-10">
                <h1 className="text-foreground text-[2rem] mb-6">About Us</h1>
                <p className="text-secondary-text text-lg mb-10">
                    We are TheNews Crypto, established in 2020 and headquartered in Dubai. Our platform specializes in delivering the latest cryptocurrency news, exchange updates, market predictions, NFT developments, and comprehensive market analysis of cryptocurrencies and the blockchain industry.

                    Our mission is to provide investors, finance professionals, and news enthusiasts worldwide with accurate, unbiased, and timely information on the rapidly evolving digital asset landscape. We are dedicated to educating our readers about the complexities and opportunities within the decentralized economy.

                    Our website attracts 500,000+ monthly visitors from 150+ countries worldwide, with a diverse audience spanning all ages, particularly from the US, Russia, Bulgaria, India, and the UK.
                </p>
                <h3
                    className="
        relative
        flex items-center justify-center
        w-full
        uppercase font-semibold text-foreground
        before:content-['']
        before:flex-1
        before:h-7
        before:bg-primary
        before:mr-4
        after:content-['']
        after:flex-1
        after:h-7
        after:bg-primary
        after:ml-4
        mb-10
      "
                >
                    Join Us
                </h3>

                <div className="flex space-x-4 justify-center mb-20">
                    {[
                        { name: "Twitter", icon: <FaXTwitter /> },
                        { name: "Telegram", icon: <FaTelegramPlane /> },
                        { name: "YouTube", icon: <FaYoutube /> },
                        { name: "LinkedIn", icon: <FaLinkedinIn /> },
                        { name: "Instagram", icon: <FaInstagram /> },
                        { name: "Facebook", icon: <FaFacebook /> },
                    ].map((social) => (
                        <Link
                            key={social.name}
                            href="#"
                            className="w-10 h-10 bg-[#282828] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                        >
                            <span className="text-xl text-white hover:text-primary">
                                {social.icon}
                            </span>
                        </Link>
                    ))}
                </div>

                <div className="bg-background flex items-center p-6 border border-border relative overflow-hidden mb-24">
                    <div className="w-1.5 h-12 bg-primary absolute left-6 sm:left-10"></div>
                    <div className="flex flex-wrap justify-between w-full ml-6 sm:ml-10 gap-y-8">
                        <div className="flex items-center gap-3">
                            <div className="text-4xl sm:text-5xl font-bold text-foreground">5M+</div>
                            <div className="leading-tight text-sm sm:text-base text-secondary-text">Monthly<br />Page Views</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-4xl sm:text-5xl font-bold text-foreground">2M+</div>
                            <div className="leading-tight text-sm sm:text-base text-secondary-text">Monthly<br />Active Users</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-4xl sm:text-5xl font-bold text-foreground">500K+</div>
                            <div className="leading-tight text-sm sm:text-base text-secondary-text">Social Media<br />Followers</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-4xl sm:text-5xl font-bold text-foreground">80K+</div>
                            <div className="leading-tight text-sm sm:text-base text-secondary-text">Newsletters<br />Subscribers</div>
                        </div>
                        <div className="w-[7.7rem] h-12 bg-primary block"></div>
                    </div>
                </div>

                <h1 className="text-foreground text-[2rem] mb-2">
                    Our Team
                </h1>
                <h3 className="text-secondary-text text-lg mb-10">
                    The people behind NC Media
                </h3>

                <Tabs defaultValue="everyone" className="w-full">
                    <TabsList className="w-full sm:w-1/2 justify-start bg-transparent p-0 h-auto rounded-none border-b border-border mb-5">
                        {['Everyone', 'Founders', 'Developers', 'Marketing', 'Community', 'Contributors'].map((tab) => (
                            <TabsTrigger
                                key={tab}
                                value={tab.toLowerCase()}
                                className="rounded-none border-b-4 border-transparent border-t-0 border-x-0 px-4 py-2 font-medium text-muted-foreground shadow-none transition-all data-[state=active]:!border-b-primary data-[state=active]:text-foreground data-[state=active]:!bg-transparent data-[state=active]:shadow-none hover:text-foreground text-sm"
                            >
                                {tab}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    {['Everyone', 'Founders', 'Developers', 'Marketing', 'Community', 'Contributors'].map((tab) => (
                        <TabsContent key={tab} value={tab.toLowerCase()} className="focus-visible:outline-none focus:outline-none">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                                    <TeamMemberCard
                                        key={item}
                                        name="Arjun Mehta"
                                        role="Founder & CEO"
                                        imageSrc="/interviewer-1.png"
                                        socials={{
                                            twitter: "#",
                                            telegram: "#",
                                            linkedin: "#",
                                        }}
                                    />
                                ))}
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>


            </MaxWidthWrapper>
        </>
    );
}
