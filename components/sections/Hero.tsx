import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { AppStoreLink } from "@/components/analytics/app-store-link";
import { PhoneShot } from "@/components/ui/PhoneShot";
import { PulseLine } from "@/components/ui/PulseLine";
import { appShot } from "@/lib/media";

export async function Hero() {
  const t = await getTranslations("hero");
  const proof = await getTranslations("socialProof");
  const locale = await getLocale();

  const stats = [
    { value: `${proof("ratingValue")}★`, label: proof("ratingLabel") },
    { value: proof("foodsValue"), label: proof("foodsLabel") },
    { value: proof("languagesValue"), label: proof("languagesLabel") },
  ];

  return (
    <section className="hero">
      <PulseLine className="hero-line" />
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="pill">
              <i />
              <span>{t("badge")}</span>
            </span>
            <h1 className="display">
              {t("titleA")}
              <br />
              <span className="grad-text">{t("titleB")}</span>
              <span className="sr-only"> — {t("h1Keyword")}</span>
            </h1>
            <p className="lead">{t("subtitle")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <AppStoreLink location="hero" aria-label={t("ctaPrimary")} className="inline-flex transition hover:scale-[1.02]">
                <Image
                  src="/marketing/download-on-app-store.svg"
                  alt={t("ctaPrimary")}
                  width={160}
                  height={54}
                  className="h-[52px] w-auto"
                  preload
                />
              </AppStoreLink>
              <a href="#features" className="btn-ghost">
                {t("ctaSecondary")}
              </a>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="phones">
            <PhoneShot className="b" src={appShot(locale, "07-fasting")} alt="" sizes="240px" />
            <PhoneShot className="c" src={appShot(locale, "08-progress")} alt="" sizes="240px" />
            <PhoneShot className="a" src={appShot(locale, "01-today")} alt={t("screenshotAlt")} preload sizes="280px" />
            <div className="chip" style={{ left: "-3%", top: 70 }}>
              <b className="volt-text">300</b>
              {t("chipKcal")}
            </div>
            <div className="chip" style={{ right: "-1%", bottom: 60 }}>
              <b>14:32</b>
              {t("chipFast")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
