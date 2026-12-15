<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import {
		languages,
		languageNames,
		languageFromPath,
		pathWithoutLanguage,
		saveLanguage
	} from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';

	const language = $derived(languageFromPath(page.url.pathname));
	const path = $derived(pathWithoutLanguage(page.url.pathname));

	function handleClick(event: MouseEvent, target: (typeof languages)[number]) {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
			return;
		saveLanguage(target);
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- localizedPath wraps SvelteKit resolve. -->
<nav class="languages" aria-label={language === 'es' ? 'Idioma' : 'Language'}>
	{#each languages as option (option)}
		<a
			href={localizedPath(option, path ? '/' + path : '') +
				(browser ? page.url.search + page.url.hash : '')}
			lang={option}
			hreflang={option}
			aria-label={languageNames[option]}
			aria-current={option === language ? 'true' : undefined}
			onclick={(event) => handleClick(event, option)}>{option.toUpperCase()}</a
		>
	{/each}
</nav>

<!-- eslint-enable svelte/no-navigation-without-resolve -->

<style>
	.languages {
		display: inline-flex;
		gap: 0.125rem;
		align-items: center;
		flex-shrink: 0;
	}
	a {
		display: grid;
		place-items: center;
		min-width: 1.75rem;
		min-height: 1.75rem;
		border: 1px solid transparent;
		border-radius: 0.4rem;
		color: inherit;
		font-size: 0.75rem;
		font-weight: 700;
		text-decoration: none;
	}
	a[aria-current] {
		border-color: currentColor;
	}
	a:hover {
		text-decoration: underline;
	}
	a:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 2px;
	}
</style>
