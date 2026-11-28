import { resolve } from '$app/paths';
import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params: { locale } }) => {
	redirect(307, resolve('/[locale=locale]/chat', { locale }));
};
