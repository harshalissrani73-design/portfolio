import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SectionReveal } from "@/components/ui/section-reveal";
import { profile } from "@/data/profile";

export function ContactCTA() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <SectionReveal>
        <div className="section-frame overflow-hidden p-8 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <span className="eyebrow">Lead Generation Funnel</span>
              <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl">
                Ready to build growth that compounds after the launch?
              </h2>
              <p className="mt-6 max-w-2xl muted-copy">
                If your brand needs sharper positioning, cleaner revenue operations, or automation that actually improves outcomes, let&apos;s structure the next move.
              </p>
            </div>
            <div className="space-y-6 lg:justify-self-end">
              <Link href="/contact" className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}>
                Open the Contact Funnel
              </Link>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-7 text-mist">
                <p className="text-xs uppercase tracking-[0.3em] text-goldSoft">Direct Contact</p>
                <Link href={`mailto:${profile.email}`} className="mt-3 block text-lg text-ink hover:text-goldSoft">
                  {profile.email}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
