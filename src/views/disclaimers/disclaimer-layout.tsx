import MaxWidthWrapper from "@/components/max-width-wrapper";

type Section = {
  title: string;
  content: string | string[];
};

type Props = {
  title: string;
  intro: string;
  sections: Section[];
};

export default function DisclaimerLayout({
  title,
  intro,
  sections,
}: Props) {
  return (
    <MaxWidthWrapper>
      <div className="max-w-4xl py-16">
        <h1 className="text-4xl font-semibold mb-4">
          {title}
        </h1>

        <div className="w-24 h-1 bg-primary mb-8" />

        <p className="text-secondary-text mb-10 leading-relaxed">
          {intro}
        </p>

        <div className="space-y-8 text-sm leading-7 text-secondary-text">
          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="font-semibold text-black mb-2">
                {index + 1}. {section.title}
              </h2>

              {Array.isArray(section.content) ? (
                <ul className="list-disc pl-6 space-y-1">
                  {section.content.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{section.content}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </MaxWidthWrapper>
  );
}
