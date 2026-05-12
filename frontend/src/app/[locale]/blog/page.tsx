import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getPosts } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const t = await getTranslations({ locale: safeLocale, namespace: "blog" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function BlogIndex({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const posts = await getPosts(locale);

  return (
    <>
      <PageHero eyebrow="Blog" title={t("blog.title")} subtitle={t("blog.subtitle")} />

      <Section>
        {posts.length === 0 ? (
          <p className="text-silver-300">{t("blog.noPosts")}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.05}>
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-ink-100 to-ink-50 transition-all hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink-200">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        backgroundImage: post.cover
                          ? `url(${post.cover})`
                          : "linear-gradient(135deg, #111 0%, #1a1a1a 50%, #050505 100%)",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    {post.category ? (
                      <Badge variant="outline" className="absolute left-4 top-4">
                        {post.category.name}
                      </Badge>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg leading-snug text-white transition-colors group-hover:text-metal">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-silver-300">{post.excerpt}</p>
                    <div className="mt-auto flex items-center justify-between pt-6 text-[11px] uppercase tracking-[0.2em] text-silver-500">
                      <span>{new Date(post.published_at).toLocaleDateString(locale)}</span>
                      <span>
                        {post.reading_minutes} {t("common.minRead")}
                      </span>
                    </div>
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
