"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ChatBot from "@/components/chat-bot";
import SpecialHeader from "@/components/special-header";
import SpecialFooter from "@/components/special-footer";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isSpecialPage = pathname.startsWith("/advertise-with-us");

  if (isSpecialPage) {
    return (
      <div className="min-h-screen bg-black text-white">
        <SpecialHeader />
        <main className="py-10">{children}</main>
        <SpecialFooter />
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="py-10">{children}</main>
      <Footer />
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50">
        <ChatBot />
      </div>
    </>
  );
}
