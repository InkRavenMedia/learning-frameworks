import Image from "next/image";

import { displayName } from "@/package.json";
import headerLogo from "@/assets/images/header-logo.svg";
import { Link } from "@/i18n/navigation";

import styles from "./HeaderLogo.module.scss";

const [brandPrefix, ...brandWords] = displayName.split(" ");
const brandSuffix = brandWords.join(" ");

export default function HeaderLogo({
  label,
  onNavigate,
}: {
  label: string;
  onNavigate?: () => void;
}) {
  return (
    <Link href="/chat" className={styles.logo} aria-label={label} onNavigate={onNavigate}>
      <span className={styles.symbol} aria-hidden="true">
        <Image src={headerLogo} alt="" loading="eager" unoptimized />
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
