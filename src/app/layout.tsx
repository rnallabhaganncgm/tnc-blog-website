import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import ClientOnly from "@/components/client-only";
import { ReactQueryProvider } from "@/components/react-query-provider";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/footer";
import ChatBot from "@/components/chat-bot";

const geistSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crypto Blog - Blockchain | Cryptocurrency News Media | Crypto Guide",
  description:
    "Crypto Blog is an online media publication that helps to educate readers about crypto news, exchanges, and markets in the crypto and blockchain industry",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable}`}>
      <body className={`font-sans antialiased`}>
        <ClientOnly>
          <ReactQueryProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <Header />
              <main className="py-10">{children}</main>
              <Footer />
              <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50">
                <ChatBot />
              </div>
            </ThemeProvider>
          </ReactQueryProvider>
        </ClientOnly>
      </body>
    </html>
  );
}
