interface Props {
  name: string;
  description: string;
  hashingAlgorithm?: string;
  genesisDate?: string | null;
}

export default function AboutSection({
  name,
  description,
  hashingAlgorithm,
  genesisDate,
}: Props) {
  return (
    <div className="space-y-10 bg-white dark:bg-[#0e0e10] rounded-xl border border-gray-200 dark:border-gray-800 p-8">
      <section>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 mb-4">
          ℹ️ About {name}
        </span>

        <p
          className="text-gray-700 dark:text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </section>
      <section>
        <h3 className="text-sm font-semibold tracking-wide text-gray-900 dark:text-white mb-3 uppercase">
          Creator
        </h3>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {genesisDate
            ? `${name} was launched in ${genesisDate}.`
            : `${name} is a decentralized cryptocurrency with an anonymous or distributed creator.`}
        </p>
      </section>
      {hashingAlgorithm && (
        <section>
          <h3 className="text-sm font-semibold tracking-wide text-gray-900 dark:text-white mb-3 uppercase">
            Consensus Mechanism
          </h3>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <span className="text-blue-600 font-medium">
              {hashingAlgorithm}
            </span>{" "}
            is the hashing algorithm used to secure the network and validate
            transactions.
          </p>
        </section>
      )}
    </div>
  );
}
