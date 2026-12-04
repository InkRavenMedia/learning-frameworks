import HeaderLogo from "@/components/header/HeaderLogo/header-logo.component";
import HeaderMobileMenu from "@/components/header/HeaderMobileMenu/header-mobile-menu.component";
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
        <div className={styles.header__settings}>
          <HeaderSettings />
        </div>
      </div>
      <div className={styles.header__mobile}>
        <HeaderMobileMenu />
      </div>
    </header>
  );
}
