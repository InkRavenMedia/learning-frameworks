import { page } from '$app/state';
import { messages, type FooterMessages } from '#lib/i18n/messages.js';

export function useFooterTranslations(): FooterMessages {
	const currentLocale = page.params.locale ?? 'en';
	return messages[currentLocale].footer;
}
