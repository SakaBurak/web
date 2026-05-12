import { Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";

import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const buildHref = (slug: string) => `/${locale}${slug ? `/${slug}` : ""}`;
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-white/[0.06] bg-ink-50">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-40" aria-hidden />
      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="md:col-span-5">
          <Logo href={buildHref("")} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-silver-300">
            {t("footer.tagline")}
          </p>
          <div className="mt-6 flex items-center gap-3 text-sm text-silver-400">
            <MapPin size={16} className="text-silver-300" />
            {t("footer.address")}
          </div>
          <div className="mt-2 flex items-center gap-3 text-sm text-silver-400">
            <Mail size={16} className="text-silver-300" />
            <a href="mailto:hello@kalesec.com" className="hover:text-white">
              hello@kalesec.com
            </a>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <SocialLink href="https://linkedin.com" label="LinkedIn">
              <Linkedin size={16} />
            </SocialLink>
            <SocialLink href="https://twitter.com" label="Twitter">
              <Twitter size={16} />
            </SocialLink>
            <SocialLink href="https://github.com" label="GitHub">
              <Github size={16} />
            </SocialLink>
          </div>
        </div>

        <FooterColumn title={t("footer.navTitle")}>
          <FooterLink href={buildHref("about")}>{t("nav.about")}</FooterLink>
          <FooterLink href={buildHref("services")}>{t("nav.services")}</FooterLink>
          <FooterLink href={buildHref("team")}>{t("nav.team")}</FooterLink>
          <FooterLink href={buildHref("blog")}>{t("nav.blog")}</FooterLink>
          <FooterLink href={buildHref("careers")}>{t("nav.careers")}</FooterLink>
        </FooterColumn>

        <FooterColumn title={t("footer.solutionsTitle")}>
          <FooterLink href={`${buildHref("solutions")}/blockchain-guvenligi`}>
            Blockchain
          </FooterLink>
          <FooterLink href={`${buildHref("solutions")}/ai-guvenligi`}>AI</FooterLink>
          <FooterLink href={`${buildHref("solutions")}/savunma-sistemleri`}>
            {t("industries.defense")}
          </FooterLink>
          <FooterLink href={buildHref("demo")}>{t("nav.demo")}</FooterLink>
          <FooterLink href={buildHref("contact")}>{t("nav.contact")}</FooterLink>
        </FooterColumn>

        <FooterColumn title={t("footer.legalTitle")}>
          <FooterLink href="#">{t("footer.kvkk")}</FooterLink>
          <FooterLink href="#">{t("footer.privacy")}</FooterLink>
          <FooterLink href="#">{t("footer.terms")}</FooterLink>
        </FooterColumn>
      </div>

      <div className="relative border-t border-white/[0.06]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-silver-500 md:flex-row md:items-center md:px-10">
          <span>
            © {year} KALE Security. {t("footer.rights")}
          </span>
          <span className="font-display tracking-[0.4em] text-silver-300">
            SECURE TODAY · DEFEND TOMORROW
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="md:col-span-2 lg:col-span-2">
      <h4 className="text-xs uppercase tracking-[0.22em] text-silver-200">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-silver-400 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-silver-200 transition-all hover:border-white/40 hover:text-white"
    >
      {children}
    </a>
  );
}
