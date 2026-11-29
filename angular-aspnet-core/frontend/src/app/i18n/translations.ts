import { Injectable, isDevMode } from '@angular/core';
import { provideTransloco, type TranslocoLoader } from '@jsverse/transloco';
import { of } from 'rxjs';
import deFooter from './messages/de/footer.json';
import deWorkspace from './messages/de/workspace.json';
import enFooter from './messages/en/footer.json';
import enWorkspace from './messages/en/workspace.json';

export const appLocales = ['en', 'de'] as const;
export type AppLocale = (typeof appLocales)[number];

const translations = {
  en: { footer: enFooter, workspace: enWorkspace },
  de: { footer: deFooter, workspace: deWorkspace },
} satisfies Record<AppLocale, { footer: typeof enFooter; workspace: typeof enWorkspace }>;

@Injectable()
class AppTranslationLoader implements TranslocoLoader {
  getTranslation(language: string) {
    const locale = language === 'de' ? 'de' : 'en';
    return of(translations[locale]);
  }
}

export const translationProviders = provideTransloco({
  config: {
    availableLangs: [...appLocales],
    defaultLang: 'en',
    fallbackLang: 'en',
    reRenderOnLangChange: true,
    prodMode: !isDevMode(),
  },
  loader: AppTranslationLoader,
});
