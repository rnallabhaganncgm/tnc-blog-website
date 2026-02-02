import React from "react";
import PartnersLogo from "./partners-logo";

const PartnersPage = () => {
  return (
    <section className="w-full py-16 bg-white dark:bg-[#0e0e10]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-black dark:text-white relative inline-block">
          Our Partners
          <span className="block w-46 h-[4px] bg-[#20c997] mt-2"></span>
        </h2>

        <p className="mt-4 max-w-2xl text-black dark:text-gray-300 text-sm leading-relaxed">
          The News Crypto collaborates with leading crypto and global brands to
          advance innovation and explore new frontiers in the digital world.
        </p>

        <div className="mt-10">
          <PartnersLogo />
        </div>
      </div>
    </section>
  );
};

export default PartnersPage;
