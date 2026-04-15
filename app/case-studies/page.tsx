/*
import type { Metadata } from "next";

import { SectionReveal } from "@/components/ui/section-reveal";
import { caseStudies } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Detailed growth, RevOps, and automation case studies."
};

export default function CaseStudiesPage() {
  return (
    <section className="shell py-10 sm:py-14 lg:py-20">
      <SectionReveal>
        <div className="max-w-4xl">
          <span className="eyebrow">Case Studies</span>
          <h1 className="display-title text-4xl sm:text-5xl lg:text-7xl">
            Detailed proof across launches, operations, and automation.
          </h1>
          <p className="mt-8 max-w-3xl muted-copy">
            These projects show how commercial thinking, customer insight, and operational systems were translated into measurable outcomes.
          </p>
        </div>
      </SectionReveal>

      <div className="mt-12 space-y-8">
        {caseStudies.map((study, index) => (
          <SectionReveal key={study.slug} delay={0.06 * index}>
            <article
              id={study.slug}
              className="section-frame scroll-mt-28 p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="gold-label">{study.category}</p>
                  <h2 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
                    {study.title}
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-mist">{study.summary}</p>
                  <blockquote className="mt-8 rounded-[1.5rem] border border-gold/20 bg-gold/10 p-5 text-sm leading-7 text-ink">
                    “{study.quote}”
                  </blockquote>
                </div>

                <div className="grid gap-6">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-goldSoft">Challenge</p>
                    <p className="mt-4 text-sm leading-7 text-mist">{study.challenge}</p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-goldSoft">Strategy</p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-mist">
                        {study.strategy.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-goldSoft">Execution</p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-mist">
                        {study.execution.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-goldSoft">Tools</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {study.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-mist"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-goldSoft">Outcomes</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {study.outcomes.map((outcome) => (
                          <div
                            key={outcome.label}
                            className="rounded-2xl border border-white/10 bg-black/20 p-4"
                          >
                          <p
  className={`font-display leading-tight break-words text-ink ${
    String(outcome.value).length > 12
      ? "text-lg sm:text-xl"
      : "text-2xl sm:text-3xl"
  }`}
>
  {outcome.value}
</p>
                            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-mist">
                              {outcome.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
*/

import type { Metadata } from "next";

import { PremiumCaseStudiesPage } from "@/components/pages/premium-case-studies-page";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Detailed growth, RevOps, and automation case studies."
};

export default function CaseStudiesPage() {
  return <PremiumCaseStudiesPage />;
}
