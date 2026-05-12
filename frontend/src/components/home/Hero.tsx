"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";

const ShieldCanvas = dynamic(
  () => import("./ShieldCanvas").then((mod) => mod.ShieldCanvas),
  { ssr: false, loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-ink-100/40" /> },
);

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export function Hero() {
  const t = useTranslations();
  const locale = useLocale();

  const stats = [
    { label: t("hero.stats.clients"), value: "30+" },
    { label: t("hero.stats.audits"), value: "120+" },
    { label: t("hero.stats.vulns"), value: "400+" },
    { label: t("hero.stats.uptime"), value: "24/7" },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-24 pt-16 md:grid-cols-12 md:px-10 md:pb-32 md:pt-24">
        <div className="md:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-silver-200"
          >
            <ShieldCheck size={14} className="text-accent-blue" />
            {t("hero.eyebrow")}
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-6 font-display text-4xl leading-[1.05] sm:text-5xl md:text-[3.6rem]"
          >
            <span className="text-metal">{t("hero.title")}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 max-w-xl text-base leading-relaxed text-silver-300 md:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={`/${locale}/demo`} variant="metal" size="lg">
              {t("hero.primaryCta")}
              <ArrowRight size={16} />
            </Button>
            <Button href={`/${locale}/solutions`} variant="secondary" size="lg">
              {t("hero.secondaryCta")}
            </Button>
          </motion.div>

          <motion.dl {...fadeUp(0.45)} className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-silver-500">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl text-white md:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="md:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-full"
          >
            <div
              className="pointer-events-none absolute inset-2 rounded-full border border-white/[0.08]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-10 rounded-full border border-white/[0.05]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-blue/10 blur-3xl"
              aria-hidden
            />
            <div className="absolute inset-0">
              <ShieldCanvas className="h-full w-full" />
            </div>
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-silver-200 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-blue" />
              KaleSec · Live Security Layer
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 1.2 }}
        className="border-y border-white/[0.06] bg-black/50"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 overflow-x-auto whitespace-nowrap px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-silver-400 md:px-10">
          {[
            "ISO 27001",
            "TS 13298",
            "NATO Compliant",
            "SOC 2 Type II",
            "OWASP Verified",
            "PCI DSS",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-silver-500" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      <BackgroundPattern />

      <Link
        aria-label="Scroll to next section"
        href="#solutions"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-silver-300 backdrop-blur"
      >
        Scroll
      </Link>
    </section>
  );
}

function BackgroundPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
      <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-blue/20 blur-[140px]" />
    </div>
  );
}
