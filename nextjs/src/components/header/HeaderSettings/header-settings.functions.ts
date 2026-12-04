import { useTranslations } from "next-intl";

export function useHeaderSettingsTranslations() {
  const translate = useTranslations("header");

  return {
    get preferences() {
      return translate("preferences");
    },
    get localOnly() {
      return translate("localOnly");
    },
    get workspace() {
      return translate("workspace");
    },
    get workspaceSettings() {
      return translate("workspaceSettings");
    },
    get language() {
      return translate("language");
    },
    get darkMode() {
      return translate("darkMode");
    },
    get switchToLight() {
      return translate("switchToLight");
    },
    get switchToDark() {
      return translate("switchToDark");
    },
  };
}
