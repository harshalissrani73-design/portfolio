import { SectionReveal } from "@/components/ui/section-reveal";
import { caseStudies } from "@/data/case-studies";

export function PremiumCaseStudiesPage() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <SectionReveal>
        <div className="max-w-4xl">
          <span className="eyebrow">Case Studies</span>
          <h1 className="display-title max-w-5xl text-[3.1rem] sm:text-[4.2rem] lg:text-[5.6rem]">
            Detailed proof across launches, operations, and automation.
          </h1>
          <p className="mt-6 max-w-3xl section-copy">
            These projects show how commercial thinking, customer insight, and operational systems were translated into measurable outcomes.
          </p>
        </div>
      </SectionReveal>

      <div className="mt-10 space-y-8">
        {caseStudies.map((study, index) => (
          <SectionReveal key={study.slug} delay={0.05 * index}>
            <article id={study.slug} className="section-frame scroll-mt-28 p-6 sm:p-8 lg:p-10">
              <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
                <div>
                  <div className="flex flex-wrap gap-3">
                    <span className="signal-tag">{study.category}</span>
                    <span className="rounded-full border border-blue/35 bg-blue/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-blueBright">
                      {study.slug.replaceAll("-", " ")}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.05em] text-white sm:text-[3.3rem]">
                    {study.title}
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-mist">{study.summary}</p>

                  <blockquote className="mt-8 rounded-[1.5rem] border border-red/25 bg-red/10 p-5 text-sm leading-7 text-white">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="grid gap-6">
                  <div className="surface-card p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-redBright">Challenge</p>
                    <p className="mt-4 text-sm leading-7 text-mist">{study.challenge}</p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="surface-card p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-redBright">Strategy</p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-mist">
                        {study.strategy.map((item) => (
                          <li key={item}>- {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="surface-card p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-redBright">Execution</p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-mist">
                        {study.execution.map((item) => (
                          <li key={item}>- {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
                    <div className="surface-card p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-redBright">Tools</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {study.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-mist"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="surface-card p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-redBright">Outcomes</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {study.outcomes.map((outcome) => (
                          <div key={outcome.label} className="rounded-[1.25rem] border border-white/10 bg-black/30 p-4">
                            <p className="font-display text-xl font-semibold tracking-[-0.05em] text-white sm:text-2xl">
                              {outcome.value}
                            </p>
                            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-blueBright">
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
