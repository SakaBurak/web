import { ArrowLeft, ShieldCheck } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getSolution } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const solution = await getSolution(safeLocale, slug);
  if (!solution) return { title: "Solution not found" };
  return { title: solution.title, description: solution.summary };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const solution = await getSolution(locale, slug);
  if (!solution) notFound();

  const t = await getTranslations({ locale, namespace: "solutions" });

  return (
    <>
      <PageHero eyebrow={solution.category} title={solution.title} subtitle={solution.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`/${locale}/demo`} variant="metal" size="md">
            Demo
          </Button>
          <Button href={`/${locale}/contact`} variant="secondary" size="md">
            Contact
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            {solution.body ? (
              <Reveal>
                <article className="prose prose-invert max-w-none whitespace-pre-line text-silver-200">
                  {solution.body}
                </article>
              </Reveal>
            ) : (
              <p className="text-silver-300">{solution.summary}</p>
            )}

            {solution.services && solution.services.length > 0 ? (
              <div className="mt-12">
                <h2 className="font-display text-2xl text-white md:text-3xl">
                  {t("viewServices")}
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {solution.services.map((service, index) => (
                    <Reveal key={service.id} delay={index * 0.05}>
                      <Card interactive>
                        <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-silver-100">
                          <ShieldCheck size={18} />
                        </div>
                        <h3 className="mt-4 font-display text-lg text-white">{service.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-silver-300">
                          {service.summary}
                        </p>
                      </Card>
                    </Reveal>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="md:col-span-4">
            <Card>
              <h3 className="font-display text-lg text-white">KaleSec Highlights</h3>
              <ul className="mt-4 space-y-3 text-sm text-silver-300">
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-blue" />
                  Sertifikalı, çok katmanlı koruma mimarisi
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-silver-200" />
                  Sahadan gelen olay müdahale ekibi
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-silver-300" />
                  TS 13298 / ISO 27001 uyumlu süreçler
                </li>
              </ul>
            </Card>
          </aside>
        </div>

        <div className="mt-16">
          <Link
            href={`/${locale}/solutions`}
            className="inline-flex items-center gap-2 text-sm text-silver-300 hover:text-white"
          >
            <ArrowLeft size={14} /> Back
          </Link>
        </div>
      </Section>
    </>
  );
}
