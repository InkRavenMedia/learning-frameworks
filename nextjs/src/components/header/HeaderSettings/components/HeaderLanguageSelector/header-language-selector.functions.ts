import { hasLocale, useLocale } from "next-intl";

import { useHeaderTranslations } from "@/components/header/Header/header.functions";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function useHeaderLanguageSelector() {
  const currentLocale = useLocale();
  const { languageLabel, languageOptions } = useHeaderTranslations();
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
    label: languageLabel,
    options: languageOptions,
    changeLocale,
  };
}
