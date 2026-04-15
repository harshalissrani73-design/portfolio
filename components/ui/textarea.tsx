import * as React from "react";

import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "interactive-outline flex min-h-[180px] w-full rounded-[1.4rem] border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white placeholder:text-muted outline-none transition focus:border-blue/70 focus:bg-white/[0.06]",
        className
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";
