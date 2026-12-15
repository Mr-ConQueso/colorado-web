import { languages, type Language } from '$lib/i18n/languages';
import baseManifest from '../../../../static/site.webmanifest?raw';
import type { RequestHandler } from './$types';

export const prerender = true;

export function entries() {
	return languages.map((lang) => ({ lang }));
}

const descriptions: Record<Language, string> = {
	en: 'Nacho Colorado’s Unity and C# game development portfolio.',
	es: 'Portfolio de Nacho Colorado, desarrollador de videojuegos con Unity y C#.'
};

export const GET: RequestHandler = ({ params: { lang } }) => {
	const manifest = {
		...JSON.parse(baseManifest),
		id: '/',
		lang,
		description: descriptions[lang],
		start_url: '/' + lang
	};

	return new Response(JSON.stringify(manifest), {
		headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' }
	});
};
