import { useTranslations } from "next-intl";

import { displayName } from "@/package.json";

export function useHeaderLogoTranslations() {
  const translate = useTranslations("header");

  return { home: translate("home", { appName: displayName }) };
}
