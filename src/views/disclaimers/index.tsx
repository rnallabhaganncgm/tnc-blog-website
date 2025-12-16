import MaxWidthWrapper from "@/components/max-width-wrapper";
import React from "react";
import { DisclaimerCard } from "./disclaimer-card";
import { FileText } from "lucide-react";

export const Disclaimers = () => {
  return (
    <div className="mt-5 mb-10">
      <MaxWidthWrapper>
        <h1 className="text-3xl font-semibold mb-6">Disclaimer</h1>

        <p className="text-secondary-text text-base font-normal mb-8">
          We’re committed to transparency — explore how our legal terms protect your
          financial interests and data.
        </p>

        {/* ⭐ 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
          <DisclaimerCard
            icon={<FileText className="text-primary" size={48} />}
            title="Terms and Conditions"
            description="Legal terms governing platform usage and user responsibilities"
            link="/terms"
            linkLabel="Read Terms"
          />

          <DisclaimerCard
            icon={<FileText className="text-primary" size={48} />}
            title="Privacy Policy"
            description="How we collect, use, and protect your personal information"
            link="/privacy"
            linkLabel="Read Privacy Policy"
          />

          <DisclaimerCard
            icon={<FileText className="text-primary" size={48} />}
            title="Cookie Policy"
            description="Details on our use of cookies and your choices regarding them"
            link="/cookies"
            linkLabel="Read Cookie Policy"
          />

          <DisclaimerCard
            icon={<FileText className="text-primary" size={48} />}
            title="Risk Disclosure"
            description="Important information about the risks associated with our services"
            link="/risk-disclosure"
            linkLabel="Read Risk Disclosure"
          />
        </div>
      </MaxWidthWrapper>
    </div>
  );
};
