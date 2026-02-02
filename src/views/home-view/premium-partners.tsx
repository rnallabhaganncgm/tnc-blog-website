import Image from "next/image";
import SectionHeader from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { StickyNote } from "lucide-react";

const logos = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `/assets/premium-logo${i + 1}.png`,
}));

export default function PremiumPartnersPage() {
  return (
    <div className="p-6 md:p-10">
      <div className="flex justify-between items-center mb-8">
        <SectionHeader title="Partners" subTitle="Premium Partners" />
        <Button
          variant="outline"
          className="flex items-center gap-2 rounded-md border border-black dark:border-white px-3 py-2 text-sm"
        >
          More Articles <StickyNote />
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {logos.map((logo) => (
          <div
            key={logo.id}
            className="
              flex items-center justify-center
              h-18 rounded-xl
              bg-[#E6F4FF] dark:bg-gray-800
              hover:shadow-md
              transition-shadow
            "
          >
            <Image
              src={logo.src}
              alt={`Premium Partner ${logo.id}`}
              width={120}
              height={40}
              className="object-contain"
              priority
            />
          </div>
        ))}
      </div>
    </div>
  );
}
