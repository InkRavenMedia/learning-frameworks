<script lang="ts">
	import { resolve } from '$app/paths';
	import Footer from '#lib/components/footer/Footer/Footer.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	$effect(() => {
		document.documentElement.lang = data.locale;
	});
</script>

<div class="app">
	<header>
		<nav aria-label={data.translations.Workspace.navigation}>
			<ul class="workspace-links">
				<li><a href={resolve('/[locale=locale]/chat', { locale: data.locale })}>{data.translations.Workspace.chat}</a></li>
				<li><a href={resolve('/[locale=locale]/knowledge', { locale: data.locale })}>{data.translations.Knowledge.title}</a></li>
				<li><a href={resolve('/[locale=locale]/mcp', { locale: data.locale })}>{data.translations.Workspace.mcp}</a></li>
				<li><a href={resolve('/[locale=locale]/activity', { locale: data.locale })}>{data.translations.Workspace.activity}</a></li>
			</ul>
		</nav>
	</header>
	<main>{@render children()}</main>
	<Footer labels={data.translations.footer} />
</div>
