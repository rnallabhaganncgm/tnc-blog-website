"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa6";
import { RiTelegram2Line } from "react-icons/ri";



import { ArrowUpRight, X } from "lucide-react";
import { MdMenuOpen } from "react-icons/md";


export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 px-5 py-4 lg:p-5">
      <div className="w-full flex items-center justify-between p-10 md:p-15">

        <div className="flex items-center gap-4">
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-4xl text-black"
          >
            <MdMenuOpen />

          </button>
          <div className="hidden lg:flex items-center gap-4">
            {[FaXTwitter, RiTelegram2Line, FaLinkedinIn, FaInstagram, FaFacebookF].map(
              (Icon, i) => (
                <span
                  key={i}
                  className="bg-black text-white p-2 rounded-full cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </span>
              )
            )}
          </div>
        </div>
        <nav className="hidden lg:flex bg-black rounded-md px-4 py-1 items-center gap-12">
          <div className="bg-white/10 rounded-md px-2.5 py-1.5">
            <Image
              src="/assets/header-logo.png"
              alt="Header Logo"
              width={56}
              height={16}
              className="object-contain"
            />
          </div>

          {["ABOUT", "SERVICES", "CASE STUDY", "CONTACT"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-white text-md font-medium"
            >
              {item}
            </Link>
          ))}
        </nav>
        <Link
          href="#"
          className="bg-[#14cfc7] text-black font-semibold text-md px-2 py-1 rounded-lg flex items-center gap-3"
        >
          MEDIA KIT
          <span className="bg-black text-white p-1.5 rounded-md">
            <ArrowUpRight className="w-6 h-6" />
          </span>
        </Link>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col px-6 py-6">
          
          <button
            onClick={() => setOpen(false)}
            className="self-end text-white mb-10"
          >
            <X size={28} />
          </button>

          <div className="mb-10">
            <Image
              src="/assets/header-logo.png"
              alt="Logo"
              width={72}
              height={20}
            />
          </div>

          <div className="flex flex-col gap-6 text-lg font-medium">
            {["ABOUT", "SERVICES", "CASE STUDY", "CONTACT"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white"
                onClick={() => setOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex gap-4 mt-10">
            {[FaXTwitter, RiTelegram2Line, FaLinkedinIn, FaInstagram, FaFacebookF].map(
              (Icon, i) => (
                <span
                  key={i}
                  className="bg-white/10 text-white p-3 rounded-full"
                >
                  <Icon className="w-4 h-4" />
                </span>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
