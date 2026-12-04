import HeaderLanguageSelector from "./components/HeaderLanguageSelector/header-language-selector.component";
import HeaderLocalIndicator from "./components/HeaderLocalIndicator/header-local-indicator.component";
import HeaderThemeToggle from "./components/HeaderThemeToggle/header-theme-toggle.component";
import HeaderWorkspaceTrigger from "./components/HeaderWorkspaceTrigger/header-workspace-trigger.component";
import { useHeaderSettingsTranslations } from "./header-settings.functions";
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
  const translations = useHeaderSettingsTranslations();
  const Container = stacked ? "section" : "div";
  const layoutClass = stacked ? styles.settings__stacked : styles.settings;
  const preferencesLabel = stacked ? translations.preferences : undefined;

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
        {stacked && <span>{translations.workspace}</span>}
        <HeaderWorkspaceTrigger onBeforeOpen={onBeforeOpenWorkspace} />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translations.language}</span>}
        <HeaderLanguageSelector />
      </div>
      <div className={styles.settings__row}>
        {stacked && <span>{translations.darkMode}</span>}
        <HeaderThemeToggle />
      </div>
    </Container>
  );
}
