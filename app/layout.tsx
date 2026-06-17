import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CallexAI — AI Voice Agents for UAE & GCC Businesses",
  description:
    "Replace missed calls with intelligent AI conversations. CallexAI provides AI receptionists, sales agents, and support agents that answer calls, qualify leads, and book appointments 24/7.",
  keywords: [
    "AI voice agent",
    "AI receptionist",
    "UAE AI calls",
    "GCC business automation",
    "appointment booking AI",
    "lead qualification AI",
  ],
  metadataBase: new URL("https://callexai.com"),
  openGraph: {
    title: "CallexAI — AI Voice Agents for UAE & GCC Businesses",
    description:
      "AI voice agents that answer calls, qualify leads, book appointments, and support customers 24/7.",
    url: "https://callexai.com",
    siteName: "CallexAI",
    images: [
      {
        url: "/images/callexai-logo.png",
        width: 1254,
        height: 1254,
        alt: "CallexAI official logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CallexAI — AI Voice Agents for UAE & GCC Businesses",
    description:
      "AI voice agents that answer calls, qualify leads, book appointments, and support customers 24/7.",
    images: ["/images/callexai-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#05071a] text-[#e8eaf6]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
