import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { ApplyForm } from "@/components/forms/ApplyForm";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getJob } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const job = await getJob(safeLocale, slug);
  if (!job) return { title: "Position not found" };
  return { title: job.title, description: job.description?.slice(0, 200) };
}

const LOCATION_LABEL = { remote: "remote", hybrid: "hybrid", on_site: "onSite" } as const;
const EMPLOYMENT_LABEL = {
  full_time: "fullTime",
  part_time: "partTime",
  contract: "contract",
  intern: "intern",
} as const;

export default async function JobDetail({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const job = await getJob(locale, slug);
  if (!job) notFound();

  const t = await getTranslations({ locale });

  return (
    <>
      <PageHero eyebrow={job.department} title={job.title}>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge variant="outline">{job.location}</Badge>
          <Badge variant="outline">{t(`common.${LOCATION_LABEL[job.location_type]}`)}</Badge>
          <Badge variant="muted">{t(`common.${EMPLOYMENT_LABEL[job.employment_type]}`)}</Badge>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <article className="space-y-8">
              {job.description ? (
                <Block title={t("careers.title")} body={job.description} />
              ) : null}
              {job.requirements ? (
                <Block title="Requirements" body={job.requirements} />
              ) : null}
              {job.nice_to_have ? (
                <Block title="Nice to have" body={job.nice_to_have} />
              ) : null}
            </article>
            <Link
              href={`/${locale}/careers`}
              className="mt-12 inline-flex items-center gap-2 text-sm text-silver-300 hover:text-white"
            >
              <ArrowLeft size={14} /> Back
            </Link>
          </div>
          <aside className="md:col-span-5">
            <Card glow>
              <h3 className="font-display text-xl text-white">{t("careers.applyTitle")}</h3>
              <p className="mt-2 text-sm text-silver-400">{job.title}</p>
              <ApplyForm slug={job.slug} />
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="font-display text-xl text-white md:text-2xl">{title}</h2>
      <div className="mt-3 whitespace-pre-line text-base leading-relaxed text-silver-200">
        {body}
      </div>
    </section>
  );
}
