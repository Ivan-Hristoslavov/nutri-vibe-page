import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import "../globals.css";
import { Providers } from "@/app/providers";
import { ThemeScript } from "@/components/theme/theme-script";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ScrollToTopButton } from "@/components/site/scroll-to-top-button";
import { CookieConsent } from "@/components/site/CookieConsent";
import { type Locale, locales } from "@/i18n/routing";
import { VercelInsights } from "@/components/analytics/vercel-insights";
import { buildSiteMetadata } from "@/lib/seo";

const bodyFont = localFont({
  src: [
    { path: "../fonts/SofiaSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/SofiaSans-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/SofiaSans-Bold.ttf", weight: "700", style: "normal" },
    { path: "../fonts/SofiaSans-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "../fonts/SofiaSans-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const displayFont = localFont({
  src: "../fonts/SofiaSansExtraCondensed-BlackItalic.ttf",
  weight: "900",
  style: "italic",
  variable: "--font-display",
  display: "swap",
});

type LayoutParams = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutParams) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildSiteMetadata({
    locale: locale as Locale,
    title: t("title"),
    description: t("description"),
    ogAlt: t("ogAlt"),
    keywords: t("keywords"),
  });
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LayoutParams>) {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) {
    notFound();
  }

  setRequestLocale(locale as Locale);

  return (
    <html
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
      lang={locale}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="bg-background text-foreground flex min-h-full flex-col font-sans">
        <NextIntlClientProvider>
          <Providers>
            <Header />
            <main id="top" className="page-canvas relative z-[1] flex-1 scroll-mt-0">
              {children}
            </main>
            <ScrollToTopButton />
            <Footer />
            <CookieConsent />
          </Providers>
        </NextIntlClientProvider>
        <VercelInsights />
      </body>
    </html>
  );
}
