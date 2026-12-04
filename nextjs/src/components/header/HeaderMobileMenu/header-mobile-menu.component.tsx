"use client";

import { useHeaderTranslations } from "@/components/header/Header/header.functions";
import HeaderMobileMenuTrigger from "@/components/header/HeaderMobileMenuTrigger/header-mobile-menu-trigger.component";
import HeaderNavigation from "@/components/header/HeaderNavigation/header-navigation.component";
import HeaderSettings from "@/components/header/HeaderSettings/header-settings.component";

import { useMobileMenu } from "./header-mobile-menu.functions";
import styles from "./HeaderMobileMenu.module.scss";

export default function HeaderMobileMenu() {
  const mobileMenu = useMobileMenu();
  const menu = mobileMenu.menu;
  const { navigationLabel, mobileMenuLabel, links } = useHeaderTranslations();

  return (
    <>
      <HeaderMobileMenuTrigger
        {...mobileMenu.elements.trigger}
        menuId={menu.id}
        isOpen={menu.isOpen}
        onClick={menu.toggle}
      />
      <section
        {...mobileMenu.elements.panel}
        id={menu.id}
        className={styles.mobile_menu}
        aria-label={mobileMenuLabel}
        hidden={!menu.isOpen}
      >
        <div className={styles.mobile_menu__body}>
          <HeaderNavigation
            label={navigationLabel}
            links={links}
            vertical
            onNavigate={menu.close}
          />
          <HeaderSettings
            className={styles.mobile_menu__settings}
            stacked
            onBeforeOpenWorkspace={menu.close}
          />
        </div>
      </section>
    </>
  );
}
