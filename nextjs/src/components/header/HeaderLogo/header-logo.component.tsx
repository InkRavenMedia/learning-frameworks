import { displayName } from "@/package.json";
import { Link } from "@/i18n/navigation";

import styles from "./HeaderLogo.module.scss";

const [brandPrefix, ...brandWords] = displayName.split(" ");
const brandSuffix = brandWords.join(" ");

export default function HeaderLogo({ label }: { label: string }) {
  return (
    <Link href="/chat" className={styles.logo} aria-label={label}>
      <span className={styles.symbol} aria-hidden="true">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" />
        </svg>
      </span>
      <span className={styles.wordmark}>
        {brandPrefix}
        {brandSuffix && (
          <>
            <span className={styles.slash}>/</span>
            {brandSuffix}
          </>
        )}
      </span>
    </Link>
  );
}
