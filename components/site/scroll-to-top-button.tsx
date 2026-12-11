"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import { scrollToTop } from "@/lib/scroll-to-top";

const showAfterPx = 480;

export function ScrollToTopButton() {
  const t = useTranslations("nav");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > showAfterPx);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t("scrollToTop")}
      title={t("scrollToTop")}
      onClick={scrollToTop}
      className={`btn-volt fixed bottom-6 right-4 z-40 !h-12 !w-12 !p-0 transition-all duration-300 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 6l-5 5M12 6l5 5M12 7v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
