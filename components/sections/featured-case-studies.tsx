import { CaseStudyCard } from "@/components/ui/case-study-card";
import { SectionReveal } from "@/components/ui/section-reveal";
import { caseStudies } from "@/data/case-studies";

export function FeaturedCaseStudies() {
  return (
    <section className="shell py-12 sm:py-16 lg:py-24">
      <SectionReveal>
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow">Selected Case Studies</span>
            <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl">
              Work built to move revenue, not just impressions.
            </h2>
          </div>
          <p className="max-w-xl muted-copy">
            Three hard proof stories that show how strategy, operations, and execution came together in real business environments.
          </p>
        </div>
      </SectionReveal>

      <div className="grid gap-6 lg:grid-cols-3">
        {caseStudies.map((study, index) => (
          <SectionReveal key={study.slug} delay={0.06 * index}>
            <CaseStudyCard study={study} />
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
