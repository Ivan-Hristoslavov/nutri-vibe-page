"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { AppStoreLink } from "@/components/analytics/app-store-link";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { splitLast } from "@/lib/media";

export function Pricing() {
  const t = useTranslations("pricing");
  const nav = useTranslations("nav");
  const [yearly, setYearly] = useState(true);
  const [titleA, titleB] = splitLast(t("title"));

  const free = t.raw("free.features") as string[];
  const pro = t.raw("pro.features") as string[];
  const ai = t.raw("aiPro.features") as string[];
  const per = yearly ? t("perYear") : t("perMonth");

  return (
    <section id="pricing" className="scroll-mt-20 py-20">
      <div className="wrap">
        <ScrollReveal className="center">
          <div className="eyebrow">{nav("pricing")}</div>
          <h2 className="display h2">
            {titleA} <span className="grad-text">{titleB}</span>
          </h2>
          <p className="lead">{t("subtitle")}</p>
          <div className="bill" role="group">
            <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
              {t("monthly")}
            </button>
            <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
              {t("yearly")}
            </button>
          </div>
          {yearly ? <p className="trial mt-3">{t("saveBadge")}</p> : null}
        </ScrollReveal>

        <div className="plans">
          <ScrollReveal className="flex">
            <article className="plan w-full">
              <h3 className="display">{t("free.name")}</h3>
              <div className="price">
                {t("free.price")} <small>{t("free.period")}</small>
              </div>
              <ul>
                {free.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <AppStoreLink location="pricing_free" className="btn-ghost">
                {t("free.cta")}
              </AppStoreLink>
            </article>
          </ScrollReveal>

          <ScrollReveal className="flex" delay={80}>
            <article className="plan w-full">
              <h3 className="display">{t("pro.name")}</h3>
              <div className="price">
                {yearly ? t("pro.priceYearly") : t("pro.priceMonthly")} <small>{per}</small>
              </div>
              <ul>
                {pro.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <AppStoreLink location="pricing_pro" className="btn-ghost">
                {t("subscribeCta")}
              </AppStoreLink>
              <small className="trial">{t("trial")}</small>
            </article>
          </ScrollReveal>

          <ScrollReveal className="flex" delay={160}>
            <article className="plan pro w-full">
              <span className="badge">{t("mostPopular")}</span>
              <h3 className="display">{t("aiPro.name")}</h3>
              <div className="price">
                {yearly ? t("aiPro.priceYearly") : t("aiPro.priceMonthly")} <small>{per}</small>
              </div>
              <ul>
                {ai.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <AppStoreLink location="pricing_ai" className="btn-volt">
                {t("subscribeCta")}
              </AppStoreLink>
            </article>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="packs">
            <div>
              <h4 className="display">{t("packs.title")}</h4>
              <p>{t("packs.body")}</p>
            </div>
            {[
              ["10", "$1.99"],
              ["30", "$4.99"],
              ["100", "$14.99"],
            ].map(([n, price]) => (
              <div key={n} className="pk">
                <b>{n}</b>
                <span>
                  {t("packs.unit")} · {price}
                </span>
              </div>
            ))}
          </div>
          <p className="credits">
            <b>{t("creditsTitle")}.</b> {t("creditsBody")} {t("recipeAiNote")} {t("footnote")}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
