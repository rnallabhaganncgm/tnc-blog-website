import DisclaimerLayout from "@/views/disclaimers/disclaimer-layout";

export default function CookiePolicyPage() {
  return (
    <DisclaimerLayout
      title="Cookie Policy"
      intro="This policy explains how we use cookies."
      sections={[
        {
          title: "What Are Cookies",
          content:
            "Cookies are small files stored on your device.",
        },
        {
          title: "Types of Cookies",
          content: [
            "Essential",
            "Analytics",
            "Preference",
          ],
        },
      ]}
    />
  );
}
