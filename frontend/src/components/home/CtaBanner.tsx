import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

interface Props {
  locale: string;
}

export function CtaBanner({ locale }: Props) {
  const t = useTranslations("sections.ctaBanner");

  return (
    <Section className="pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-ink-100 via-ink-50 to-black p-10 md:p-16">
          <div
            className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-blue/30 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-3xl text-white md:text-4xl">
                <span className="text-metal">{t("title")}</span>
              </h3>
              <p className="mt-4 text-base text-silver-300">{t("subtitle")}</p>
            </div>
            <Button href={`/${locale}/demo`} variant="metal" size="lg">
              {t("cta")}
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
