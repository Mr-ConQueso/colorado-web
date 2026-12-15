import { languages, defaultLanguage } from '$lib/i18n/languages';
import { WEBSITE_URL } from '$lib/utils/constants';

export const prerender = true;

const publicPaths = [
	'',
	'/projects',
	'/projects/masked-approval',
	'/projects/symbiosis',
	'/projects/mouse-game',
	'/projects/crop-guardian',
	'/projects/modding',
	'/projects/hextrek',
	'/privacy',
	'/cookies',
	'/credits'
];

export function GET() {
	const urls = publicPaths.flatMap((path) => {
		const url = (language: string) => new URL('/' + language + path, WEBSITE_URL).href;
		const fallback = path ? url(defaultLanguage) : new URL('/', WEBSITE_URL).href;
		const alternates = languages
			.map(
				(language) =>
					`<xhtml:link rel="alternate" hreflang="${language}" href="${url(language)}" />`
			)
			.join('');
		return languages.map(
			(language) =>
				`<url><loc>${url(language)}</loc>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${fallback}" /></url>`
		);
	});

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
