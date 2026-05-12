import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/cn";

interface LogoProps {
  href?: string;
  showWordmark?: boolean;
  className?: string;
  variant?: "compact" | "banner";
}

export function Logo({
  href = "/",
  showWordmark = true,
  className,
  variant = "compact",
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label="KALE Security"
    >
      {variant === "banner" ? <BannerMark /> : <CompactMark showWordmark={showWordmark} />}
    </Link>
  );
}

function BannerMark() {
  return (
    <Image
      src="/images/kalesec1.jpg"
      alt="KALE Security"
      width={1024}
      height={576}
      priority
      className="h-9 w-auto select-none transition-transform duration-300 group-hover:scale-[1.02] md:h-10"
    />
  );
}

function CompactMark({ showWordmark }: { showWordmark: boolean }) {
  return (
    <>
      <ShieldMark />
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base tracking-[0.28em] text-white">KALE</span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.42em] text-silver-300">
            Security
          </span>
        </span>
      ) : null}
    </>
  );
}

function ShieldMark() {
  return (
    <span
      className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-md ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105"
      aria-hidden
    >
      <Image
        src="/images/brand/logo-64.png"
        alt=""
        width={64}
        height={64}
        priority
        className="h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-br from-white/[0.08] via-transparent to-white/0" />
    </span>
  );
}
