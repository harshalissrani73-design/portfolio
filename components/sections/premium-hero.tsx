import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { HeroVisual } from "@/components/ui/hero-visual";
import { SectionReveal } from "@/components/ui/section-reveal";
import { StatCard } from "@/components/ui/stat-card";
import { featuredStats, heroQuote, profile } from "@/data/profile";

export function PremiumHero() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <div className="grid items-center gap-12 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionReveal>
          <div className="max-w-5xl">
            <span className="eyebrow">Marketing Strategist / RevOps Specialist / Growth Architect</span>
            <h1 className="display-title max-w-5xl">{heroQuote}</h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-mist sm:text-lg">
              {profile.positioning}
            </p>
            <p className="mt-5 max-w-2xl section-copy">{profile.intro}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="signal-tag">Brand systems</span>
              <span className="signal-tag">Revenue operations</span>
              <span className="signal-tag">Automation-led growth</span>
            </div>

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

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {featuredStats.map((stat, index) => (
                <SectionReveal key={stat.label} delay={0.05 * index}>
                  <StatCard stat={stat} />
                </SectionReveal>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <HeroVisual />
        </SectionReveal>
      </div>
    </section>
  );
}
