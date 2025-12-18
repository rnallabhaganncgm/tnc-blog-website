"use client";

import React, { useState, JSX } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FiChevronDown } from "react-icons/fi";
import { FiSearch } from "react-icons/fi";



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

  const filtered = sampleRoles.filter((r) =>
    r.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-slate-800 pb-12">
      <div className="flex justify-center">
        <div className="relative w-full max-w-6xl h-24 sm:h-28 md:h-36 lg:h-44 overflow-hidden rounded-sm">
          <Image
            src="/assets/careers/careers-bg.png"
            alt="Careers background"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-wider drop-shadow-md">
              Join Our Team
            </h1>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 mt-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800">
                Web3 Careers
              </h2>
              <span className="text-sm text-[#3E6BFF]">({sampleRoles.length} roles)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
             <div className="relative w-full sm:w-auto min-w-[110px]">
                <select
                  aria-label="Category"
                  className="w-full appearance-none text-sm bg-white border rounded-md px-3 py-2 pr-8 shadow-sm"
                >
                  <option>Category</option>
                  <option>Design</option>
                  <option>Engineering</option>
                </select>

                <FiChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
              </div>
              <div className="relative w-full sm:w-auto min-w-[86px]">
                <select
                  aria-label="Scope"
                  className="w-full appearance-none text-sm bg-white border rounded-md px-3 py-2 pr-8 shadow-sm"
                >
                  <option>All</option>
                  <option>Remote</option>
                  <option>Onsite</option>
                </select>

                <FiChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
              </div>
              <div className="relative w-full sm:w-auto min-w-[120px]">
                <select
                  aria-label="Posted at"
                  className="w-full appearance-none text-sm bg-white border rounded-md px-3 py-2 pr-8 shadow-sm"
                >
                  <option>Posted at</option>
                  <option>Last 24h</option>
                  <option>Last week</option>
                </select>

                <FiChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
              </div>
              <button
                type="button"
                className="text-sm text-slate-500 w-full sm:w-auto text-left sm:text-center"
              >
                X Clear all
              </button>

            </div>
          </div>
          <div className="w-full md:w-72 lg:w-60 relative mt-12">
            <label htmlFor="career-search" className="sr-only">
              Search roles
            </label>
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />

            <input
              id="career-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles"
              className="w-full border rounded-md pl-10 pr-4 py-2 text-sm placeholder:italic
                        focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((role) => (
            <article
              key={role.id}
              className="bg-[#E9FFFB] border border-[#C9D7D6] rounded-[14px] p-4 sm:p-5 md:p-6 min-h-[200px] md:min-h-[240px] lg:min-h-[260px] flex flex-col justify-between"
              aria-labelledby={`role-${role.id}`}
            >
              <div>
                <h3
                  id={`role-${role.id}`}
                  className="text-[16px] sm:text-[17px] md:text-[18px] leading-tight font-semibold text-[#0B0B0B] mb-2"
                >
                  {role.title}
                </h3>

                <div className="flex items-center gap-2 text-sm text-[#4A4A4A] flex-wrap">
                  <span className="truncate">{role.location}</span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#DADADA]" />
                  <span>{role.type}</span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#DADADA]" />
                  <span>{role.posted}</span>
                </div>

                <p className="text-sm text-slate-600 mt-3 line-clamp-3">{role.short}</p>
              </div>

              <div className="flex justify-end mt-4">
                <Link
                  href={`/careers/role-details?id=${role.id}`}
                  className="flex items-center gap-3 text-[#007B74] font-medium text-sm hover:underline"
                >
                  <span>View details</span>
                  <span className="inline-flex items-center justify-center w-6 h-6 border border-[#007B74] rounded-sm p-[2px]">
                    <FiArrowRight size={14} color="#007B74" />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <div className="border rounded px-4 py-6 flex flex-col sm:flex-row items-center justify-center text-center gap-3">
            <div className="w-4 h-4 bg-[#06a89a] rounded-sm" />
            <p className="text-sm text-slate-600 max-w-3xl">
              Didn't find a role? Send your CV and cover letter to{" "}
              <a href="mailto:hr@blog.com" className="text-[#06a89a] underline">
                hr@blog.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
