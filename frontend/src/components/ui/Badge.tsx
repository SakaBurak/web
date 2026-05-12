import * as React from "react";

import { cn } from "@/lib/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "muted";
}

export function Badge({ className, variant = "default", ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider",
        variant === "default" && "bg-white/10 text-white",
        variant === "outline" && "border border-white/15 text-silver-200",
        variant === "muted" && "bg-white/[0.04] text-silver-300",
        className,
      )}
      {...rest}
    />
  );
}
