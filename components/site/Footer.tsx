import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { AppStoreLink } from "@/components/analytics/app-store-link";
import { Link } from "@/i18n/navigation";
import { PulseLogo } from "@/components/ui/PulseLogo";
import { navAnchors } from "@/lib/constants";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";

export async function Footer() {
  const t = await getTranslations("footer");
  const hero = await getTranslations("hero");
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fcta">
          <h4 className="display">
            {t("ctaA")} <span className="grad-text">{t("ctaB")}</span>
          </h4>
          <AppStoreLink location="footer" aria-label={hero("ctaPrimary")} className="inline-flex transition hover:scale-[1.02]">
            <Image
              src="/marketing/download-on-app-store.svg"
              alt={hero("ctaPrimary")}
              width={160}
              height={54}
              className="h-14 w-auto"
            />
          </AppStoreLink>
        </div>

        <div className="fgrid">
          <div>
            <Link href="/" className="brand" aria-label="NutriVibe">
              <PulseLogo />
            </Link>
            <p>{t("tagline")}</p>
            <p style={{ fontSize: "0.9rem" }}>{t("availability")}</p>
          </div>

          <nav aria-label={t("productHeading")}>
            <h5>{t("productHeading")}</h5>
            {navAnchors.map((item) => (
              <a key={item.id} className="fl" href={`/#${item.id}`}>
                {t(`links.${item.labelKey}`)}
              </a>
            ))}
          </nav>

          <nav aria-label={t("legalHeading")}>
            <h5>{t("legalHeading")}</h5>
            <Link className="fl" href="/privacy">
              {t("links.privacy")}
            </Link>
            <Link className="fl" href="/terms">
              {t("links.terms")}
            </Link>
          </nav>

          <div>
            <h5>{t("languageHeading")}</h5>
            <LanguageSwitcher align="start" />
          </div>
        </div>
      </div>

      <div className="fbig" aria-hidden>
        Nutrivibe
      </div>
      <div className="fbot">
        <div className="wrap">
          <span>
            &copy; {year} NutriVibe. {t("rights")}
          </span>
          <span className="ok">
            <i />
            {t("platforms")}
          </span>
          <span>{t("trademark")}</span>
        </div>
      </div>
    </footer>
  );
}
