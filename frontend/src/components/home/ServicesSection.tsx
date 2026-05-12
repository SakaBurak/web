import { useTranslations } from "next-intl";
import * as React from "react";

import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import type { Service } from "@/lib/types";

import { ServicesScroller } from "./ServicesScroller";

interface Props {
  services: Service[];
}

export function ServicesSection({ services }: Props) {
  const t = useTranslations("sections.services");

  return (
    <Section id="services" className="border-t border-white/[0.04]">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <ServicesScroller services={services} />
      <div className="grid gap-4 md:hidden">
        {services.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.05}>
            <Card>
              <h3 className="font-display text-lg text-white">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-300">{service.summary}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
