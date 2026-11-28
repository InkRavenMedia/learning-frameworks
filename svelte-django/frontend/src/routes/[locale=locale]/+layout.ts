import type { LayoutLoad } from './$types';
import { messages } from '#lib/i18n/messages.js';

export const load = (({ params: { locale } }) => ({
	locale,
	translations: messages[locale]
})) satisfies LayoutLoad;
