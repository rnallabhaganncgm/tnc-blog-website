import React from "react";

interface SectionHeaderProps {
  title: string;
  subTitle: string;
}

const SectionHeader = ({ title, subTitle }: SectionHeaderProps) => {
  return (
    <div className="relative">
      <h1 className="text-4xl text-chip-bg absolute bottom-3.5  left-0 font-medium">
        {title}
      </h1>

      <div className="flex flex-row items-center space-x-1 ">
        <div className="w-2 h-5 bg-primary z-10"></div>
        <h1 className="text-2xl font-semibold z-10 ">{subTitle}</h1>
      </div>
    </div>
  );
};

export default SectionHeader;
