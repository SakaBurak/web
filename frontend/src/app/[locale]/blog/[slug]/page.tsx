import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { isLocale } from "@/i18n/config";
import { getPost } from "@/lib/queries";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "tr";
  const post = await getPost(safeLocale, slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetail({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const post = await getPost(locale, slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "common" });
  const date = new Date(post.published_at).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.04]">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden />
        <div className="mx-auto w-full max-w-3xl px-6 pb-12 pt-12 md:px-10 md:pb-20 md:pt-20">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-sm text-silver-300 hover:text-white"
          >
            <ArrowLeft size={14} /> {t("readMore")}
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {post.category ? <Badge variant="outline">{post.category.name}</Badge> : null}
            <span className="text-xs uppercase tracking-[0.22em] text-silver-400">
              {date} · {post.reading_minutes} {t("minRead")}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl leading-tight md:text-5xl">
            <span className="text-metal">{post.title}</span>
          </h1>
          <p className="mt-4 text-base text-silver-300 md:text-lg">{post.excerpt}</p>
        </div>
      </section>

      {post.cover ? (
        <Section className="py-10">
          <div className="overflow-hidden rounded-3xl border border-white/[0.06]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover}
              alt={post.title}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>
        </Section>
      ) : null}

      <Section>
        <article className="mx-auto max-w-3xl whitespace-pre-line text-base leading-relaxed text-silver-200">
          {post.body}
        </article>
        {post.tags?.length ? (
          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag.id} variant="muted">
                #{tag.name}
              </Badge>
            ))}
          </div>
        ) : null}
      </Section>
    </>
  );
}
