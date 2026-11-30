import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import styles from "./HeaderMobileMenuTrigger.module.scss";

export default function HeaderMobileMenuTrigger() {
  const { openMenuLabel } = useHeaderTranslations();

  return (
    <button
      type="button"
      className={styles.trigger}
      aria-label={openMenuLabel}
      title={openMenuLabel}
      disabled
    >
      <svg
        className={styles.trigger__icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  );
}
