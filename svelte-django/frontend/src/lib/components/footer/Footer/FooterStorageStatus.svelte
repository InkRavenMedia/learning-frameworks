<script lang="ts">
  import { useFooterStorageTranslations } from "./footer.functions.js";
  import styles from "./Footer.module.scss";

  const labels = $derived(useFooterStorageTranslations());
</script>

<span class={styles.footer__storage} role="status" title={labels.storageHint}>
  <span class={styles.footer__dot} aria-hidden="true"></span>
  {labels.session}
</span>
