import { DOCUMENT, inject } from '@angular/core';
import type { Route, Routes } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { map } from 'rxjs';
import { appLocales, type AppLocale } from './i18n/translations';
import { WorkspaceLayout } from './workspace/workspace-layout';
import { workspacePages } from './workspace/workspace-navigation';
import { WorkspacePage } from './workspace/workspace-page';

function localizedWorkspace(locale: AppLocale): Route {
  return {
    path: locale,
    component: WorkspaceLayout,
    resolve: {
      locale: () => {
        const transloco = inject(TranslocoService);
        const document = inject(DOCUMENT);
        return transloco.load(locale).pipe(
          map(() => {
            transloco.setActiveLang(locale);
            document.documentElement.lang = locale;
            return locale;
          }),
        );
      },
    },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'chat' },
      ...workspacePages.map((page) => ({
        path: page,
        component: WorkspacePage,
        data: { page },
      })),
    ],
  };
}

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en/chat' },
  ...appLocales.map(localizedWorkspace),
  ...workspacePages.map((page): Route => ({
    path: page,
    pathMatch: 'full',
    redirectTo: `en/${page}`,
  })),
];
