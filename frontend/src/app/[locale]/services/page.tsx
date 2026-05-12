import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getServices } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "services" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "services" });
  const services = await getServices(locale);

  return (
    <>
      <PageHero eyebrow="Services" title={t("title")} subtitle={t("subtitle")} />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <Card interactive className="h-full">
                <span className="text-[10px] uppercase tracking-[0.3em] text-silver-500">
                  #{service.order || service.id}
                </span>
                <h3 className="mt-3 font-display text-xl text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-300">{service.summary}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
