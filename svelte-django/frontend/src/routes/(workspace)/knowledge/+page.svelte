<script lang="ts">
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';

	const locale = getLocale();
</script>

<h1>{m.knowledge_title()}</h1>
<nav aria-label={m.knowledge_language()}>
	<ul class="workspace-links">
		<li>
			<a
				data-sveltekit-reload
				href={localizeHref('/knowledge', { locale: 'en' })}
				lang="en"
				aria-current={locale === 'en' ? 'page' : undefined}
			>English</a>
		</li>
		<li>
			<a
				data-sveltekit-reload
				href={localizeHref('/knowledge', { locale: 'de' })}
				lang="de"
				aria-current={locale === 'de' ? 'page' : undefined}
			>Deutsch</a>
		</li>
	</ul>
</nav>
