import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';

export const handle: Handle = ({ event, resolve }) => {
	const path = event.url.pathname.replace(/\/$/, '');

	if (path === '') {
		redirect(307, `/en/chat${event.url.search}`);
	}
	if (/^\/(chat|knowledge|mcp|activity)$/.test(path)) {
		redirect(307, `/en${path}${event.url.search}`);
	}

	const locale = event.params.locale === 'de' ? 'de' : 'en';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('lang="%lang%"', `lang="${locale}"`)
	});
};
