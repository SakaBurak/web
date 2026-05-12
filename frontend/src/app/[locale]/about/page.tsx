import { Award, Compass, Eye, Target } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "about" });
  const values = (t.raw("values") as { title: string; body: string }[]) || [];

  return (
    <>
      <PageHero title={t("title")} subtitle={t("lead")} />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card glow className="h-full">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-silver-50 via-silver-200 to-steel-500 text-black">
                <Target size={20} />
              </div>
              <h3 className="mt-6 font-display text-2xl text-white">{t("missionTitle")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver-300">{t("mission")}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card glow className="h-full">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-blue via-steel-300 to-steel-700 text-black">
                <Eye size={20} />
              </div>
              <h3 className="mt-6 font-display text-2xl text-white">{t("visionTitle")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver-300">{t("vision")}</p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-white/[0.04]">
        <h2 className="font-display text-2xl text-white md:text-3xl">{t("valuesTitle")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.06}>
              <Card interactive className="h-full">
                <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-silver-100">
                  {index === 0 ? <Compass size={18} /> : index === 1 ? <Award size={18} /> : <Eye size={18} />}
                </div>
                <h4 className="mt-5 font-display text-lg text-white">{value.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-silver-300">{value.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
