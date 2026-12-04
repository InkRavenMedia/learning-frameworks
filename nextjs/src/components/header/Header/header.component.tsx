import HeaderLogo from "@/components/header/HeaderLogo/header-logo.component";
import HeaderMobileMenu from "@/components/header/HeaderMobileMenu/header-mobile-menu.component";
import HeaderNavigation from "@/components/header/HeaderNavigation/header-navigation.component";
import HeaderSettings from "@/components/header/HeaderSettings/header-settings.component";

import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <HeaderLogo />
      <div className={styles.header__desktop}>
        <HeaderNavigation />
        <HeaderSettings className={styles.header__tools} />
      </div>
      <div className={styles.header__mobile}>
        <HeaderMobileMenu />
      </div>
    </header>
  );
}
