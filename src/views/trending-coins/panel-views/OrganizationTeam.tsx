import Image from "next/image";
import { FiUsers, FiGithub } from "react-icons/fi";
import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

interface CoinLinks {
  twitter_screen_name?: string;
  repos_url?: {
    github?: string[];
  };
}

interface CoinInfo {
  name?: string;
  links?: CoinLinks;
}

interface Props {
  coin?: CoinInfo;
}

const fallbackTeam = [
  {
    name: "Satoshi Nakamoto",
    role: "Creator",
    img: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Hal Finney",
    role: "Early Contributor",
    img: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Gavin Andresen",
    role: "Early Contributor",
    img: "https://i.pravatar.cc/150?img=45",
  },
  {
    name: "Laszlo Hanyecz",
    role: "Early Developer",
    img: "https://i.pravatar.cc/150?img=56",
  },
  {
    name: "Jeff Garzik",
    role: "Core Contributor",
    img: "https://i.pravatar.cc/150?img=60",
  },
];

export default function OrganizationTeam({ coin }: Props) {
  const links = coin?.links;

  return (
    <div className="bg-white dark:bg-[#0e0e10] border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-6">
      <div className="flex items-center gap-2">
        <FiUsers className="text-gray-700 dark:text-gray-300" />
        <h3 className="font-semibold text-gray-900 dark:text-white">
          {coin?.name || "Project"} Organization & Team
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {fallbackTeam.map((member) => (
          <div
            key={member.name}
            className="border border-gray-200 dark:border-gray-800 rounded-xl p-4 text-center bg-white dark:bg-[#121214] hover:shadow-md transition"
          >
            <Image
              src={member.img}
              alt={member.name}
              width={64}
              height={64}
              className="w-16 h-16 rounded-full mx-auto mb-3"
              unoptimized
            />

            <p className="font-medium text-gray-900 dark:text-white text-sm">
              {member.name}
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
              {member.role}
            </p>

            <div className="flex justify-center gap-3 text-gray-500 dark:text-gray-400">
              {links?.twitter_screen_name && (
                <a
                  href={`https://twitter.com/${links.twitter_screen_name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaXTwitter className="hover:text-white cursor-pointer" />
                </a>
              )}

              {links?.repos_url?.github &&
                links.repos_url.github.length > 0 && (
                  <a
                    href={links.repos_url.github[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub className="hover:text-white cursor-pointer" />
                  </a>
                )}

              <FaLinkedinIn className="opacity-40 cursor-not-allowed" />
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
        <p className="mb-2">Suggest an Edit · Report Listing</p>
        <p>
          Team information is curated. Social and development data is sourced
          from CoinGecko where available.
        </p>
      </div>
    </div>
  );
}
