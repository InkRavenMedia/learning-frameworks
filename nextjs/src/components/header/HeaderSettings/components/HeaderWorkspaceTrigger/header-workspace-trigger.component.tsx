"use client";

import { SlidersHorizontal } from "lucide-react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderTranslations } from "@/components/header/Header/header.functions";
import { useWorkspaceModal } from "@/components/modals/WorkspaceModal/workspace-modal.functions";

import styles from "./HeaderWorkspaceTrigger.module.scss";

export default function HeaderWorkspaceTrigger({ onBeforeOpen }: { onBeforeOpen?: () => void }) {
  const { workspaceSettingsLabel } = useHeaderTranslations();
  const workspaceModal = useWorkspaceModal();

  function openWorkspace() {
    onBeforeOpen?.();
    workspaceModal.open();
  }

  return (
    <BaseButton
      className={styles.workspace_trigger}
      aria-label={workspaceSettingsLabel}
      title={workspaceSettingsLabel}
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
