import { Menu } from "lucide-react";

import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import styles from "./HeaderMobileMenuTrigger.module.scss";

export default function HeaderMobileMenuTrigger() {
  const { openMenuLabel } = useHeaderTranslations();

  return (
    <button
      type="button"
      className={styles.trigger}
      aria-label={openMenuLabel}
      title={openMenuLabel}
      disabled
    >
      <Menu className={styles.trigger__icon} aria-hidden="true" />
    </button>
  );
}
