import { createContext, useContext } from "react";

export const WorkspaceModalContext = createContext<{
  dialogId: string;
  open: () => void;
} | null>(null);

export function useWorkspaceModal() {
  const workspaceModal = useContext(WorkspaceModalContext);

  if (!workspaceModal) {
    throw new Error("Workspace modal triggers require a WorkspaceModalHost.");
  }

  return workspaceModal;
}
