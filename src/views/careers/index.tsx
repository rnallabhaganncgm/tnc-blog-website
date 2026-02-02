"use client";

import React, { useState, JSX } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiChevronDown, FiSearch } from "react-icons/fi";

interface Role {
  id: number;
  title: string;
  location: string;
  type: string;
  posted: string;
  short?: string;
}

const sampleRoles: Role[] = [
  { id: 1, title: "Crypto Content Writer", location: "Chennai, India", type: "Full time", posted: "2 days ago", short: "Write high-quality crypto articles." },
  { id: 2, title: "Senior UI/UX Designer", location: "Remote", type: "Full time", posted: "1 mon ago", short: "Design product & web experiences." },
  { id: 3, title: "Frontend Engineer (React)", location: "Remote", type: "Full time", posted: "5 days ago", short: "Build performant React apps." },
  { id: 4, title: "Product Manager", location: "Remote", type: "Full time", posted: "1 week ago", short: "Drive product roadmap." },
  { id: 5, title: "Growth Marketing Manager", location: "Remote", type: "Full time", posted: "3 days ago", short: "Run growth experiments." },
  { id: 6, title: "Backend Engineer (Node.js)", location: "Bengaluru, India", type: "Full time", posted: "2 weeks ago", short: "Build scalable APIs." },
  { id: 7, title: "DevOps Engineer", location: "Remote", type: "Full time", posted: "4 days ago", short: "Maintain infra & CI/CD." },
  { id: 8, title: "Community Manager", location: "Remote", type: "Part time", posted: "6 days ago", short: "Manage community & socials." },
  { id: 9, title: "Data Analyst", location: "Chennai, India", type: "Full time", posted: "2 months ago", short: "Analyze product & marketing data." },
];

export default function CareersListPage(): JSX.Element {
  const [query, setQuery] = useState("");

  const filtered = sampleRoles.filter((role) =>
    role.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#0e0e10] text-slate-800 dark:text-gray-200 pb-12">
      <div className="flex justify-center">
        <div className="relative w-full max-w-6xl h-28 md:h-36 lg:h-44 overflow-hidden">
          <Image
            src="/assets/careers/careers-bg.png"
            alt="Careers background"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              Join Our Team
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Web3 Careers
              </h2>
              <span className="text-sm text-[#3E6BFF]">
                ({sampleRoles.length} roles)
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="relative min-w-[120px]">
                <select
                  aria-label="Category"
                  className="w-full appearance-none border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 pr-8 text-sm bg-white dark:bg-gray-900"
                >
                  <option>Category</option>
                  <option>Design</option>
                  <option>Engineering</option>
                </select>
                <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 dark:text-gray-400" />
              </div>

              <div className="relative min-w-[120px]">
                <select
                  aria-label="Scope"
                  className="w-full appearance-none border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 pr-8 text-sm bg-white dark:bg-gray-900"
                >
                  <option>All</option>
                  <option>Remote</option>
                  <option>Onsite</option>
                </select>
                <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 dark:text-gray-400" />
              </div>

              <div className="relative min-w-[140px]">
                <select
                  aria-label="Posted at"
                  className="w-full appearance-none border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 pr-8 text-sm bg-white dark:bg-gray-900"
                >
                  <option>Posted at</option>
                  <option>Last 24h</option>
                  <option>Last week</option>
                </select>
                <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 dark:text-gray-400" />
              </div>

              <button type="button" className="text-sm text-slate-500 dark:text-gray-400">
                X Clear all
              </button>
            </div>
          </div>

          <div className="relative w-full md:w-64 mt-10 md:mt-0">
            <FiSearch className="absolute left-3 top-3 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles"
              className="w-full border border-gray-300 dark:border-gray-700 rounded-md pl-10 pr-4 py-2 text-sm bg-white dark:bg-gray-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 h-220">
          {filtered.map((role) => (
            <article
              key={role.id}
              className="bg-[#E9FFFB] dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {role.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">
                  {role.location} • {role.type} • {role.posted}
                </p>
                <p className="mt-3 text-sm text-slate-600 dark:text-gray-400">
                  {role.short}
                </p>
              </div>

              <div className="flex justify-end mt-4">
                <Link
                  href={`/careers/role-details?id=${role.id}`}
                  className="flex items-center gap-2 text-[#007B74] text-sm font-medium"
                >
                  View details
                  <FiArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 border border-gray-200 dark:border-gray-700 rounded px-4 py-6 text-center">
          <p className="text-sm text-slate-600 dark:text-gray-400">
            Didn&apos;t find a role? Send your CV to{" "}
            <a href="mailto:hr@blog.com" className="text-[#06a89a] underline">
              hr@blog.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
