import { getTranslations } from "next-intl/server";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { splitLast } from "@/lib/media";

export async function Faq() {
  const t = await getTranslations("faq");
  const nav = await getTranslations("nav");
  const [titleA, titleB] = splitLast(t("title"));

  return (
    <section id="faq" className="scroll-mt-20 py-20">
      <div className="wrap">
        <ScrollReveal className="center">
          <div className="eyebrow">{nav("faq")}</div>
          <h2 className="display h2" style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
            {titleA} <span className="grad-text">{titleB}</span>
          </h2>
          <p className="lead">{t("subtitle")}</p>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-10 max-w-3xl">
          <FaqAccordion />
        </ScrollReveal>
      </div>
    </section>
  );
}
