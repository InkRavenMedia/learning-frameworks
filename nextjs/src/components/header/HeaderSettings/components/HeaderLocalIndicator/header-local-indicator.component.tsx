import { useHeaderSettingsTranslations } from "../../header-settings.functions";
import styles from "./HeaderLocalIndicator.module.scss";

export default function HeaderLocalIndicator() {
  const { localOnly } = useHeaderSettingsTranslations();

  return (
    <div className={styles.local_indicator}>
      <span className={styles.local_indicator__dot} aria-hidden="true" />
      <span>{localOnly}</span>
    </div>
  );
}
