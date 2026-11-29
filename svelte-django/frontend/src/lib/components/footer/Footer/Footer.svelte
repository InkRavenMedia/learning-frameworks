<script lang="ts">
	import { displayName, version } from '@/package.json';
	import { useFooterTranslations } from './footer.functions.js';
	import styles from './Footer.module.scss';

	const labels = $derived(useFooterTranslations());
	const versionLabel = `${displayName.toUpperCase()} / V${version}`;

	// Flip this to preview either label until workspace storage is available.
	const isWorkspaceSaved = false;
</script>

<footer class={styles.footer}>
	<div class={styles.footer__group}>
		<span>{labels.demo}</span>
		<span class={styles.footer__detail}>{labels.tagline}</span>
	</div>
	<div class={styles.footer__group}>
		<span class={styles.footer__storage} role="status" title={labels.storageHint}>
			<span class={styles.footer__dot} aria-hidden="true"></span>
			{isWorkspaceSaved ? labels.saved : labels.session}
		</span>
		<span class={styles.footer__detail}>{versionLabel}</span>
	</div>
</footer>
