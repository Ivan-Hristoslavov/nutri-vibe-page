import { getTranslations } from "next-intl/server";

import { AppStoreLink } from "@/components/analytics/app-store-link";
import { PulseLine } from "@/components/ui/PulseLine";

export async function FinalCta() {
  const t = await getTranslations("finalCta");

  return (
    <section id="download" className="scroll-mt-20 pt-6">
      <div className="final">
        <PulseLine stroke="#0B0B0F" strokeWidth={10} />
        <h2 className="display">{t("title")}</h2>
        <p>{t("subtitle")}</p>
        <AppStoreLink location="final_cta" className="btn-volt">
          {t("cta")}
        </AppStoreLink>
      </div>
    </section>
  );
}
