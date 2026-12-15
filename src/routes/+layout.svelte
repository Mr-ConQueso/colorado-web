<script lang="ts">
	import { COMPANY_NAME } from '$lib/utils/constants.ts';

	import '../app.css';
	import Header from '$lib/components/navigation/Header.svelte';
	import Footer from '$lib/components/navigation/Footer.svelte';
	import Matomo from '$lib/analytics/Matomo.svelte';
	import { analyticsUrl, analyticsSiteId } from '$lib/analytics/preference';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { isLanguage, languageFromPath } from '$lib/i18n/languages';
	import type { Snippet } from 'svelte';

	const { children }: { children: Snippet } = $props();
	const language = $derived(languageFromPath(page.url.pathname));

	$effect(() => {
		document.documentElement.lang = language;
	});
</script>

<svelte:head>
	<meta name="theme-color" content="#191A1D" />
	<meta name="application-name" content={COMPANY_NAME} />
	<link rel="icon" href="/favicon.ico" sizes="any" />
	<link
		rel="icon"
		type="image/svg+xml"
		href="/favicon.svg"
	/>
	<link
		rel="icon"
		type="image/png"
		sizes="32x32"
		href="/favicon-32x32.png"
	/>
	<link
		rel="apple-touch-icon"
		sizes="180x180"
		href="/apple-touch-icon.png"
	/>
	<link rel="manifest" href={`/${language}/site.webmanifest`} />
</svelte:head>

{#if browser && isLanguage(page.params.lang) && analyticsUrl && analyticsSiteId}
	<Matomo matomoUrl={analyticsUrl} siteId={analyticsSiteId} />
{/if}

<a class="skip-link" href="#main-content">{language === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
<Header />

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

<Footer />

<style>
	.skip-link {
		position: fixed;
		inset: 0.5rem auto auto 0.5rem;
		z-index: 101;
		padding: 0.75rem 1rem;
		background: white;
		color: var(--text-primary);
		transform: translateY(-150%);
	}
	.skip-link:focus { transform: none; }
</style>
