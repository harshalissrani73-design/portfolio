import * as React from "react";

import { cn } from "@/lib/utils";

const variantStyles = {
  primary:
    "border border-red/30 bg-red text-white hover:-translate-y-0.5 hover:bg-redBright hover:shadow-glow-red focus-visible:ring-blue",
  secondary:
    "border border-white/12 bg-white/[0.03] text-white hover:-translate-y-0.5 hover:border-blue/60 hover:bg-blue/10 hover:text-blueBright focus-visible:ring-blue",
  ghost:
    "bg-transparent text-mist hover:bg-white/[0.04] hover:text-white focus-visible:ring-blue"
};

const sizeStyles = {
  default: "h-12 px-6 text-xs uppercase tracking-[0.28em]",
  lg: "h-14 px-8 text-xs uppercase tracking-[0.32em]",
  sm: "h-10 px-4 text-[11px] uppercase tracking-[0.22em]"
};

export function buttonVariants({
  variant = "primary",
  size = "default",
  className
}: {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  className?: string;
}) {
  return cn(
    "interactive-outline inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
