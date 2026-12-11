<script lang="ts">
  import {
    WORKSPACE_STORAGE_STATUS,
    workspaceStorageStatus,
  } from "#lib/stores/workspace.js";

  import { useFooterStorageTranslations } from "./footer.functions.js";
  import styles from "./Footer.module.scss";

  const labels = $derived(useFooterStorageTranslations());
  const label = $derived(
    $workspaceStorageStatus === WORKSPACE_STORAGE_STATUS.Saved
      ? labels.saved
      : labels.session,
  );
  const hint = $derived(
    $workspaceStorageStatus === WORKSPACE_STORAGE_STATUS.Unavailable
      ? labels.storageUnavailable
      : labels.storageHint,
  );
</script>

<span class={styles.footer__storage} role="status" title={hint}>
  <span class={styles.footer__dot} aria-hidden="true"></span>
  {label}
</span>
