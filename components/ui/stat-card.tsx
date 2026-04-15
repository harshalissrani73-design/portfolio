import type { Stat } from "@/types/api";

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <article className="surface-card relative overflow-hidden px-5 py-5 transition duration-300 hover:-translate-y-1 hover:border-red/30 hover:bg-white/[0.05]">
      <div className="absolute inset-x-5 top-0 h-px bg-[linear-gradient(90deg,rgba(195,23,45,0),rgba(195,23,45,0.9),rgba(37,99,255,0.7),rgba(37,99,255,0))]" />
      <p className="font-display text-[2.15rem] font-semibold leading-none tracking-[-0.06em] text-white sm:text-[2.6rem]">
        {stat.value}
      </p>
      <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-redBright">{stat.label}</p>
      <p className="mt-4 text-sm leading-7 text-mist">{stat.detail}</p>
    </article>
  );
}
