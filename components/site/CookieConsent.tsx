"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Xmark } from "@gravity-ui/icons";

const CONSENT_KEY = "nutrivibe-cookie-consent";

export function CookieConsent() {
  const t = useTranslations("cookieConsent");
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => {
        setMounted(true);
        requestAnimationFrame(() => setVisible(true));
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  function handleDismiss() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
    setTimeout(() => setMounted(false), 300);
  }

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-label={t("title")}
      className={`fixed bottom-4 left-4 z-50 max-w-sm transition-all duration-300 ease-out sm:bottom-6 sm:left-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/95 p-4 shadow-2xl backdrop-blur-md">
        <button
          onClick={handleDismiss}
          aria-label="Close"
          className="absolute right-2 top-2 rounded-full p-1.5 text-muted transition hover:bg-border/50 hover:text-foreground"
        >
          <Xmark className="h-4 w-4" />
        </button>
        
        <div className="space-y-3 pr-6">
          <div className="flex items-center gap-2">
            <span className="text-lg">🍪</span>
            <p className="text-sm font-semibold text-foreground">{t("title")}</p>
          </div>
          
          <p className="text-xs leading-relaxed text-muted">
            {t("description")}{" "}
            <Link href="/privacy" className="underline hover:text-foreground">
              {t("learnMore")}
            </Link>
          </p>
          
          <button
            onClick={handleDismiss}
            className="brand-gradient w-full rounded-full px-4 py-2 text-sm font-medium text-white shadow-md transition hover:opacity-90 hover:shadow-lg active:scale-[0.98]"
          >
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
