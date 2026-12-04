import HeaderLanguageSelector from "@/components/header/HeaderLanguageSelector/header-language-selector.component";
import HeaderLocalIndicator from "@/components/header/HeaderLocalIndicator/header-local-indicator.component";
import HeaderThemeToggle from "@/components/header/HeaderThemeToggle/header-theme-toggle.component";
import HeaderWorkspaceTrigger from "@/components/header/HeaderWorkspaceTrigger/header-workspace-trigger.component";

import styles from "./HeaderSettings.module.scss";

export default function HeaderSettings() {
  return (
    <div className={styles.settings}>
      <div className={styles.settings__status}>
        <HeaderLocalIndicator />
      </div>
      <HeaderWorkspaceTrigger />
      <HeaderLanguageSelector />
      <HeaderThemeToggle />
    </div>
  );
}
