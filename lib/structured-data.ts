import { getTranslations } from "next-intl/server";

import { APP_STORE_URL, getSiteOrigin } from "@/lib/constants";
import { FAQ_ITEM_KEYS } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function buildHomeStructuredData(locale: Locale) {
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const site = getSiteOrigin();
  const origin = site.origin.replace(/\/$/, "");
  const pageUrl = `${origin}/${locale}`;

  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "NutriVibe - AI Food Scanner",
    alternateName: "NutriVibe AI Calorie Counter",
    operatingSystem: "iOS",
    applicationCategory: "HealthApplication",
    applicationSubCategory: "NutritionApplication",
    description: tMeta("description"),
    inLanguage: locale,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "117",
      bestRating: "5",
      worstRating: "1",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      url: APP_STORE_URL,
      availability: "https://schema.org/InStock",
    },
    screenshot: ["01-today", "02-add-food", "03-food-detail", "07-fasting", "08-progress"].map(
      (name) => `${origin}/app/en/${name}.jpg`,
    ),
    featureList: [
      "AI food photo scanner",
      "Calorie and macro tracking",
      "Intermittent fasting timer",
      "Water and weight tracking",
      "Gym workout timer",
      "Apple Watch app",
    ],
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    url: pageUrl,
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NutriVibe - AI Food Scanner",
    url: site.origin,
    inLanguage: locale,
    description: tMeta("description"),
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NutriVibe",
    alternateName: "NutriVibe - AI Food Scanner",
    url: site.origin,
    logo: `${site.origin.replace(/\/$/, "")}/brand/icon.png`,
    sameAs: [APP_STORE_URL],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEM_KEYS.map((key) => ({
      "@type": "Question",
      name: tFaq(`items.${key}.question`),
      acceptedAnswer: {
        "@type": "Answer",
        text: tFaq(`items.${key}.answer`),
      },
    })),
  };

  return [softwareApplication, webSite, organization, faqPage];
}
