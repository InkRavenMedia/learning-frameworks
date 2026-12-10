"use client";

import { WORKSPACE_STORAGE_STATUS, useWorkspaceStorageStatus } from "@/stores/workspace";

import { useFooterStorageTranslations } from "./footer.functions";
import styles from "./Footer.module.scss";

export default function FooterStorageStatus() {
  const storageStatus = useWorkspaceStorageStatus();
  const translations = useFooterStorageTranslations();
  const label =
    storageStatus === WORKSPACE_STORAGE_STATUS.Saved
      ? translations.saved
      : translations.session;
  const hint =
    storageStatus === WORKSPACE_STORAGE_STATUS.Unavailable
      ? translations.storageUnavailable
      : translations.storageHint;

  return (
    <span className={styles.footer__storage} role="status" title={hint}>
      <span className={styles.footer__dot} aria-hidden="true" />
      {label}
    </span>
  );
}
