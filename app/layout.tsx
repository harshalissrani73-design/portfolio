import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AnalyticsTracker } from "@/components/ui/analytics-tracker";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { PageTransition } from "@/components/ui/page-transition";
import { heroQuote } from "@/data/profile";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"]
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"]
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"]
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.SITE_URL ??
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Harshal Issrani | Marketing Strategist & RevOps Specialist",
    template: "%s | Harshal Issrani"
  },
  description:
    "Premium portfolio and lead funnel for Harshal Issrani, a Marketing Strategist and Revenue Operations specialist.",
  openGraph: {
    title: "Harshal Issrani | Marketing Strategist & RevOps Specialist",
    description: heroQuote,
    url: siteUrl,
    siteName: "Harshal Issrani Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshal Issrani | Marketing Strategist & RevOps Specialist",
    description: heroQuote
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <AnalyticsTracker />
        <CustomCursor />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-red-radial opacity-90" />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-blue-radial opacity-80 [transform:translate3d(0,0,0)]" />
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_top,white,transparent_72%)]" />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
