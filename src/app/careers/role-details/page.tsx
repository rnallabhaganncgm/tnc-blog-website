"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FaTelegramPlane,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import ApplyForm from "@/views/careers/apply-form";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";

interface RoleFull {
  id: number;
  title: string;
  location: string;
  type: string;
  posted: string;
  description?: string;
  responsibilities?: string[];
  qualifications?: string[];
  workmode?: string;
}

const sampleRoles: RoleFull[] = [
  {
    id: 1,
    title: "Crypto Content Writer",
    location: "Chennai, India",
    type: "Full time",
    posted: "2 days ago",
    description:
      "CoinGape is Asia’s largest online crypto publisher, awarded Best Crypto Media Company 2024. We are rewriting the rules of traditional media and building a tech-enabled future for journalism.",
    responsibilities: [
      "Research, write, and publish crypto content.",
      "Ensure SEO-friendly and factually correct articles.",
      "Meet deadlines with high editorial standards.",
    ],
    qualifications: [
      "Bachelor's degree in Journalism or related field.",
      "2–5 years of crypto writing experience.",
      "Strong understanding of Web3 & DeFi.",
    ],
  },
  {
    id: 2,
    title: "Senior UI/UX Designer",
    location: "Remote",
    type: "Full time",
    posted: "1 mon ago",
    description:
      "Design intuitive and scalable user experiences for complex blockchain products.",
    responsibilities: [
      "Lead UI/UX design for web platforms.",
      "Collaborate with engineers & product teams.",
    ],
    qualifications: [
      "3+ years of design experience.",
      "Strong portfolio.",
      "Expert in Figma & design systems.",
    ],
  },
];

export default function RoleDetailsPage(): React.ReactElement {
  const params = useSearchParams();
  const idParam = params?.get("id");
  const id = idParam ? parseInt(idParam, 10) : NaN;
  const role = sampleRoles.find((r) => r.id === id);

  const [open, setOpen] = useState(false);

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <p>Role not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 pb-12">
      <div className="flex justify-center">
        <div className="relative w-full max-w-7xl h-32 sm:h-36 md:h-44 lg:h-46 overflow-hidden">
          <Image
            src="/assets/careers/careers-bg.png"
            alt="Header"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div className="absolute " />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <main className="lg:col-span-2">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{role.title}</h1>
          <div className="w-84 h-1.5 bg-[#06a89a] mb-4" />

          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-md px-4 py-1 border rounded-md">
              {role.type}
            </span>
            <span className="text-md px-4 py-1 border rounded-md">
              {role.location}
            </span>
            <span className="text-md px-4 py-1 border rounded-md">
              {role.workmode ?? "Remote"}
            </span>
          </div>

          <p className="text-md text-slate-700 mb-6 leading-relaxed">
            {role.description}
          </p>

          <h3 className="text-lg font-semibold mb-3">Key Responsibilities:</h3>
          <ul className="list-disc pl-6 mb-6 text-md space-y-2">
            {role.responsibilities?.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>

          <h3 className="text-lg font-semibold mb-3">
            Qualifications and Skills:
          </h3>
          <ul className="list-disc pl-6 text-md space-y-2">
            {role.qualifications?.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </main>
        <aside className="border rounded p-6 flex flex-col gap-4 h-80">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className="w-full bg-black text-white py-4 text-xl font-medium">
                Apply Now
              </button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-3xl">

              <ApplyForm
                roleTitle={role.title}
              />

              <DialogClose asChild>
                <button
                  className="absolute top-3 right-3 text-slate-400 hover:text-slate-600"
                  aria-label="Close"
                >
                  ✕
                </button>
              </DialogClose>
            </DialogContent>
          </Dialog>

          <div className="text-center text-xl text-slate-600 mt-2">Or</div>
          <div className="text-center text-xl text-slate-600">
            Share This Job With Your Network
          </div>
          <div className="flex justify-center gap-3">
            <a className="p-4 border rounded cursor-pointer">
              <FaXTwitter size={26} />
            </a>
            <a className="p-4 border rounded cursor-pointer">
              <FaTelegramPlane size={26} />
            </a>
            <a className="p-4 border rounded cursor-pointer">
              <FaLinkedinIn size={26} />
            </a>
            <a className="p-4 border rounded cursor-pointer">
              <FaInstagram size={26} />
            </a>
            <a className="p-4 border rounded cursor-pointer">
              <FaFacebookF size={26} />
            </a>
          </div>
          <div className="h-4 bg-[#06a89a] mt-4" />
        </aside>
      </div>
    </div>
  );
}