"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const NAV_KEYS = [
  "home",
  "about",
  "solutions",
  "services",
  "team",
  "blog",
  "careers",
  "contact",
] as const;

const NAV_HREFS: Record<(typeof NAV_KEYS)[number], string> = {
  home: "",
  about: "about",
  solutions: "solutions",
  services: "services",
  team: "team",
  blog: "blog",
  careers: "careers",
  contact: "contact",
};

/**
 * The condensed brand banner that appears once the page is scrolled.
 *
 * It is a faithful HTML/CSS rebuild of `kalesec1.jpg` — left K-shield mark,
 * vertical divider, and the "KALE / SECURITY" wordmark stack — except the
 * literal "E" of "KALE" is rendered as three horizontal bars (matching the
 * brand typography) and is itself the menu trigger button. So the wordmark
 * and the menu control are fused into a single coherent shape.
 */
function CondensedBrand({
  href,
  open,
  onToggle,
  onNavigate,
}: {
  href: string;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div className="flex items-center gap-3 md:gap-5">
      <Link
        href={href}
        onClick={onNavigate}
        aria-label="KALE Security · Anasayfa"
        className="group flex items-center gap-3 md:gap-5"
      >
        <span className="block h-10 w-10 overflow-hidden rounded-md ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-[1.04] md:h-11 md:w-11">
          <Image
            src="/images/brand/logo-64.png"
            alt=""
            width={64}
            height={64}
            priority
            className="h-full w-full object-cover"
          />
        </span>
        <span className="hidden h-9 w-px bg-white/20 md:block" />
      </Link>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1">
          <Link
            href={href}
            onClick={onNavigate}
            aria-label="KALE Security · Anasayfa"
            className="font-display text-xl leading-none tracking-[0.18em] text-white transition-colors hover:text-silver-100 md:text-2xl"
          >
            KAL
          </Link>

          {/*
            Container heights (14px / 18px) are tuned to match the optical
            cap-height of the KAL wordmark (text-xl / text-2xl + leading-none),
            so the top bar lines up with the KAL apex and the bottom bar with
            the KAL baseline. All three bars share the same 2px height to avoid
            sub-pixel rendering making one of them look thicker than the rest.
            translate-y values come from (container - bar) / 2:
              mobile: (14 - 2) / 2 = 6px
              md:    (18 - 2) / 2 = 8px
          */}
          <button
            type="button"
            onClick={onToggle}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            aria-controls="primary-menu"
            className="group relative flex h-[14px] w-[18px] flex-col justify-between transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 md:h-[18px] md:w-[22px]"
          >
            <span
              className={cn(
                "block h-[2px] w-full bg-white transition-transform duration-300",
                open && "translate-y-[6px] rotate-45 md:translate-y-[8px]",
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-full bg-white transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-full bg-white transition-transform duration-300",
                open && "-translate-y-[6px] -rotate-45 md:-translate-y-[8px]",
              )}
            />
          </button>
        </div>

        <Link
          href={href}
          onClick={onNavigate}
          aria-hidden
          tabIndex={-1}
          className="mt-1.5 select-none font-display text-[9px] tracking-[0.42em] text-silver-300 md:text-[10px] md:tracking-[0.46em]"
        >
          SECURITY
        </Link>
      </div>
    </div>
  );
}

/**
 * Standalone "E" hamburger used in compact mode on small screens — same shape
 * as the inline E inside `CondensedBrand`, so the icon language stays
 * consistent across both header states.
 */
function EBars({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex h-[16px] w-[18px] flex-col justify-between", className)}
      aria-hidden
    >
      <span className="block h-[2px] w-full bg-current" />
      <span className="block h-[2px] w-full bg-current" />
      <span className="block h-[2px] w-full bg-current" />
    </span>
  );
}

export function NavBar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname() || "";
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const buildHref = (slug: string) => `/${locale}${slug ? `/${slug}` : ""}`;
  const home = `/${locale}`;
  const isCondensed = scrolled;
  const closeMenu = React.useCallback(() => setOpen(false), []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-white/[0.06] bg-black/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-16 w-full max-w-7xl items-center px-6 md:h-20 md:px-10",
          isCondensed ? "justify-start" : "justify-between",
        )}
      >
        {isCondensed ? (
          <CondensedBrand
            href={home}
            open={open}
            onToggle={() => setOpen((v) => !v)}
            onNavigate={closeMenu}
          />
        ) : (
          <>
            <Logo href={home} />

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              {NAV_KEYS.map((key) => {
                const href = buildHref(NAV_HREFS[key]);
                const active =
                  key === "home" ? pathname === href : pathname.startsWith(href);
                return (
                  <Link
                    key={key}
                    href={href}
                    className={cn(
                      "relative text-sm tracking-wide transition-colors",
                      active ? "text-white" : "text-silver-300 hover:text-white",
                    )}
                  >
                    {t(key)}
                    {active ? (
                      <span className="absolute -bottom-2 left-0 right-0 mx-auto h-px w-6 bg-gradient-to-r from-transparent via-silver-100 to-transparent" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <LanguageSwitcher />
              <Button href={buildHref("demo")} variant="metal" size="sm">
                {t("demo")}
              </Button>
            </div>

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-silver-100 transition-colors hover:border-white/30 hover:text-white lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={open}
              aria-controls="primary-menu"
            >
              <EBars />
            </button>
          </>
        )}
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="primary-menu"
            key="primary-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-t border-white/[0.06] bg-black/95 backdrop-blur-xl"
          >
            <div className="mx-auto w-full max-w-7xl px-6 py-8 md:px-10 md:py-10">
              <nav
                className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-2"
                aria-label="Açılan menü"
              >
                {NAV_KEYS.map((key, idx) => {
                  const href = buildHref(NAV_HREFS[key]);
                  const active =
                    key === "home" ? pathname === href : pathname.startsWith(href);
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: 0.04 + idx * 0.025,
                        ease: "easeOut",
                      }}
                    >
                      <Link
                        href={href}
                        onClick={closeMenu}
                        className={cn(
                          "group flex items-center justify-between rounded-md border px-4 py-4 text-base transition-all",
                          active
                            ? "border-white/30 bg-white/5 text-white"
                            : "border-white/[0.06] text-silver-200 hover:border-white/30 hover:bg-white/5 hover:text-white",
                        )}
                      >
                        <span className="font-display tracking-[0.18em] uppercase">
                          {t(key)}
                        </span>
                        <span className="text-silver-500 transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
                <LanguageSwitcher />
                <Button href={buildHref("demo")} variant="metal" size="sm" onClick={closeMenu}>
                  {t("demo")}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
