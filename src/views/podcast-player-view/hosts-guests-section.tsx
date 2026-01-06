import Image from "next/image";
import { Twitter, Linkedin } from "lucide-react";
import Link from "next/link";

interface HostGuest {
  name: string;
  role: string;
  description: string;
  image: string;
  type: "Host" | "Guest";
  twitter?: string;
  linkedin?: string;
}

const personnel: HostGuest[] = [
  {
    name: "Sarah Chen",
    role: "Chief Crypto Correspondent",
    description:
      "Sarah has been covering blockchain and cryptocurrency since 2016. She brings deep technical expertise and journalistic integrity to every episode.",
    image: "/assets/sarah-chen.jpg",
    type: "Host",
    twitter: "sarahchen",
    linkedin: "sarahchen",
  },
];

export const HostsGuestsSection = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Hosts & Guests</h2>
      <div className="space-y-4">
        {personnel.map((person, index) => (
          <div
            key={index}
            className="bg-secondary/20 rounded-2xl p-6 relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{person.name}</h3>
                    <p className="text-muted-foreground">{person.role}</p>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-secondary/50 px-2 py-1 rounded">
                    {person.type}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-3xl">
                  {person.description}
                </p>
                <div className="flex items-center gap-4 pt-2">
                  {person.twitter && (
                    <Link
                      href={`https://twitter.com/${person.twitter}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Twitter className="h-4 w-4" />@{person.twitter}
                    </Link>
                  )}
                  {person.linkedin && (
                    <Link
                      href={`https://linkedin.com/in/${person.linkedin}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
