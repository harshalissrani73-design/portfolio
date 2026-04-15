import { SectionReveal } from "@/components/ui/section-reveal";
import { certifications, interests, skillsGroups } from "@/data/profile";

export function SkillsGrid() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-28">
      <SectionReveal>
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="eyebrow">Capabilities</span>
            <h2 className="section-title">A clean stack across strategy, tools, and revenue operations.</h2>
          </div>
          <p className="section-copy max-w-2xl lg:justify-self-end">
            This portfolio reflects strategy, research, platform execution, reporting structure, and commercial decision-making. The goal is not isolated campaigns. It is controlled growth.
          </p>
        </div>
      </SectionReveal>

      <div className="grid gap-6 xl:grid-cols-3">
        {skillsGroups.map((group, index) => (
          <SectionReveal key={group.title} delay={0.06 * index}>
            <article className="section-frame h-full p-6 sm:p-7">
              <p className="signal-tag">{group.title}</p>
              <p className="mt-5 text-sm leading-7 text-mist">{group.description}</p>
              <div className="mt-8 space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="surface-card flex items-start justify-between gap-4 px-4 py-3"
                  >
                    <span className="text-sm leading-6 text-white">{item.name}</span>
                    <span className="text-right text-[11px] uppercase tracking-[0.18em] text-blueBright">
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <SectionReveal delay={0.12}>
          <div className="section-frame h-full p-6 sm:p-7">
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

        <SectionReveal delay={0.18}>
          <div className="section-frame h-full p-6 sm:p-7">
            <span className="eyebrow">What informs the work</span>
            <div className="grid gap-4 sm:grid-cols-2">
              {interests.map((item) => (
                <div key={item.title} className="surface-card h-full px-5 py-4">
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
    </section>
  );
}
