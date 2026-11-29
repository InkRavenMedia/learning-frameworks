<script lang="ts">
	import { version as appVersion } from '@/package.json';
	import { useFooterTranslations } from '#lib/features/footer/use-footer-translations.js';
	import './Footer.scss';

	const labels = $derived(useFooterTranslations());

	// Flip this to preview either label until workspace storage is available.
	const isWorkspaceSaved = false;
</script>

<footer class="footer">
	<div class="footer__group">
		<span>{labels.demo}</span>
		<span class="footer__detail">{labels.tagline}</span>
	</div>
	<div class="footer__group">
		<span class="footer__storage" role="status" title={labels.storageHint}>
			<span class="footer__dot" aria-hidden="true"></span>
			{isWorkspaceSaved ? labels.saved : labels.session}
		</span>
		<span class="footer__detail">AI LAB / V{appVersion}</span>
	</div>
</footer>
