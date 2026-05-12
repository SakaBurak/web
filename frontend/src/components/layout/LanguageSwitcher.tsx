"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import * as React from "react";

import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const current = useLocale() as Locale;

  const swap = (next: Locale) => {
    if (!pathname) return;
    const segments = pathname.split("/");
    if (segments.length > 1) {
      segments[1] = next;
    }
    router.push(segments.join("/") || `/${next}`);
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 text-xs uppercase tracking-[0.2em]",
        className,
      )}
    >
      {locales.map((locale) => {
        const active = current === locale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => swap(locale)}
            className={cn(
              "rounded-full px-3 py-1 transition-colors",
              active
                ? "bg-white text-black"
                : "text-silver-300 hover:text-white",
            )}
            aria-pressed={active}
          >
            {locale}
          </button>
        );
      })}
    </div>
  );
}
