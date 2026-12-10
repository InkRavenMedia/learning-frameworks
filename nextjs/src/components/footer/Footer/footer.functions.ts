import { useTranslations } from "next-intl";

export function useFooterTranslations() {
  const translate = useTranslations("footer");

  return {
    demo: translate("demo"),
    tagline: translate("tagline"),
  };
}

export function useFooterStorageTranslations() {
  const translate = useTranslations("footer");

  return {
    saved: translate("saved"),
    session: translate("session"),
    storageHint: translate("storageHint"),
    storageUnavailable: translate("storageUnavailable"),
  };
}
