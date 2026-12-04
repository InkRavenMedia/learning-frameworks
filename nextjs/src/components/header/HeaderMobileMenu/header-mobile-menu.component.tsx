"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderTranslations } from "@/components/header/Header/header.functions";
import HeaderLogo from "@/components/header/HeaderLogo/header-logo.component";
import HeaderMobileMenuTrigger from "@/components/header/HeaderMobileMenuTrigger/header-mobile-menu-trigger.component";
import HeaderNavigation from "@/components/header/HeaderNavigation/header-navigation.component";
import HeaderSettings from "@/components/header/HeaderSettings/header-settings.component";

import { useMobileMenu } from "./header-mobile-menu.functions";
import styles from "./HeaderMobileMenu.module.scss";

export default function HeaderMobileMenu() {
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menu = useMobileMenu(dialogRef, triggerRef, closeButtonRef);
  const translate = useTranslations("header");
  const { homeLabel, navigationLabel, links } = useHeaderTranslations();
  const closeLabel = translate("closeMenu");

  return (
    <>
      <HeaderMobileMenuTrigger
        ref={triggerRef}
        dialogId={dialogId}
        isOpen={menu.isOpen}
        onClick={menu.open}
      />
      <dialog
        ref={dialogRef}
        id={dialogId}
        className={styles.mobile_menu}
        aria-label={translate("mobileMenu")}
        onCancel={(event) => {
          event.preventDefault();
          menu.close();
        }}
      >
        <div className={styles.mobile_menu__heading}>
          <HeaderLogo label={homeLabel} onNavigate={menu.close} />
          <BaseButton
            ref={closeButtonRef}
            className={styles.mobile_menu__close}
            aria-label={closeLabel}
            title={closeLabel}
            onClick={menu.close}
          >
            <X className={styles.mobile_menu__close_icon} aria-hidden="true" />
          </BaseButton>
        </div>
        <div className={styles.mobile_menu__body}>
          <HeaderNavigation
            label={navigationLabel}
            links={links}
            vertical
            onNavigate={menu.close}
          />
          <div className={styles.mobile_menu__settings}>
            <HeaderSettings stacked onBeforeOpenWorkspace={menu.close} />
          </div>
        </div>
      </dialog>
    </>
  );
}
