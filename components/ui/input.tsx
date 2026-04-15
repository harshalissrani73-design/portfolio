import * as React from "react";

import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "interactive-outline flex h-12 w-full rounded-[1.1rem] border border-white/10 bg-white/[0.035] px-4 text-sm text-white placeholder:text-muted outline-none transition focus:border-blue/70 focus:bg-white/[0.06]",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
