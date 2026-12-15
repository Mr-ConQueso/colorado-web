<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { languages, languageNames, preferredLanguage, saveLanguage } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';

	onMount(() => {
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- localizedPath wraps SvelteKit resolve.
		void goto(localizedPath(preferredLanguage()) + location.search + location.hash, {
			replaceState: true
		});
	});
</script>

<Seo languageSelector />

<div class="container language-selection">
	<h1>Nacho Colorado</h1>
	<p>Choose a language / <span lang="es">Elige un idioma</span></p>
	<!-- eslint-disable svelte/no-navigation-without-resolve -- localizedPath wraps SvelteKit resolve. -->
	<div class="languages">
		{#each languages as language (language)}
			<a href={localizedPath(language)} lang={language} onclick={() => saveLanguage(language)}>
				{languageNames[language]}
			</a>
		{/each}
	</div>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</div>

<style>
	.language-selection {
		padding-block: 4rem;
		text-align: center;
	}
	.languages {
		display: flex;
		justify-content: center;
		gap: 1.5rem;
	}
	.languages a {
		color: inherit;
		font-weight: 700;
	}
</style>
