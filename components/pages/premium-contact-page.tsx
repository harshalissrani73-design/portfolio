import Link from "next/link";

import { ContactForm } from "@/components/ui/contact-form";
import { SectionReveal } from "@/components/ui/section-reveal";
import { profile } from "@/data/profile";

export function PremiumContactPage() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionReveal>
          <div className="section-frame h-full p-6 sm:p-8 lg:p-10">
            <span className="eyebrow">Contact</span>
            <h1 className="display-title max-w-4xl text-[3.1rem] sm:text-[4.2rem] lg:text-[5.4rem]">
              Use the shortest path to a clear growth conversation.
            </h1>
            <p className="mt-6 max-w-2xl section-copy">
              Send a project inquiry, role discussion, or partnership request. The form writes directly into the lead capture system and the internal dashboard.
            </p>

            <div className="mt-8 grid gap-4">
              <div className="surface-card p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-redBright">Email</p>
                <Link href={`mailto:${profile.email}`} className="link-accent mt-3 block break-all text-lg text-white">
                  {profile.email}
                </Link>
              </div>
              <div className="surface-card p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-redBright">LinkedIn</p>
                <Link
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-accent mt-3 block text-lg text-white"
                >
                  {profile.linkedin.replace("https://", "")}
                </Link>
              </div>
              <div className="surface-card p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-redBright">Location</p>
                <p className="mt-3 text-lg text-white">{profile.location}</p>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <ContactForm />
        </SectionReveal>
      </div>
    </section>
  );
}
