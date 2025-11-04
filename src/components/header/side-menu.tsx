"use client";

import React from "react";
import { Button } from "../ui/button";
import { MdMenuOpen } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { VscTriangleDown } from "react-icons/vsc";
import { useQuery } from "@tanstack/react-query";
import API from "@/lib/axiosClient";
import { Separator } from "@/components/ui/separator";
import {
  FaTelegramPlane,
  FaYoutube,
  FaLinkedinIn,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// ✅ Type definitions
interface Category {
  term_id: number;
  name: string;
  slug: string;
}

interface MenuItem {
  title: string;
  dropdown?: Category[];
  basePath?: string;
  href?: string;
  static?: boolean;
}

const SideMenu: React.FC = () => {
  // 🔥 Fetch categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await API.get("/api/categories");
      return response.data;
    },
  });

  const usedCategoryNames = new Set<string>();

  const findCategories = (names: string[]): Category[] => {
    const matched = categories.filter(
      (cat) =>
        names.some(
          (n) =>
            n.toLowerCase().trim() === cat.name.toLowerCase().trim() &&
            !usedCategoryNames.has(cat.name.toLowerCase().trim())
        )
    );
    matched.forEach((cat) =>
      usedCategoryNames.add(cat.name.toLowerCase().trim())
    );
    return matched;
  };

  // 🧭 Menu items
  const menuItems: MenuItem[] = [
    {
      title: "News",
      dropdown: findCategories([
        "Altcoin News",
        "Bitcoin News",
        "Ethereum News",
        "Blockchain News",
        "NFT News",
        "Exchange News",
      ]),
      basePath: "news",
    },
    {
      title: "Exclusive",
      dropdown: findCategories([
        "Market news",
        "Price Analysis",
        "Crypto Price Prediction",
      ]),
      basePath: "exclusive",
    },
    { title: "Editor’s Choice", href: "/category/editors-news" },
    { title: "Press Release", href: "/category/press-release" },
    { title: "Interview", href: "/category/interview" },
    { title: "Learn", href: "/category/learn" },
    {
      title: "Our Company",
      dropdown: [
        { name: "About Us", slug: "about-us", term_id: 0 },
        { name: "Contact Us", slug: "contact-us", term_id: 0 },
      ],
      static: true,
    },
  ];

  const socials = [
    { name: "Twitter", icon: <FaXTwitter /> },
    { name: "Telegram", icon: <FaTelegramPlane /> },
    { name: "YouTube", icon: <FaYoutube /> },
    { name: "LinkedIn", icon: <FaLinkedinIn /> },
    { name: "Instagram", icon: <FaInstagram /> },
    { name: "Facebook", icon: <FaFacebook /> },
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="h-auto w-max px-0 py-0 hover:bg-transparent hover:cursor-pointer"
        >
          <MdMenuOpen className="size-7 lg:size-6" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-80 sm:w-96 bg-background text-foreground flex flex-col px-6"
      >
        {/* ---- Header ---- */}
        <SheetHeader className="flex flex-row items-center justify-between border-b border-border pb-3">
          <SheetTitle>
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/assets/logo-icon.jpg"
                alt="Logo"
                width={120}
                height={40}
                className="h-11 w-auto"
              />
            </Link>
          </SheetTitle>
        </SheetHeader>

        {/* ---- Menu Body ---- */}
        <div className="flex-1 overflow-y-auto mt-5 space-y-3">
          {menuItems.map((item, index) => (
            <div key={`${item.title}-${index}`}>
              {item.dropdown && item.dropdown.length > 0 ? (
                <Collapsible className="flex flex-col">
                  <CollapsibleTrigger className="flex items-center justify-between rounded-md px-2 py-2 hover:bg-accent hover:text-accent-foreground transition">
                    <span>{item.title}</span>
                    <VscTriangleDown className="size-4 transition-transform [[data-state=open]]:rotate-90" />
                  </CollapsibleTrigger>

                  <CollapsibleContent className="flex flex-col gap-1 pl-6 py-2 data-[state=open]:animate-collapsible-down">
                    {item.dropdown.map((cat, i) => (
                      <Link
                        key={`${item.title}-${cat.term_id}-${i}`}
                        href={
                          item.static
                            ? `/${cat.slug}`
                            : `/${item.basePath}/${cat.slug}`
                        }
                        className="text-sm text-muted-foreground hover:text-foreground transition"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                <Link
                  href={item.href || "#"}
                  className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent hover:text-accent-foreground transition"
                >
                  {item.title}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* ---- Separator ---- */}
        <Separator className="my-5 h-[1px] w-full bg-border opacity-70" />

        {/* ---- Social Links ---- */}
        <div className="flex justify-center items-center flex-wrap gap-4 mb-4">
          {socials.map((social) => (
            <Link
              key={social.name}
              href="#"
              className="w-10 h-10 bg-border rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <span className="text-xl hover:text-primary">
                {social.icon}
              </span>
            </Link>
          ))}
        </div>

        {/* ---- Separator ---- */}
        <Separator className="my-5 h-[1px] w-full bg-border opacity-70" />

        {/* ---- Subscribe ---- */}
        <div className="space-y-3 mb-6 text-center">
          <h1 className="text-sm text-secondary-text leading-snug">
            Join our community — get news & insights weekly.
          </h1>
          <Button variant="outline" className="w-full">
            Subscribe
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SideMenu;
