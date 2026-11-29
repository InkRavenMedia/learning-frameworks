import { workspacePages, type WorkspacePageId } from './workspace-navigation';

export function getWorkspaceLinks(labels: Record<WorkspacePageId, string>) {
  return workspacePages.map((page) => ({ page, label: labels[page] }));
}
