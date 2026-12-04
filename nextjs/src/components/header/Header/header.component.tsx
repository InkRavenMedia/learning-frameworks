import HeaderLogo from "@/components/header/HeaderLogo/header-logo.component";
import HeaderMobileMenuTrigger from "@/components/header/HeaderMobileMenuTrigger/header-mobile-menu-trigger.component";
import HeaderNavigation from "@/components/header/HeaderNavigation/header-navigation.component";
import HeaderSettings from "@/components/header/HeaderSettings/header-settings.component";

import { useHeaderTranslations } from "./header.functions";
import styles from "./Header.module.scss";

export default function Header() {
  const { homeLabel, navigationLabel, links } = useHeaderTranslations();

  return (
    <header className={styles.header}>
      <HeaderLogo label={homeLabel} />
      <div className={styles.header__desktop}>
        <HeaderNavigation label={navigationLabel} links={links} />
      </div>
      <div className={styles.header__controls}>
        <HeaderSettings />
        <div className={styles.header__mobile_trigger}>
          <HeaderMobileMenuTrigger />
        </div>
      </div>
    </header>
  );
}
