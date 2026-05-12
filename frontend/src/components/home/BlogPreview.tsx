import Link from "next/link";
import { useTranslations } from "next-intl";
import * as React from "react";

import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import type { BlogPost } from "@/lib/types";

interface Props {
  posts: BlogPost[];
  locale: string;
}

export function BlogPreview({ posts, locale }: Props) {
  const t = useTranslations();

  if (!posts.length) return null;

  return (
    <Section id="blog" className="border-t border-white/[0.04]">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow={t("sections.blog.eyebrow")}
          title={t("sections.blog.title")}
          subtitle={t("sections.blog.subtitle")}
          className="mb-0 md:mb-0"
        />
        <Link
          href={`/${locale}/blog`}
          className="text-xs uppercase tracking-[0.24em] text-silver-200 hover:text-white"
        >
          {t("common.viewAll")} →
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {posts.map((post, index) => (
          <Reveal key={post.id} delay={index * 0.06}>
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
                <p className="mt-3 line-clamp-2 text-sm text-silver-300">{post.excerpt}</p>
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
    </Section>
  );
}
