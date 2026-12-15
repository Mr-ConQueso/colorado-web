import type { Handle } from '@sveltejs/kit';
import { languageFromPath } from '$lib/i18n/languages';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', languageFromPath(event.url.pathname)),
		preload: ({ type }) => type === 'font' || type === 'js' || type === 'css'
	});
