import { Banknote, Building2, Cpu, Factory, Landmark, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";

import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";

const INDUSTRIES: { key: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { key: "defense", icon: ShieldCheck },
  { key: "banking", icon: Banknote },
  { key: "government", icon: Landmark },
  { key: "energy", icon: Factory },
  { key: "blockchain", icon: Cpu },
  { key: "telecom", icon: Building2 },
];

export function IndustriesGrid() {
  const t = useTranslations();

  return (
    <Section className="border-t border-white/[0.04]">
      <SectionHeader
        eyebrow={t("sections.industries.eyebrow")}
        title={t("sections.industries.title")}
        subtitle={t("sections.industries.subtitle")}
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {INDUSTRIES.map((industry, index) => {
          const Icon = industry.icon;
          return (
            <Reveal key={industry.key} delay={index * 0.05}>
              <div className="group relative flex flex-col items-center gap-3 rounded-xl border border-white/[0.06] bg-ink-100/40 p-5 text-center transition-all hover:-translate-y-0.5 hover:border-white/15 hover:bg-ink-100">
                <div className="grid h-11 w-11 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-silver-100 transition-colors group-hover:text-white">
                  <Icon size={18} />
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-silver-300 group-hover:text-white">
                  {t(`industries.${industry.key}`)}
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
