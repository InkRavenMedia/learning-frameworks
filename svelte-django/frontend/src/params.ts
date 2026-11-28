import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	locale: (value) => value === 'en' || value === 'de' ? value : undefined
});
