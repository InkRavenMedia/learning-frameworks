import { hasLocale, useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function useHeaderLanguageSelector() {
  const currentLocale = useLocale();
  const translate = useTranslations("header");
  const router = useRouter();
  const pathname = usePathname();

  function changeLocale(selectedLocale: string) {
    if (
      selectedLocale === currentLocale ||
      !hasLocale(routing.locales, selectedLocale)
    ) {
      return;
    }

    const { search, hash } = window.location;
    router.replace(`${pathname}${search}${hash}`, {
      locale: selectedLocale,
      scroll: false,
    });
  }

  return {
    currentLocale,
    label: translate("language"),
    options: routing.locales.map((locale) => ({
      value: locale,
      label: translate(`languages.${locale}`),
      lang: locale,
    })),
    changeLocale,
  };
}
