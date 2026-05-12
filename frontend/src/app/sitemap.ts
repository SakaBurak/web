import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com";

const STATIC_PATHS = [
  "",
  "about",
  "solutions",
  "services",
  "team",
  "blog",
  "careers",
  "contact",
  "demo",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of STATIC_PATHS) {
      const url = `${SITE_URL}/${locale}${path ? `/${path}` : ""}`;
      entries.push({
        url,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${SITE_URL}/${l}${path ? `/${path}` : ""}`]),
          ),
        },
      });
    }
  }

  return entries;
}
