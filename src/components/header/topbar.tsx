"use client";

import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import SideMenu from "./side-menu";
import Image from "next/image";
import MaxWidthWrapper from "../max-width-wrapper";
import Link from "next/link";
import LanguageSelector from "./language-selector";
import { ThemeToggler } from "./theme-toggler";
import clsx from "clsx";
import { SearchBar } from "./search-bar";

const Topbar = () => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <MaxWidthWrapper className="relative flex items-center justify-center py-2">
      <div className="absolute left-0 flex items-center gap-2 lg:gap-3">
        <SideMenu />
      </div>
      <Link href="/" className="flex justify-center items-center">
        <div className="hidden lg:flex justify-center items-center px-3 py-2">
          <Image
            src="/assets/TNC.svg"
            alt="Logo"
            width={1000}
            height={1000}
            className="block dark:hidden w-full h-auto"
          />
          <Image
            src="/assets/dark-mode-logo.png"
            alt="Logo"
            width={200}
            height={200}
            className="hidden dark:block w-full h-auto"
          />
        </div>
      </Link>
      <div className="absolute right-0 flex items-center gap-2 lg:gap-2">
        <div className="relative flex items-center">
          {!showSearch ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSearch(true)}
              className="hover:bg-transparent"
            >
              <Search className="size-5" />
            </Button>
          ) : (
            <div
              className={clsx(
                "flex items-center bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 ease-in-out",
                showSearch ? "w-48 sm:w-64 opacity-100" : "w-0 opacity-0"
              )}
            >
              <SearchBar />
            </div>
          )}
        </div>

        <LanguageSelector />
        <ThemeToggler />
      </div>
    </MaxWidthWrapper>
  );
};

export default Topbar;
