import Image from "next/image";
import Link from "next/link";
import { FaTelegramPlane, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

interface TeamMemberCardProps {
    name: string;
    role: string;
    imageSrc: string;
    socials?: {
        twitter?: string;
        telegram?: string;
        linkedin?: string;
    };
}

export const TeamMemberCard = ({ name, role, imageSrc, socials }: TeamMemberCardProps) => {
    return (
        <div className="flex flex-col items-center group">
            {/* Image Container with Custom Background */}
            <div className="relative w-full max-w-xs mb-6 pt-12">
                {/* Black Background Shape */}
                <div className="absolute bottom-0 left-0 w-full h-3/4 bg-[#1A1A1A] rounded-[2.5rem] z-0 transition-transform duration-300 group-hover:scale-[1.02]"></div>

                {/* Person Image */}
                <div className="relative z-10 flex justify-center px-4">
                    <Image
                        src={imageSrc}
                        alt={name}
                        width={400}
                        height={500}
                        className="w-full h-auto object-contain drop-shadow-xl"
                    />
                </div>
            </div>

            {/* Info Section */}
            <div className="text-center space-y-2">
                <h3 className="text-xl font-bold text-foreground">{name}</h3>
                <p className="text-base text-secondary-text font-normal">{role}</p>

                {/* Social Icons */}
                <div className="flex items-center justify-center gap-6 mt-4 pt-2">
                    {socials?.twitter && (
                        <Link href={socials.twitter} className="text-foreground hover:text-primary transition-colors">
                            <FaXTwitter className="text-3xl" />
                        </Link>
                    )}
                    {socials?.telegram && (
                        <Link href={socials.telegram} className="text-foreground hover:text-primary transition-colors">
                            <FaTelegramPlane className="text-3xl" />
                        </Link>
                    )}
                    {socials?.linkedin && (
                        <Link href={socials.linkedin} className="text-foreground hover:text-primary transition-colors">
                            <FaLinkedinIn className="text-3xl" />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};
