import type { Route, Routes } from '@angular/router';
import type { Locale } from './i18n/messages';
import { WorkspaceLayout } from './workspace/workspace-layout';
import { workspacePages } from './workspace/workspace-navigation';
import { WorkspacePage } from './workspace/workspace-page';

function localizedWorkspace(locale: Locale): Route {
  return {
    path: locale,
    component: WorkspaceLayout,
    data: { locale },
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
  localizedWorkspace('en'),
  localizedWorkspace('de'),
  ...workspacePages.map((page): Route => ({
    path: page,
    pathMatch: 'full',
    redirectTo: `en/${page}`,
  })),
];
