import Link from "next/link";

import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80">
      <div className="shell py-10">
        <div className="section-frame px-6 py-8 sm:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-redBright">
                Premium portfolio
              </p>
              <p className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                {profile.name}
              </p>
              <p className="mt-4 text-sm leading-7 text-mist">
                Marketing strategy, revenue operations, and automation systems designed for measurable commercial movement.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-mist sm:text-right">
              <p>{profile.location}</p>
              <Link href={`mailto:${profile.email}`} className="link-accent break-all">
                {profile.email}
              </Link>
              <Link href={profile.linkedin} target="_blank" rel="noreferrer" className="link-accent">
                LinkedIn
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs uppercase tracking-[0.22em] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>Recruiter and client ready</p>
            <p>Built for responsive performance on mobile, tablet, and desktop</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
