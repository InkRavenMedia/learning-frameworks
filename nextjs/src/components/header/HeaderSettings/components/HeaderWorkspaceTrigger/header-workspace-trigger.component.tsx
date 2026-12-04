"use client";

import { SlidersHorizontal } from "lucide-react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useWorkspaceModal } from "@/components/modals/WorkspaceModal/workspace-modal.functions";

import { useHeaderSettingsTranslations } from "../../header-settings.functions";
import styles from "./HeaderWorkspaceTrigger.module.scss";

export default function HeaderWorkspaceTrigger({ onBeforeOpen }: { onBeforeOpen?: () => void }) {
  const { workspaceSettings } = useHeaderSettingsTranslations();
  const workspaceModal = useWorkspaceModal();

  function openWorkspace() {
    onBeforeOpen?.();
    workspaceModal.open();
  }

  return (
    <BaseButton
      className={styles.workspace_trigger}
      aria-label={workspaceSettings}
      title={workspaceSettings}
      aria-haspopup="dialog"
      aria-controls={workspaceModal.dialogId}
      onClick={openWorkspace}
    >
      <SlidersHorizontal
        className={styles.workspace_trigger__icon}
        aria-hidden="true"
      />
    </BaseButton>
  );
}
