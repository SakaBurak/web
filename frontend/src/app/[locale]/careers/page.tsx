import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getJobs } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "careers" });
  return { title: t("title"), description: t("subtitle") };
}

const LOCATION_LABEL = {
  remote: "remote",
  hybrid: "hybrid",
  on_site: "onSite",
} as const;

const EMPLOYMENT_LABEL = {
  full_time: "fullTime",
  part_time: "partTime",
  contract: "contract",
  intern: "intern",
} as const;

export default async function CareersPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const jobs = await getJobs(locale);

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={t("careers.title")}
        subtitle={t("careers.subtitle")}
      />
      <Section>
        {jobs.length === 0 ? (
          <p className="text-silver-300">{t("careers.noJobs")}</p>
        ) : (
          <div className="space-y-4">
            {jobs.map((job, index) => (
              <Reveal key={job.id} delay={index * 0.05}>
                <Link
                  href={`/${locale}/careers/${job.slug}`}
                  className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.06] bg-gradient-to-r from-ink-100 to-ink-50 p-6 transition-all hover:-translate-y-0.5 hover:border-white/20 md:flex-row md:items-center"
                >
                  <div className="flex-1">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-silver-500">
                      {job.department}
                    </span>
                    <h3 className="mt-2 font-display text-xl text-white group-hover:text-metal">
                      {job.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">
                      {t(`common.${LOCATION_LABEL[job.location_type]}`)}
                    </Badge>
                    <Badge variant="muted">
                      {t(`common.${EMPLOYMENT_LABEL[job.employment_type]}`)}
                    </Badge>
                    <span className="text-xs uppercase tracking-[0.22em] text-silver-300 group-hover:text-white">
                      {t("common.openPosition")} →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
