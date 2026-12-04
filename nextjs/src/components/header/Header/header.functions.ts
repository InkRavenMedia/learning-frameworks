import { useTranslations } from "next-intl";

import { displayName } from "@/package.json";
import { CHAT_PATH, routing } from "@/i18n/routing";

const navigation = [
  { href: CHAT_PATH, key: "chat" },
  { href: "/knowledge", key: "knowledge" },
  { href: "/mcp", key: "mcpTools" },
  { href: "/activity", key: "activity" },
] as const;

export function useHeaderTranslations() {
  const translate = useTranslations("header");

  return {
    get homeLabel() {
      return translate("home", { appName: displayName });
    },
    get navigationLabel() {
      return translate("mainNavigation");
    },
    get mobileMenuLabel() {
      return translate("mobileMenu");
    },
    get links() {
      return navigation.map(({ href, key }) => ({ href, label: translate(key) }));
    },
    get openMenuLabel() {
      return translate("openMenu");
    },
    get closeMenuLabel() {
      return translate("closeMenu");
    },
    get preferencesLabel() {
      return translate("preferences");
    },
    get localOnlyLabel() {
      return translate("localOnly");
    },
    get workspaceLabel() {
      return translate("workspace");
    },
    get workspaceSettingsLabel() {
      return translate("workspaceSettings");
    },
    get languageLabel() {
      return translate("language");
    },
    get languageOptions() {
      return routing.locales.map((locale) => ({
        value: locale,
        label: translate(`languages.${locale}`),
        lang: locale,
      }));
    },
    get darkModeLabel() {
      return translate("darkMode");
    },
    get switchToLightLabel() {
      return translate("switchToLight");
    },
    get switchToDarkLabel() {
      return translate("switchToDark");
    },
  };
}
