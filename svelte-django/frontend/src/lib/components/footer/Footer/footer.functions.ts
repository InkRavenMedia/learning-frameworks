import * as m from '#lib/paraglide/messages.js';

export function useFooterTranslations() {
	return {
		demo: m.footer_demo(),
		tagline: m.footer_tagline()
	};
}

export function useFooterStorageTranslations() {
	return {
		session: m.footer_session(),
		storageHint: m.footer_storage_hint()
	};
}
