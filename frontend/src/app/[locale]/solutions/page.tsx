import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getSolutions } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "solutions" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "solutions" });
  const solutions = await getSolutions(locale);

  return (
    <>
      <PageHero eyebrow="Solutions" title={t("title")} subtitle={t("subtitle")} />

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {solutions.map((solution, index) => (
            <Reveal key={solution.id} delay={index * 0.08}>
              <Link href={`/${locale}/solutions/${solution.slug}`} className="block h-full">
                <Card interactive className="h-full">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-silver-500">
                    {solution.category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-white">{solution.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver-300">
                    {solution.summary}
                  </p>
                  <div className="mt-8 border-t border-white/[0.06] pt-5 text-[11px] uppercase tracking-[0.22em] text-silver-200">
                    {t("viewServices")} →
                  </div>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
