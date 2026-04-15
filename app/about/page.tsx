import type { Metadata } from "next";

import { PremiumAboutPage } from "@/components/pages/premium-about-page";

export const metadata: Metadata = {
  title: "About",
  description: "About Harshal Issrani, his philosophy, and how he approaches growth."
};

export default function AboutPage() {
  return <PremiumAboutPage />;
}
