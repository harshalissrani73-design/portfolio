import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import type { CaseStudy } from "@/types/api";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="section-frame flex h-full flex-col justify-between p-6 transition duration-300 hover:-translate-y-1 hover:border-red/30 hover:bg-white/[0.05] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="signal-tag">{study.category}</span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-blueBright">Case study</span>
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-white">
          {study.title}
        </h3>
        <p className="mt-5 text-sm leading-7 text-mist">{study.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-mist"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <div className="grid gap-3 border-t border-white/10 pt-5 text-sm text-mist">
          {study.outcomes.slice(0, 2).map((outcome) => (
            <div key={outcome.label} className="flex items-center justify-between gap-4">
              <span>{outcome.label}</span>
              <span className="font-mono text-blueBright">{outcome.value}</span>
            </div>
          ))}
        </div>
        <Link
          href={`/case-studies#${study.slug}`}
          className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-6 w-full sm:w-auto" })}
        >
          Explore the Build
        </Link>
      </div>
    </article>
  );
}
