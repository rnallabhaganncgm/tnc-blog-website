import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyTakeaways = [
  "Spot Bitcoin ETFs saw $4.6B in trading volume during first week",
  "11 ETFs approved simultaneously, creating competitive fee environment",
  "Institutional custody solutions now regulated under traditional finance framework",
  "This approval sets precedent for future crypto ETF applications",
  "Long-term impact on Bitcoin scarcity and price dynamics",
  "Regulatory clarity still needed for other digital assets",
  "Education gap remains for financial advisors",
];

const resources = [
  {
    title: "SEC Official Approval Document",
    url: "#",
  },
  {
    title: "ETF Trading Volume Dashboard",
    url: "#",
  },
  {
    title: "Institutional Adoption Report 2024",
    url: "#",
  },
];

const sponsors = ["Ledger"];

export const EpisodeNotesSection = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Episode Notes</h2>

      {/* Key Takeaways */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="space-y-2">
          {keyTakeaways.map((takeaway, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-muted-foreground">{takeaway}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Links & Resources */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Links & Resources</h3>
        <div className="space-y-2">
          {resources.map((resource, index) => (
            <Link
              key={index}
              href={resource.url}
              className="flex items-center gap-2 text-primary hover:underline"
              target="_blank"
            >
              {resource.title}
              <ExternalLink className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </div>

      {/* Sponsors */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Sponsors</h3>
        <div className="space-y-2">
          {sponsors.map((sponsor, index) => (
            <p key={index} className="text-muted-foreground pl-6">
              {sponsor}
            </p>
          ))}
        </div>
      </div>

      {/* Read Full Transcript */}
      <div>
        <Button variant="outline" className="w-full sm:w-auto">
          Read Full Transcript
        </Button>
      </div>
    </div>
  );
};
