import { SectionReveal } from "@/components/ui/section-reveal";
import { careerHighlights, profile } from "@/data/profile";

export function PremiumPhilosophy() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-28">
      <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
        <SectionReveal>
          <div className="section-frame h-full p-6 sm:p-8 lg:p-10">
            <span className="eyebrow">About / Philosophy</span>
            <h2 className="section-title">The systems thinking behind the brand work.</h2>
            <p className="mt-6 section-copy">{profile.about}</p>
            <div className="mt-8 space-y-4">
              {profile.philosophy.map((item) => (
                <div key={item} className="surface-card px-5 py-4 text-sm leading-7 text-mist">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <div className="grid gap-6">
          <SectionReveal delay={0.08}>
            <div className="section-frame p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">Operating Principles</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {profile.principles.map((principle) => (
                  <div key={principle.title} className="surface-card p-5">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-mist">{principle.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.14}>
            <div className="section-frame p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">Career Highlights</p>
              <div className="mt-6 space-y-4">
                {careerHighlights.map((highlight) => (
                  <div key={highlight} className="surface-card px-5 py-4 text-sm leading-7 text-mist">
                    {highlight}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
