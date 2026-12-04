import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import HeaderLanguageSelector from "./components/HeaderLanguageSelector/header-language-selector.component";
import HeaderLocalIndicator from "./components/HeaderLocalIndicator/header-local-indicator.component";
import HeaderThemeToggle from "./components/HeaderThemeToggle/header-theme-toggle.component";
import HeaderWorkspaceTrigger from "./components/HeaderWorkspaceTrigger/header-workspace-trigger.component";
import styles from "./HeaderSettings.module.scss";

export default function HeaderSettings({
  className,
  stacked = false,
  onBeforeOpenWorkspace,
}: {
  className?: string;
  stacked?: boolean;
  onBeforeOpenWorkspace?: () => void;
}) {
  const translations = useHeaderTranslations();
  const Container = stacked ? "section" : "div";
  const layoutClass = stacked ? styles.settings__stacked : styles.settings;
  const preferencesLabel = stacked ? translations.preferencesLabel : undefined;

  return (
    <Container
      className={[layoutClass, className].filter(Boolean).join(" ")}
      aria-label={preferencesLabel}
    >
      {stacked && <h2 className={styles.settings__heading}>{preferencesLabel}</h2>}
      <div className={styles.settings__status}>
        <HeaderLocalIndicator />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translations.workspaceLabel}</span>}
        <HeaderWorkspaceTrigger onBeforeOpen={onBeforeOpenWorkspace} />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translations.languageLabel}</span>}
        <HeaderLanguageSelector />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translations.darkModeLabel}</span>}
        <HeaderThemeToggle />
      </div>
    </Container>
  );
}
