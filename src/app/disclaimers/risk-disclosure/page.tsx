import DisclaimerLayout from "@/views/disclaimers/disclaimer-layout";

export default function RiskDisclosurePage() {
  return (
    <DisclaimerLayout
      title="Risk Disclosure"
      intro="Cryptocurrency investments involve risk."
      sections={[
        {
          title: "Market Risk",
          content:
            "Crypto markets are volatile and unpredictable.",
        },
        {
          title: "No Financial Advice",
          content:
            "Information provided is for educational purposes only.",
        },
      ]}
    />
  );
}
