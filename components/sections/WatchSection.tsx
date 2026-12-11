import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { watchShot } from "@/lib/media";

const watches = [
  { key: "today", file: "01-none" },
  { key: "add", file: "02-addFood" },
  { key: "fasting", file: "04-fasting", featured: true },
  { key: "timer", file: "03-workoutTimer" },
  { key: "water", file: "05-water" },
] as const;

export async function WatchSection() {
  const t = await getTranslations("watch");
  const locale = await getLocale();

  return (
    <section id="watch" className="watch-glow scroll-mt-20 overflow-hidden pb-24 pt-16">
      <div className="wrap relative">
        <ScrollReveal className="center">
          <div className="eyebrow">{t("eyebrow")}</div>
          <h2 className="display h2">
            {t("titleA")} <span className="grad-text">{t("titleB")}</span>
          </h2>
          <p className="lead">{t("lead")}</p>
        </ScrollReveal>

        <div className="wall">
          {watches.map((w, i) => (
            <ScrollReveal key={w.key} delay={i * 70}>
              <figure className={`watch${"featured" in w ? " m" : ""}`}>
                <div className="body">
                  <Image
                    src={watchShot(locale, w.file)}
                    alt={t(`captions.${w.key}`)}
                    width={422}
                    height={514}
                    sizes="(max-width: 900px) 44vw, 230px"
                  />
                </div>
                <figcaption>{t(`captions.${w.key}`)}</figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
