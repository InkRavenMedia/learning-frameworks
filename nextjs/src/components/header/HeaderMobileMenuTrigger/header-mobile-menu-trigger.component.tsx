import { Menu } from "lucide-react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import styles from "./HeaderMobileMenuTrigger.module.scss";

export default function HeaderMobileMenuTrigger() {
  const { openMenuLabel } = useHeaderTranslations();

  return (
    <BaseButton
      className={styles.trigger}
      aria-label={openMenuLabel}
      title={openMenuLabel}
      disabled
    >
      <Menu className={styles.trigger__icon} aria-hidden="true" />
    </BaseButton>
  );
}
