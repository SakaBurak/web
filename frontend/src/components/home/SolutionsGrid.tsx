import { Brain, Link2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import * as React from "react";

import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import type { Solution } from "@/lib/types";

interface Props {
  solutions: Solution[];
  locale: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  link: Link2,
  brain: Brain,
  shield: ShieldCheck,
};

const ACCENT_MAP: Record<string, string> = {
  silver: "from-silver-50 via-silver-200 to-steel-500",
  blue: "from-accent-blue via-steel-300 to-steel-600",
  steel: "from-steel-200 via-steel-400 to-steel-700",
};

export function SolutionsGrid({ solutions, locale }: Props) {
  const t = useTranslations("sections.solutions");
  const tt = useTranslations("solutions");

  if (!solutions.length) {
    return (
      <Section id="solutions">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <p className="text-silver-400">—</p>
      </Section>
    );
  }

  return (
    <Section id="solutions">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-6 md:grid-cols-3">
        {solutions.map((solution, index) => {
          const Icon = ICON_MAP[solution.icon] ?? ShieldCheck;
          const gradient = ACCENT_MAP[solution.accent_color] ?? ACCENT_MAP.silver;
          return (
            <Reveal key={solution.id} delay={index * 0.08}>
              <Card interactive className="h-full">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-black`}
                >
                  <Icon size={20} />
                </div>
                <h3 className="mt-6 font-display text-xl text-white">{solution.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-300">
                  {solution.summary}
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5 text-[11px] uppercase tracking-[0.22em] text-silver-400">
                  <span>{solution.category}</span>
                  <Link
                    href={`/${locale}/solutions/${solution.slug}`}
                    className="text-silver-200 transition-colors hover:text-white"
                  >
                    {tt("viewServices")} →
                  </Link>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
