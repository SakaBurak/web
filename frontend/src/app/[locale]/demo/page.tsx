import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { DemoForm } from "@/components/forms/DemoForm";
import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "demo" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function DemoPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "demo" });

  return (
    <>
      <PageHero eyebrow="Demo" title={t("title")} subtitle={t("subtitle")} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <Card glow>
            <DemoForm />
          </Card>
        </div>
      </Section>
    </>
  );
}
