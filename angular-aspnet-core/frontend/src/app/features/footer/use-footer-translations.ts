import { computed, inject, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { isLocale, messages, type FooterMessages } from '@/app/i18n/messages';

export function useFooterTranslations(): Signal<FooterMessages> {
  const activeRoute = inject(ActivatedRoute);
  const routeData = toSignal<{ locale?: unknown }>(activeRoute.data);

  return computed(() => {
    const routeLocale = routeData()?.locale;
    const currentLocale = isLocale(routeLocale) ? routeLocale : 'en';
    return messages[currentLocale].footer;
  });
}
