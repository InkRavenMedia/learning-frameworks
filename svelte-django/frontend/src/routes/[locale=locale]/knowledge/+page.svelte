<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>{data.translations.Knowledge.title}</h1>
<nav aria-label={data.translations.Knowledge.language}>
	<ul class="workspace-links">
		<li>
			<a
				href={resolve('/[locale=locale]/knowledge', { locale: 'en' })}
				lang="en"
				aria-current={data.locale === 'en' ? 'page' : undefined}
			>English</a>
		</li>
		<li>
			<a
				href={resolve('/[locale=locale]/knowledge', { locale: 'de' })}
				lang="de"
				aria-current={data.locale === 'de' ? 'page' : undefined}
			>Deutsch</a>
		</li>
	</ul>
</nav>
