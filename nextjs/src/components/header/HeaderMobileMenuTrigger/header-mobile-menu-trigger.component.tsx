import { Menu, X } from "lucide-react";
import type { Ref } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import styles from "./HeaderMobileMenuTrigger.module.scss";

type HeaderMobileMenuTriggerProps = {
  ref: Ref<HTMLButtonElement>;
  menuId: string;
  isOpen: boolean;
  onClick: () => void;
};

export default function HeaderMobileMenuTrigger({
  ref,
  menuId,
  isOpen,
  onClick,
}: HeaderMobileMenuTriggerProps) {
  const translations = useHeaderTranslations();
  const label = isOpen ? translations.closeMenuLabel : translations.openMenuLabel;
  const Icon = isOpen ? X : Menu;

  return (
    <BaseButton
      ref={ref}
      className={styles.trigger}
      aria-label={label}
      title={label}
      aria-expanded={isOpen}
      aria-controls={menuId}
      onClick={onClick}
    >
      <Icon className={styles.trigger__icon} aria-hidden="true" />
    </BaseButton>
  );
}
