import Image from "next/image";
import React from "react";

const logos = Array.from({ length: 12 }, (_, i) => ({
  src: `/assets/partners-logo${i + 1}.png`,
  alt: `Partner Logo ${i + 1}`,
}));

const PartnersLogo = () => {
  return (
    <div
      className="
        grid grid-cols-2
        md:grid-cols-2
        lg:grid-cols-3
        gap-6
      "
    >
      {logos.map((logo, index) => (
        <div
          key={index}
          className="
            flex items-center justify-center
            border border-gray-200 dark:border-gray-700
            bg-white dark:bg-[#0e0e10]
            rounded-sm
            h-[140px]
            transition hover:shadow-sm
          "
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={180}
            height={100}
            className="object-contain"
            priority
          />
        </div>
      ))}
    </div>
  );
};

export default PartnersLogo;
