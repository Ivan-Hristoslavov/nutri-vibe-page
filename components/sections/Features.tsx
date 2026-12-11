import { getLocale, getTranslations } from "next-intl/server";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { PhoneShot } from "@/components/ui/PhoneShot";
import { appShot } from "@/lib/media";

const rows = [
  { key: "scan", num: "01", reverse: false, shots: ["02-add-food", "03-food-detail", "01-today"], up: [1] },
  { key: "progress", num: "02", reverse: true, shots: ["08-progress", "09-scale", "07-fasting"], up: [1] },
  { key: "gym", num: "03", reverse: false, shots: ["04-plan", "05-set", "06-rest", "10-interval"], up: [1, 3] },
] as const;

export async function Features() {
  const t = await getTranslations("features");
  const locale = await getLocale();

  return (
    <section id="features" className="scroll-mt-20 py-24">
      <div className="wrap">
        <ScrollReveal className="center">
          <div className="eyebrow">{t("eyebrow")}</div>
          <h2 className="display h2">
            {t("titleA")} <span className="grad-text">{t("titleB")}</span>
          </h2>
          <p className="lead">{t("subtitle")}</p>
        </ScrollReveal>

        {rows.map((row) => {
          const points = t.raw(`rows.${row.key}.points`) as string[];
          const alts = t.raw(`rows.${row.key}.alts`) as string[];
          return (
            <div key={row.key} className={`frow${row.reverse ? " rev" : ""}`}>
              <ScrollReveal className="ftxt">
                <div className="num">{row.num}</div>
                <div className="eyebrow">{t(`rows.${row.key}.eyebrow`)}</div>
                <h3 className="display">
                  {t(`rows.${row.key}.title`)}{" "}
                  <span className="grad-text">{t(`rows.${row.key}.highlight`)}</span>
                </h3>
                <p className="lead">{t(`rows.${row.key}.lead`)}</p>
                <ul className="pts">
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <div className="stage">
                  <div className="strip">
                    {row.shots.map((shot, i) => (
                      <PhoneShot
                        key={shot}
                        className={(row.up as readonly number[]).includes(i) ? "up" : ""}
                        src={appShot(locale, shot)}
                        alt={alts[i] ?? ""}
                      />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
