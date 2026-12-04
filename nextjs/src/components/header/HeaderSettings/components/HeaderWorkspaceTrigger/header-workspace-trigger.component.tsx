"use client";

import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useWorkspaceModal } from "@/components/modals/WorkspaceModal/workspace-modal.functions";

import styles from "./HeaderWorkspaceTrigger.module.scss";

export default function HeaderWorkspaceTrigger({ onBeforeOpen }: { onBeforeOpen?: () => void }) {
  const translate = useTranslations("header");
  const label = translate("workspaceSettings");
  const workspaceModal = useWorkspaceModal();

  function openWorkspace() {
    onBeforeOpen?.();
    workspaceModal.open();
  }

  return (
    <BaseButton
      className={styles.workspace_trigger}
      aria-label={label}
      title={label}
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
