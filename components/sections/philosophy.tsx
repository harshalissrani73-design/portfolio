import { SectionReveal } from "@/components/ui/section-reveal";
import { careerHighlights, profile } from "@/data/profile";

export function Philosophy() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionReveal>
          <div className="section-frame h-full p-6 sm:p-8">
            <span className="eyebrow">About / Philosophy</span>
            <h2 className="display-title text-4xl sm:text-5xl">The systems thinking behind the brand work.</h2>
            <p className="mt-6 muted-copy">{profile.about}</p>
            <div className="mt-8 space-y-4">
              {profile.philosophy.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-mist">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <div className="grid gap-6">
          <SectionReveal delay={0.08}>
            <div className="section-frame p-6 sm:p-8">
              <p className="gold-label">Operating Principles</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {profile.principles.map((principle) => (
                  <div key={principle.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <h3 className="font-display text-2xl text-ink">{principle.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-mist">{principle.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.14}>
            <div className="section-frame p-6 sm:p-8">
              <p className="gold-label">Career Highlights</p>
              <div className="mt-6 space-y-4">
                {careerHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-mist"
                  >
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
