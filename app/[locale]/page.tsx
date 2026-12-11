import { setRequestLocale } from "next-intl/server";

import { StructuredData } from "@/components/seo/structured-data";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Features } from "@/components/sections/Features";
import { WatchSection } from "@/components/sections/WatchSection";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { type Locale } from "@/i18n/routing";
import { buildHomeStructuredData } from "@/lib/structured-data";

type PageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const structuredData = await buildHomeStructuredData(locale as Locale);

  return (
    <>
      <StructuredData data={structuredData} />
      <Hero />
      <Marquee />
      <Features />
      <WatchSection />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
