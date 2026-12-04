import HeaderLanguageSelector from "@/components/header/HeaderLanguageSelector/header-language-selector.component";
import HeaderLocalIndicator from "@/components/header/HeaderLocalIndicator/header-local-indicator.component";
import HeaderLogo from "@/components/header/HeaderLogo/header-logo.component";
import HeaderMobileMenuTrigger from "@/components/header/HeaderMobileMenuTrigger/header-mobile-menu-trigger.component";
import HeaderNavigation from "@/components/header/HeaderNavigation/header-navigation.component";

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
        <div className={styles.header__local_indicator}>
          <HeaderLocalIndicator />
        </div>
        <HeaderLanguageSelector />
        <div className={styles.header__mobile_trigger}>
          <HeaderMobileMenuTrigger />
        </div>
      </div>
    </header>
  );
}
