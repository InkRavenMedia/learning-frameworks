<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/styles/global.scss';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>AI Lab</title>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
