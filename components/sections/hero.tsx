import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SectionReveal } from "@/components/ui/section-reveal";
import { StatCard } from "@/components/ui/stat-card";
import { featuredStats, heroQuote, profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <div className="grid items-center gap-12 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionReveal>
          <div className="max-w-5xl">
            <span className="eyebrow">Marketing Strategist • RevOps Specialist • Growth Architect</span>
            <h1 className="display-title max-w-5xl">{heroQuote}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-mist sm:text-xl">
              {profile.positioning}
            </p>
            <p className="mt-6 max-w-2xl muted-copy">{profile.intro}</p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className={buttonVariants({ size: "lg" })}>
                Build the Growth Engine
              </Link>
              <Link
                href="/case-studies"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                Review the Work
              </Link>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div className="section-frame p-6 sm:p-8">
            <p className="gold-label">Positioning Snapshot</p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">Role</p>
                <p className="mt-2 text-lg text-ink">{profile.role}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">Based In</p>
                <p className="mt-2 text-lg text-ink">{profile.location}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">Focus</p>
                <p className="mt-2 text-lg leading-8 text-ink">
                  Brand strategy, revenue operations, automation systems, and commercial storytelling.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {featuredStats.map((stat, index) => (
          <SectionReveal key={stat.label} delay={0.05 * index}>
            <StatCard stat={stat} />
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
