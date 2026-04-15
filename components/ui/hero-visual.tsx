"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { featuredStats, profile } from "@/data/profile";

export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const panelY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -28]);
  const chipY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 24]);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[38rem]">
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(195,23,45,0.18),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(37,99,255,0.16),transparent_34%)] blur-3xl" />

      <motion.div
        style={{ y: panelY }}
        className="section-frame hero-grid relative overflow-hidden p-6 sm:p-8"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_48%,rgba(255,255,255,0.02))]" />
        <div className="relative">
          <div className="flex flex-wrap gap-3">
            <span className="signal-tag">Open to strategic roles</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-mist">
              Based in Pune
            </span>
          </div>

          <div className="mt-8">
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted">Current positioning</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              {profile.role}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-mist">{profile.intro}</p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {featuredStats.map((stat) => (
              <div key={stat.label} className="rounded-[1.25rem] border border-white/10 bg-black/30 p-4">
                <p className="font-display text-2xl font-semibold tracking-[-0.05em] text-white sm:text-[2rem]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-redBright">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: chipY }}
        className="relative -mt-6 ml-auto max-w-[16rem] rounded-[1.4rem] border border-blue/30 bg-blue/10 p-4 shadow-glow-blue backdrop-blur-sm"
      >
        <p className="text-[11px] uppercase tracking-[0.25em] text-blueBright">Systems lens</p>
        <div className="mt-3 space-y-3 text-sm text-white">
          <p>Brand strategy</p>
          <p className="border-t border-white/10 pt-3">Revenue operations</p>
          <p className="border-t border-white/10 pt-3">Automation design</p>
        </div>
      </motion.div>
    </div>
  );
}
