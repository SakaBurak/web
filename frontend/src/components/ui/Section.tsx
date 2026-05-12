import * as React from "react";

import { cn } from "@/lib/cn";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  container?: boolean;
}

export function Section({
  as: Component = "section",
  container = true,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Component className={cn("relative py-20 md:py-28", className)} {...rest}>
      {container ? (
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10">{children}</div>
      ) : (
        children
      )}
    </Component>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-silver-200">
          <span className="h-1 w-1 rounded-full bg-silver-200" />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="font-display text-3xl leading-tight md:text-5xl">
        <span className="text-metal">{title}</span>
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-2xl text-base text-silver-300 md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
