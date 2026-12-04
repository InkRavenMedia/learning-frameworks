"use client";

import Image from "next/image";

import { displayName } from "@/package.json";
import headerLogo from "@/assets/images/header-logo.svg";
import { closeMobileMenu } from "@/components/header/HeaderMobileMenu/header-mobile-menu.functions";
import { Link } from "@/i18n/navigation";
import { CHAT_PATH } from "@/i18n/routing";

import { useHeaderLogoTranslations } from "./header-logo.functions";
import styles from "./HeaderLogo.module.scss";

const [brandPrefix, ...brandWords] = displayName.split(" ");
const brandSuffix = brandWords.join(" ");

export default function HeaderLogo() {
  const { home } = useHeaderLogoTranslations();

  return (
    <Link href={CHAT_PATH} className={styles.logo} aria-label={home} onNavigate={closeMobileMenu}>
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
