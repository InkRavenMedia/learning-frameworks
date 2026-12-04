import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import styles from "./HeaderLocalIndicator.module.scss";

export default function HeaderLocalIndicator() {
  const { localOnlyLabel } = useHeaderTranslations();

  return (
    <div className={styles.local_indicator}>
      <span className={styles.local_indicator__dot} aria-hidden="true" />
      <span>{localOnlyLabel}</span>
    </div>
  );
}
