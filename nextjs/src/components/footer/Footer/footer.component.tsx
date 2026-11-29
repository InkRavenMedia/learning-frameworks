import { useFooterTranslations } from "./footer.functions";

import { displayName, version } from "@/package.json";
import styles from "./Footer.module.scss";

const versionLabel = `${displayName.toUpperCase()} / V${version}`;

// Flip this to preview either label until workspace storage is available.
const isWorkspaceSaved = false;

export default function Footer() {
  const translations = useFooterTranslations();

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__group}>
        <span>{translations.demo}</span>
        <span className={styles.footer__detail}>{translations.tagline}</span>
      </div>
      <div className={styles.footer__group}>
        <span
          className={styles.footer__storage}
          role="status"
          title={translations.storageHint}
        >
          <span className={styles.footer__dot} aria-hidden="true" />
          {isWorkspaceSaved ? translations.saved : translations.session}
        </span>
        <span className={styles.footer__detail}>{versionLabel}</span>
      </div>
    </footer>
  );
}
