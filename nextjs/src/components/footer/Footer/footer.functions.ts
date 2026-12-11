import { useTranslations } from "next-intl";

import type { AppMode } from "@/api/app-info";

export const MODE_UNAVAILABLE = "unavailable";

export type FooterMode = AppMode | typeof MODE_UNAVAILABLE;

export function useFooterTranslations() {
  const translate = useTranslations("footer");

  return {
    tagline: translate("tagline"),
  };
}

export function useFooterModeTranslations(mode: FooterMode) {
  const translate = useTranslations("footer");

  return {
    modeLabel: translate(mode),
    localOnly: translate("localOnly"),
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
