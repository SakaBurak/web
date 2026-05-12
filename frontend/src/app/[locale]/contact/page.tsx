import { Mail, MapPin, Phone } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/ContactForm";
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
  const t = await getTranslations({ locale: safeLocale, namespace: "contact" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Card glow className="h-full">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-silver-100">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-silver-400">
                    Adres
                  </p>
                  <p className="mt-1 text-sm text-silver-200">{t("footer.address")}</p>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-silver-100">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-silver-400">E-mail</p>
                  <a href="mailto:hello@kalesec.com" className="text-sm text-silver-100 hover:text-white">
                    hello@kalesec.com
                  </a>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-silver-100">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-silver-400">Phone</p>
                  <p className="text-sm text-silver-100">+90 (212) 000 00 00</p>
                </div>
              </div>
              <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.06] bg-grid h-48" />
            </Card>
          </div>
          <div className="md:col-span-7">
            <Card>
              <ContactForm />
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
