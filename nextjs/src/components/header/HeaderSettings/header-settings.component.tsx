import { useTranslations } from "next-intl";

import HeaderLanguageSelector from "./components/HeaderLanguageSelector/header-language-selector.component";
import HeaderLocalIndicator from "./components/HeaderLocalIndicator/header-local-indicator.component";
import HeaderThemeToggle from "./components/HeaderThemeToggle/header-theme-toggle.component";
import HeaderWorkspaceTrigger from "./components/HeaderWorkspaceTrigger/header-workspace-trigger.component";
import styles from "./HeaderSettings.module.scss";

export default function HeaderSettings({ stacked = false }: { stacked?: boolean }) {
  const translate = useTranslations("header");
  const Container = stacked ? "section" : "div";
  const preferencesLabel = stacked ? translate("preferences") : undefined;

  return (
    <Container
      className={stacked ? styles.settings__stacked : styles.settings}
      aria-label={preferencesLabel}
    >
      {stacked && <h2 className={styles.settings__heading}>{preferencesLabel}</h2>}
      <div className={styles.settings__status}>
        <HeaderLocalIndicator />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translate("workspace")}</span>}
        <HeaderWorkspaceTrigger />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translate("language")}</span>}
        <HeaderLanguageSelector />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translate("darkMode")}</span>}
        <HeaderThemeToggle />
      </div>
    </Container>
  );
}
