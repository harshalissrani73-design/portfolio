"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell pt-4 sm:pt-5">
        <div className="flex h-[4.4rem] items-center justify-between gap-6 rounded-full border border-white/10 bg-black/65 px-4 shadow-panel backdrop-blur-xl sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-display text-lg font-semibold tracking-[0.1em] text-white">
              HI
            </span>
            <span className="hidden min-w-0 flex-col sm:flex">
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white">
                Harshal Issrani
              </span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.22em] text-mist">
                Marketing x RevOps
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-mist hover:text-white",
                  isActive(item.href) && "bg-white/[0.06] text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link href="/contact" className={buttonVariants({ size: "sm" })}>
              Start a Conversation
            </Link>
          </div>

          <button
            type="button"
            className="interactive-outline inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <span className="space-y-1.5">
              <span
                className={cn(
                  "block h-px w-5 bg-current transition-transform duration-300",
                  open && "translate-y-[7px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 bg-current transition-opacity duration-300",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 bg-current transition-transform duration-300",
                  open && "-translate-y-[7px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md lg:hidden"
          >
            <div className="shell flex h-full items-start pt-24">
              <motion.div
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="w-full rounded-[2rem] border border-white/10 bg-charcoal/95 p-5 shadow-panel"
              >
                <div className="space-y-3">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block rounded-[1.2rem] border border-white/8 px-4 py-4 text-sm uppercase tracking-[0.28em] text-mist transition hover:border-blue/40 hover:bg-white/[0.04] hover:text-white",
                        isActive(item.href) && "border-red/40 bg-red/10 text-white"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <Link href="/contact" className={buttonVariants({ className: "w-full" })}>
                    Start a Conversation
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
