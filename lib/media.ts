import type { Locale } from "@/i18n/routing";

/** Screens exist in en/de/ro; Bulgarian falls back to English. */
function mediaDir(locale: Locale | string) {
  return locale === "de" || locale === "ro" ? locale : "en";
}

export const APP_SHOT = { width: 760, height: 1651 } as const;

export function appShot(locale: Locale | string, name: string) {
  return `/app/${mediaDir(locale)}/${name}.jpg`;
}

export function watchShot(locale: Locale | string, name: string) {
  return `/watch/${mediaDir(locale)}/${name}.png`;
}

/** Splits "Choose your plan" into ["Choose your", "plan"] for a highlighted last word. */
export function splitLast(text: string): [string, string] {
  const i = text.lastIndexOf(" ");
  return i === -1 ? ["", text] : [text.slice(0, i), text.slice(i + 1)];
}
