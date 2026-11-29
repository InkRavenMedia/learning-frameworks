import { messages, type Locale } from '@/app/i18n/messages';

export const workspacePages = ['chat', 'knowledge', 'mcp', 'activity'] as const;
export type WorkspacePageId = (typeof workspacePages)[number];

export function workspaceTitle(locale: Locale, page: WorkspacePageId): string {
  const labels = messages[locale];
  return page === 'knowledge' ? labels.Knowledge.title : labels.Workspace[page];
}
