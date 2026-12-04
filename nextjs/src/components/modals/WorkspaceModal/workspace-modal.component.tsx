import { ArrowRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Ref } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { ButtonVariant } from "@/components/generic/BaseButton/button-config";

import WorkspaceModalBody from "./components/WorkspaceModalBody/workspace-modal-body.component";
import styles from "./WorkspaceModal.module.scss";

type WorkspaceModalProps = {
  id: string;
  ref: Ref<HTMLDialogElement>;
  onClose: () => void;
};

export default function WorkspaceModal({ id, ref, onClose }: WorkspaceModalProps) {
  const translate = useTranslations("workspaceModal");
  const titleId = `${id}-title`;

  return (
    <dialog id={id} ref={ref} className={styles.workspace_modal} aria-labelledby={titleId}>
      <header className={styles.workspace_modal__heading}>
        <div>
          <p className={styles.workspace_modal__eyebrow}>{translate("eyebrow")}</p>
          <h2 id={titleId}>{translate("title")}</h2>
        </div>
        <BaseButton
          variant={ButtonVariant.Icon}
          aria-label={translate("close")}
          onClick={onClose}
        >
          <X aria-hidden="true" />
        </BaseButton>
      </header>

      <WorkspaceModalBody />

      <footer className={styles.workspace_modal__footer}>
        <span>{translate("footer")}</span>
        <BaseButton
          className={styles.workspace_modal__footer_button}
          variant={ButtonVariant.Primary}
          onClick={onClose}
        >
          {translate("done")}
          <ArrowRight size={15} aria-hidden="true" />
        </BaseButton>
      </footer>
    </dialog>
  );
}
