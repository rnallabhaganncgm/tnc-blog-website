"use client";

import Link from "next/link";
import { FileText } from "lucide-react";

type DisclaimerCardProps = {
  icon?: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkLabel: string;
};

export function DisclaimerCard({
  icon,
  title,
  description,
  link,
  linkLabel,
}: DisclaimerCardProps) {
  return (
    <Link
      href={link}
      className="w-full p-8 rounded-[1rem] bg-muted border flex flex-col justify-center shadow-sm hover:shadow-md transition"
    >
      <div className="mb-4">
        {icon ?? <FileText size={48} className="text-primary" />}
      </div>

      <h2 className="text-2xl font-semibold mb-2">
        {title}
      </h2>

      <p className="text-muted-foreground mb-6">
        {description}
      </p>

      <span className="text-primary text-lg font-medium flex items-center gap-2">
        {linkLabel}
        <span>&rarr;</span>
      </span>
    </Link>
  );
}
