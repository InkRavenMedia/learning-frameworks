import { useTranslations } from "next-intl";

import styles from "./HeaderLocalIndicator.module.scss";

export default function HeaderLocalIndicator() {
  const translate = useTranslations("header");

  return (
    <div className={styles.local_indicator}>
      <span className={styles.local_indicator__dot} aria-hidden="true" />
      <span>{translate("localOnly")}</span>
    </div>
  );
}
