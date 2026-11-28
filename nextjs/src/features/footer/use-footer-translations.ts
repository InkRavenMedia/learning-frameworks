import { useTranslations } from "next-intl";

export function useFooterTranslations() {
  const translate = useTranslations("footer");

  return {
    demo: translate("demo"),
    tagline: translate("tagline"),
    saved: translate("saved"),
    session: translate("session"),
    storageHint: translate("storageHint"),
  };
}
