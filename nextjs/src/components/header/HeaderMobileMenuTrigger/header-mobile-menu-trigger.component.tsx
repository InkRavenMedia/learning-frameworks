import { Menu } from "lucide-react";
import type { Ref } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import styles from "./HeaderMobileMenuTrigger.module.scss";

type HeaderMobileMenuTriggerProps = {
  ref: Ref<HTMLButtonElement>;
  dialogId: string;
  isOpen: boolean;
  onClick: () => void;
};

export default function HeaderMobileMenuTrigger({
  ref,
  dialogId,
  isOpen,
  onClick,
}: HeaderMobileMenuTriggerProps) {
  const { openMenuLabel } = useHeaderTranslations();

  return (
    <BaseButton
      ref={ref}
      className={styles.trigger}
      aria-label={openMenuLabel}
      title={openMenuLabel}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={dialogId}
      onClick={onClick}
    >
      <Menu className={styles.trigger__icon} aria-hidden="true" />
    </BaseButton>
  );
}
