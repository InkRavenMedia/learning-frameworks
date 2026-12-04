import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";

import BaseButton from "@/components/generic/BaseButton/base-button.component";

import styles from "./HeaderWorkspaceTrigger.module.scss";

export default function HeaderWorkspaceTrigger() {
  const translate = useTranslations("header");
  const label = translate("workspaceSettings");

  return (
    <BaseButton
      className={styles.workspace_trigger}
      aria-label={label}
      title={label}
      disabled
    >
      <SlidersHorizontal
        className={styles.workspace_trigger__icon}
        aria-hidden="true"
      />
    </BaseButton>
  );
}
