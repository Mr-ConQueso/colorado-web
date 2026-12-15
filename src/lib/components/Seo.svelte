<script lang="ts">
	import { page } from '$app/state';
	import {
		GITHUB_URL,
		LINKEDIN_URL,
		ITCHIO_URL,
		FIVERR_URL,
		MODRINTH_URL,
		WEBSITE_URL,
		COMPANY_NAME
	} from '$lib/utils/constants';
	import {
		languages,
		defaultLanguage,
		languageFromPath,
		pathWithoutLanguage
	} from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';

	let {
		title,
		description,
		image = '/images/social/social-card.jpg',
		imageAlt,
		noIndex = false,
		languageSelector = false
	}: {
		title?: string;
		description?: string;
		image?: string;
		imageAlt?: string;
		noIndex?: boolean;
		languageSelector?: boolean;
	} = $props();

	const language = $derived(languageFromPath(page.url.pathname));
	const spanish = $derived(language === 'es');
	const path = $derived(pathWithoutLanguage(page.url.pathname));
	const home = $derived(!path);
	const canonicalUrl = $derived(new URL(page.url.pathname, WEBSITE_URL).href);
	const imageUrl = $derived(new URL(image, WEBSITE_URL).href);
	const homeTitle = $derived(
		spanish
			? 'Nacho Colorado | Desarrollador de videojuegos con Unity y C#'
			: 'Nacho Colorado | Unity & C# Game Developer'
	);
	const homeDescription = $derived(
		spanish
			? 'Nacho Colorado desarrolla sistemas de juego, IA y simulaciones con Unity, C# y DOTS, además de mods para Minecraft Java.'
			: 'Nacho Colorado builds gameplay systems, AI and simulations in Unity, C# and DOTS, and develops mods for Minecraft Java.'
	);
	const pageTitle = $derived(title ?? homeTitle);
	const pageDescription = $derived(description ?? homeDescription);
	const shareAlt = $derived(
		imageAlt ??
			(spanish ? 'Tarjeta del portfolio de Nacho Colorado' : 'Nacho Colorado portfolio card')
	);
	const ogLocales = { en: 'en_GB', es: 'es_ES' };

	const personJsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: COMPANY_NAME,
			url: new URL('/', WEBSITE_URL).href,
			jobTitle: spanish ? 'Desarrollador de videojuegos' : 'Game Developer',
			description: homeDescription,
			sameAs: [GITHUB_URL, LINKEDIN_URL, ITCHIO_URL, FIVERR_URL, MODRINTH_URL],
			knowsAbout: ['Unity', 'C#', 'ECS/DOTS', 'Minecraft Java']
		})
			.replace(/</g, '\\u003c')
			.replace(/&/g, '\\u0026')
	);
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<meta name="author" content={COMPANY_NAME} />
	<meta
		name="robots"
		content={noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}
	/>
	{#if !noIndex}
		<link rel="canonical" href={canonicalUrl} />
		{#each languages as alternate (alternate)}
			<link
				rel="alternate"
				hreflang={alternate}
				href={new URL(localizedPath(alternate, path ? '/' + path : ''), WEBSITE_URL).href}
			/>
			{#if alternate !== language}
				<meta property="og:locale:alternate" content={ogLocales[alternate]} />
			{/if}
		{/each}
		<link
			rel="alternate"
			hreflang="x-default"
			href={new URL(home ? '/' : localizedPath(defaultLanguage, '/' + path), WEBSITE_URL).href}
		/>
	{/if}

	<meta property="og:locale" content={ogLocales[language]} />
	<meta property="og:site_name" content={COMPANY_NAME} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:secure_url" content={imageUrl} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={shareAlt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={imageUrl} />
	<meta name="twitter:image:alt" content={shareAlt} />

	{#if home && !noIndex && !languageSelector}
		<svelte:element this={'script'} type="application/ld+json">{personJsonLd}</svelte:element>
	{/if}
</svelte:head>
