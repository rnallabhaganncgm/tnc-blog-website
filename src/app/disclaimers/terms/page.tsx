import DisclaimerLayout from "@/views/disclaimers/disclaimer-layout";

export default function TermsPage() {
  return (
    <DisclaimerLayout
      title="Terms and Conditions"
      intro="By accessing CryptoCoin, you agree to these terms."
      sections={[
        {
          title: "Platform Usage",
          content:
            "Users must comply with applicable laws and regulations.",
        },
        {
          title: "User Responsibilities",
          content: [
            "Provide accurate information",
            "Avoid misuse of the platform",
          ],
        },
        {
          title: "Limitation of Liability",
          content:
            "CryptoCoin is not liable for financial losses.",
        },
      ]}
    />
  );
}
