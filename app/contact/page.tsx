import type { Metadata } from "next";

import { PremiumContactPage } from "@/components/pages/premium-contact-page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Lead capture and contact page for Harshal Issrani."
};

export default function ContactPage() {
  return <PremiumContactPage />;
}
