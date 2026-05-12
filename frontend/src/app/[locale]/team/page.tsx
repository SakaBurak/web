import { Github, Linkedin, Twitter } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getTeam } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "team" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "team" });
  const team = await getTeam(locale);

  return (
    <>
      <PageHero eyebrow="Team" title={t("title")} subtitle={t("subtitle")} />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.05}>
              <Card interactive className="h-full">
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-ink-200 via-ink-100 to-black">
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full place-items-center font-display text-3xl text-silver-300">
                      {member.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  )}
                </div>
                <h3 className="mt-5 font-display text-lg text-white">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-silver-300">
                  {member.role}
                </p>
                {member.bio ? (
                  <p className="mt-3 text-sm text-silver-400 line-clamp-3">{member.bio}</p>
                ) : null}
                <div className="mt-5 flex items-center gap-3 text-silver-400">
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="hover:text-white"
                    >
                      <Linkedin size={16} />
                    </a>
                  ) : null}
                  {member.twitter ? (
                    <a
                      href={member.twitter}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Twitter"
                      className="hover:text-white"
                    >
                      <Twitter size={16} />
                    </a>
                  ) : null}
                  {member.github ? (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="hover:text-white"
                    >
                      <Github size={16} />
                    </a>
                  ) : null}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
