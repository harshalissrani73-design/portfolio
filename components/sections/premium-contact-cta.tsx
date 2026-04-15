import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SectionReveal } from "@/components/ui/section-reveal";
import { profile } from "@/data/profile";

export function PremiumContactCTA() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-28">
      <SectionReveal>
        <div className="section-frame overflow-hidden p-8 sm:p-10 lg:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(195,23,45,0.1),transparent_36%),radial-gradient(circle_at_right,rgba(37,99,255,0.1),transparent_34%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <span className="eyebrow">Lead Generation Funnel</span>
              <h2 className="section-title sm:text-[3rem] lg:text-[4rem]">
                Ready to build growth that compounds after the launch?
              </h2>
              <p className="mt-6 max-w-2xl section-copy">
                If your brand needs sharper positioning, cleaner revenue operations, or automation that improves outcomes, use the contact flow and make the next move concrete.
              </p>
            </div>
            <div className="space-y-6 lg:justify-self-end">
              <Link
                href="/contact"
                className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
              >
                Open the Contact Funnel
              </Link>
              <div className="surface-card p-5 text-sm leading-7 text-mist">
                <p className="text-xs uppercase tracking-[0.3em] text-redBright">Direct Contact</p>
                <Link href={`mailto:${profile.email}`} className="link-accent mt-3 block break-all text-lg text-white">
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
