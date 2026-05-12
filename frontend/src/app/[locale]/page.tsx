import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { BlogPreview } from "@/components/home/BlogPreview";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Hero } from "@/components/home/Hero";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { OrganizationJsonLd } from "@/components/layout/OrganizationJsonLd";
import { isLocale } from "@/i18n/config";
import { getPosts, getServices, getSolutions } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "metadata" });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com";

  return {
    title: t("homeTitle"),
    description: t("homeDescription"),
    alternates: {
      canonical: `${siteUrl}/${safeLocale}`,
      languages: {
        tr: `${siteUrl}/tr`,
        en: `${siteUrl}/en`,
      },
    },
    openGraph: {
      title: t("homeTitle"),
      description: t("homeDescription"),
      url: `${siteUrl}/${safeLocale}`,
      siteName: t("siteName"),
      type: "website",
      locale: safeLocale,
      images: [
        {
          url: "/images/kalesec1.jpg",
          width: 1024,
          height: 576,
          alt: "KALE Security",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: ["/images/kalesec1.jpg"],
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const [solutions, services, posts, t] = await Promise.all([
    getSolutions(locale),
    getServices(locale),
    getPosts(locale, 3),
    getTranslations({ locale, namespace: "metadata" }),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com";

  return (
    <>
      <OrganizationJsonLd siteUrl={siteUrl} name={t("siteName")} tagline={t("tagline")} />
      <Hero />
      <SolutionsGrid solutions={solutions} locale={locale} />
      <IndustriesGrid />
      <ServicesSection services={services} />
      <BlogPreview posts={posts} locale={locale} />
      <CtaBanner locale={locale} />
    </>
  );
}
