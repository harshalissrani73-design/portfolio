import { PremiumContactCTA } from "@/components/sections/premium-contact-cta";
import { PremiumFeaturedCaseStudies } from "@/components/sections/premium-featured-case-studies";
import { PremiumHero } from "@/components/sections/premium-hero";
import { PremiumPhilosophy } from "@/components/sections/premium-philosophy";
import { SkillsGrid } from "@/components/sections/skills-grid";

export default function HomePage() {
  return (
    <>
      <PremiumHero />
      <PremiumPhilosophy />
      <SkillsGrid />
      <PremiumFeaturedCaseStudies />
      <PremiumContactCTA />
    </>
  );
}
