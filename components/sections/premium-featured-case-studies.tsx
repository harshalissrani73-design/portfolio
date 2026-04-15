import { CaseStudyCard } from "@/components/ui/case-study-card";
import { SectionReveal } from "@/components/ui/section-reveal";
import { caseStudies } from "@/data/case-studies";

export function PremiumFeaturedCaseStudies() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-28">
      <SectionReveal>
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow">Selected Case Studies</span>
            <h2 className="section-title">Work built to move revenue, not just impressions.</h2>
          </div>
          <p className="section-copy max-w-xl lg:justify-self-end">
            Three proof stories showing how strategy, operations, and execution aligned in real business environments.
          </p>
        </div>
      </SectionReveal>

      <div className="grid gap-6 xl:grid-cols-3">
        {caseStudies.map((study, index) => (
          <SectionReveal key={study.slug} delay={0.06 * index}>
            <CaseStudyCard study={study} />
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
