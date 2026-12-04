import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import styles from "@/components/header/HeaderSettings/HeaderSettings.module.scss";

export default function HeaderWorkspaceTrigger() {
  const translate = useTranslations("header");
  const label = translate("workspaceSettings");

  return (
    <BaseButton
      className={styles.settings_control}
      aria-label={label}
      title={label}
      disabled
    >
      <SlidersHorizontal
        className={styles.settings_control__icon}
        aria-hidden="true"
      />
    </BaseButton>
  );
}
