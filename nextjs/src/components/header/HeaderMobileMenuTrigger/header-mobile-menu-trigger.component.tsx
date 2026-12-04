import { Menu, X } from "lucide-react";
import type { Ref } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderMobileMenuTranslations } from "@/components/header/HeaderMobileMenu/header-mobile-menu.functions";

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
  const translations = useHeaderMobileMenuTranslations();
  const label = isOpen ? translations.closeMenu : translations.openMenu;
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
