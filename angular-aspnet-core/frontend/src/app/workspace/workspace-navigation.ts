import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import type workspaceMessages from '@/app/i18n/messages/en/workspace.json';

export const workspacePages = ['chat', 'knowledge', 'mcp', 'activity'] as const;
export type WorkspacePageId = (typeof workspacePages)[number];

export function useWorkspaceTranslations() {
  const transloco = inject(TranslocoService);
  return transloco.translateObject<typeof workspaceMessages>('workspace');
}
