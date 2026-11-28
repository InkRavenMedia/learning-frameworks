import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import de from "./messages/de.json";
import deFooter from "./messages/de/footer";
import en from "./messages/en.json";
import enFooter from "./messages/en/footer";
import { routing } from "./routing";

const messages = {
  en: { ...en, footer: enFooter },
  de: { ...de, footer: deFooter },
};

export default getRequestConfig(async ({ locale: overrideLocale }) => {
  const locale = overrideLocale ?? (await rootLocale());
  if (!hasLocale(routing.locales, locale)) notFound();

  return { locale, messages: messages[locale] };
});
