import Link from "next/link";

import { SectionReveal } from "@/components/ui/section-reveal";
import { buttonVariants } from "@/components/ui/button";
import { careerHighlights, certifications, interests, profile, skillsGroups } from "@/data/profile";

export function PremiumAboutPage() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionReveal>
          <div className="section-frame h-full p-6 sm:p-8 lg:p-10">
            <span className="eyebrow">About Harshal</span>
            <h1 className="display-title max-w-4xl text-[3.1rem] sm:text-[4.2rem] lg:text-[5.6rem]">
              Strategy that stays commercially grounded.
            </h1>
            <p className="mt-6 max-w-2xl section-copy">{profile.about}</p>
            <p className="mt-5 max-w-2xl section-copy">
              The strongest work happens when customer understanding, operational clarity, and growth execution are treated as one system instead of separate disciplines.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="signal-tag">BBA Marketing</span>
              <span className="signal-tag">Google Certified</span>
              <span className="signal-tag">Meta Certified</span>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {careerHighlights.map((highlight) => (
                <div key={highlight} className="surface-card px-4 py-4 text-sm leading-7 text-mist">
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <div className="grid gap-6">
          <SectionReveal delay={0.06}>
            <div className="section-frame p-6 sm:p-8">
              <span className="eyebrow">Philosophy</span>
              <div className="grid gap-4">
                {profile.philosophy.map((item) => (
                  <div key={item} className="surface-card px-5 py-4 text-sm leading-7 text-mist">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12}>
            <div className="section-frame p-6 sm:p-8">
              <span className="eyebrow">Operating Principles</span>
              <div className="grid gap-4 md:grid-cols-3">
                {profile.principles.map((principle) => (
                  <div key={principle.title} className="surface-card p-5">
                    <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                      {principle.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-mist">{principle.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionReveal delay={0.16}>
          <div className="section-frame p-6 sm:p-8">
            <span className="eyebrow">Capabilities Snapshot</span>
            <div className="grid gap-4 lg:grid-cols-3">
              {skillsGroups.map((group) => (
                <div key={group.title} className="surface-card p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-redBright">
                    {group.title}
                  </h3>
                  <div className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <div key={item.name} className="flex items-start justify-between gap-3 text-sm text-mist">
                        <span>{item.name}</span>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-blueBright">
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <div className="grid gap-6">
          <SectionReveal delay={0.2}>
            <div className="section-frame p-6 sm:p-8">
              <span className="eyebrow">Certifications</span>
              <div className="grid gap-4">
                {certifications.map((item) => (
                  <div key={item.title} className="surface-card px-5 py-4">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-mist">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.24}>
            <div className="section-frame p-6 sm:p-8">
              <span className="eyebrow">Deep Interests</span>
              <div className="grid gap-4 sm:grid-cols-2">
                {interests.map((item) => (
                  <div key={item.title} className="surface-card p-5">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-redBright">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-mist">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>

      <SectionReveal delay={0.28} className="mt-6">
        <div className="section-frame p-6 sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="eyebrow">Next Step</span>
              <h2 className="section-title">If the brief needs structure, the work should start with clarity.</h2>
            </div>
            <Link href="/contact" className={buttonVariants({ size: "lg" })}>
              Start a Conversation
            </Link>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
