import FooterMode from "./footer-mode.component";
import FooterStorageStatus from "./footer-storage-status.component";
import { useFooterTranslations } from "./footer.functions";

import { displayName, version } from "@/package.json";
import styles from "./Footer.module.scss";

const versionLabel = `${displayName.toUpperCase()} / V${version}`;

export default function Footer() {
  const translations = useFooterTranslations();

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__group}>
        <FooterMode />
        <span className={styles.footer__detail}>{translations.tagline}</span>
      </div>
      <div className={styles.footer__group}>
        <FooterStorageStatus />
        <span className={styles.footer__detail}>{versionLabel}</span>
      </div>
    </footer>
  );
}
