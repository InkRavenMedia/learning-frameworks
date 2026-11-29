<script lang="ts">
	import Footer from '#lib/components/footer/Footer/Footer.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="app">
	<header>
		<nav aria-label={m.workspace_navigation()}>
			<ul class="workspace-links">
				<li><a href={localizeHref('/chat')}>{m.workspace_chat()}</a></li>
				<li><a href={localizeHref('/knowledge')}>{m.knowledge_title()}</a></li>
				<li><a href={localizeHref('/mcp')}>{m.workspace_mcp()}</a></li>
				<li><a href={localizeHref('/activity')}>{m.workspace_activity()}</a></li>
			</ul>
		</nav>
	</header>
	<main>{@render children()}</main>
	<Footer />
</div>
