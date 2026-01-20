import DisclaimerLayout from "@/views/disclaimers/disclaimer-layout";

export default function PrivacyPolicyPage() {
  return (
    <DisclaimerLayout
      title="Privacy Policy"
      intro="We value your privacy and are committed to safeguarding your personal data."
      sections={[
        {
          title: "Information We Collect",
          content: [
            "Name and email address",
            "Browser and device information",
            "Usage analytics",
          ],
        },
        {
          title: "How We Use Data",
          content:
            "To improve services, communication, and security.",
        },
        {
          title: "Data Security",
          content:
            "We use industry-standard safeguards to protect your data.",
        },
      ]}
    />
  );
}
