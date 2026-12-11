"use client";

import { useState, type MouseEvent } from "react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { AppStoreLink } from "@/components/analytics/app-store-link";
import { PulseLogo } from "@/components/ui/PulseLogo";
import { navAnchors } from "@/lib/constants";
import { scrollToTop } from "@/lib/scroll-to-top";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isHome) return;
    event.preventDefault();
    setOpen(false);
    scrollToTop();
  }

  return (
    <header className="nav-wrap">
      <div className="nav-pill">
        <Link href="/" className="brand" aria-label="NutriVibe" onClick={handleLogoClick}>
          <PulseLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navAnchors.map((item) => (
            <a key={item.id} href={isHome ? `#${item.id}` : `/#${item.id}`} className="nav-link">
              {t(item.labelKey)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
          <AppStoreLink location="header" className="btn-volt hidden !py-2.5 sm:inline-flex">
            {t("download")}
          </AppStoreLink>
          <button
            type="button"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="nav-mobile lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile">
            {navAnchors.map((item) => (
              <a
                key={item.id}
                href={isHome ? `#${item.id}` : `/#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 font-bold text-foreground transition hover:bg-surface-secondary"
              >
                {t(item.labelKey)}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-between gap-3 pt-3">
            <LanguageSwitcher align="start" />
            <AppStoreLink location="header_mobile" className="btn-volt flex-1">
              {t("download")}
            </AppStoreLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
