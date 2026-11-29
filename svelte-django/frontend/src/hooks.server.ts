import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { getTextDirection } from '#lib/paraglide/runtime.js';
import { paraglideMiddleware } from '#lib/paraglide/server.js';

export const handle: Handle = ({ event, resolve }) => {
	const path = event.url.pathname.replace(/\/$/, '');

	if (path === '') {
		redirect(307, `/en/chat${event.url.search}`);
	}
	if (/^\/(chat|knowledge|mcp|activity)$/.test(path)) {
		redirect(307, `/en${path}${event.url.search}`);
	}

	return paraglideMiddleware(event.request, ({ request, locale }) =>
		resolve({ ...event, request }, {
			transformPageChunk: ({ html }) =>
				html.replace('%lang%', locale).replace('%dir%', getTextDirection(locale))
		})
	);
};
