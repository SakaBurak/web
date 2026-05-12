import * as React from "react";

import { cn } from "@/lib/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  interactive?: boolean;
}

export function Card({
  className,
  children,
  glow = false,
  interactive = false,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-100 to-ink-50 p-6 transition-all duration-300",
        glow && "shadow-glow-soft",
        interactive &&
          "hover:-translate-y-1 hover:border-white/20 hover:bg-ink-100 hover:shadow-glow",
        className,
      )}
      {...rest}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      >
        <div className="absolute inset-0 bg-radial-glow" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
