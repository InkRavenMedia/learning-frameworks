<script lang="ts">
  import { displayName, version } from "@/package.json";
  import { useFooterTranslations } from "./footer.functions.js";
  import styles from "./Footer.module.scss";
  import FooterStorageStatus from "./FooterStorageStatus.svelte";

  const labels = $derived(useFooterTranslations());
  const versionLabel = `${displayName.toUpperCase()} / V${version}`;
</script>

<footer class={styles.footer}>
  <div class={styles.footer__group}>
    <span>{labels.demo}</span>
    <span class={styles.footer__detail}>{labels.tagline}</span>
  </div>
  <div class={styles.footer__group}>
    <FooterStorageStatus />
    <span class={styles.footer__detail}>{versionLabel}</span>
  </div>
</footer>
