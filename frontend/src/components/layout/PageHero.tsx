import * as React from "react";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.04]">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden />
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-14 md:px-10 md:pb-20 md:pt-20">
        {eyebrow ? (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-silver-200">
            <span className="h-1 w-1 rounded-full bg-silver-200" />
            {eyebrow}
          </div>
        ) : null}
        <h1 className="font-display text-4xl leading-tight md:text-6xl">
          <span className="text-metal">{title}</span>
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-base text-silver-300 md:text-lg">{subtitle}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
