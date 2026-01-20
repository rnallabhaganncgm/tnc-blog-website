import MaxWidthWrapper from "@/components/max-width-wrapper";
import { DisclaimerCard } from "./disclaimer-card";
import { FileText } from "lucide-react";

export default function Disclaimers() {
  return (
    <div className="mt-5 mb-10">
      <MaxWidthWrapper>
        <h1 className="text-3xl font-semibold mb-6">
          Disclaimer
        </h1>

        <p className="text-secondary-text mb-8">
          We’re committed to transparency — explore how our legal
          terms protect your interests and data.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          <DisclaimerCard
            icon={<FileText size={48} className="text-primary" />}
            title="Terms and Conditions"
            description="Legal terms governing platform usage"
            link="/disclaimers/terms"
            linkLabel="Read Terms"
          />

          <DisclaimerCard
            icon={<FileText size={48} className="text-primary" />}
            title="Privacy Policy"
            description="How we collect and protect personal information"
            link="/disclaimers/privacy"
            linkLabel="Read Privacy Policy"
          />

          <DisclaimerCard
            icon={<FileText size={48} className="text-primary" />}
            title="Cookie Policy"
            description="Details on our use of cookies"
            link="/disclaimers/cookies"
            linkLabel="Read Cookie Policy"
          />

          <DisclaimerCard
            icon={<FileText size={48} className="text-primary" />}
            title="Risk Disclosure"
            description="Important information about investment risks"
            link="/disclaimers/risk-disclosure"
            linkLabel="Read Risk Disclosure"
          />
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
