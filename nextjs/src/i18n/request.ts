import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import de from "./messages/de.json";
import deFooter from "./messages/de/footer";
import deHeader from "./messages/de/header";
import deWorkspaceModal from "./messages/de/workspace-modal";
import en from "./messages/en.json";
import enFooter from "./messages/en/footer";
import enHeader from "./messages/en/header";
import enWorkspaceModal from "./messages/en/workspace-modal";
import { routing } from "./routing";

const messages = {
  en: { ...en, footer: enFooter, header: enHeader, workspaceModal: enWorkspaceModal },
  de: { ...de, footer: deFooter, header: deHeader, workspaceModal: deWorkspaceModal },
};

export default getRequestConfig(async ({ locale: overrideLocale }) => {
  const locale = overrideLocale ?? (await rootLocale());
  if (!hasLocale(routing.locales, locale)) notFound();

  return { locale, messages: messages[locale] };
});
