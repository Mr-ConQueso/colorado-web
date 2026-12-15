<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { localizedPath } from '$lib/i18n/paths';

	import { COMPANY_NAME } from '$lib/utils/constants.ts';
	import Socials from '$lib/components/Socials.svelte';
	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- localizedPath wraps SvelteKit resolve. -->
<header>
	<div class="container nav-wrapper">
		<a href={localizedPath(language)} class="brand">
			<img src="/logotype.png" alt={COMPANY_NAME} class="logotype" />
			<img src="/android-chrome-512x512.png" alt={COMPANY_NAME} class="favicon" />
		</a>

		<nav class="desktop-nav" aria-label={language === 'es' ? 'Principal' : 'Main'}>
			<a href={localizedPath(language, '/projects')}>{copy.projects}</a>
			<a href={localizedPath(language, '#experience')}>
				{copy.experience}
			</a>

			<a href={localizedPath(language, '#contact')}>
				{copy.contact}
			</a>
		</nav>

		<div class="header-actions">
			<LanguageSwitcher />
			<Socials align="right" showLabel={false} compact />
		</div>
	</div>
</header>
<!-- eslint-enable svelte/no-navigation-without-resolve -->

<style>
    header {
        height: var(--header-height);
        box-sizing: border-box;
        display: flex;
        align-items: center;
        position: sticky;
        top: 0;
        background-color: rgba(245, 241, 233, 0.9);
        backdrop-filter: blur(8px);
        z-index: 100;
    }

    .nav-wrapper {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .header-actions {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .brand {
        display: flex;
        align-items: center;
        text-decoration: none;
    }

    .logotype {
        display: block;
        height: 36px;
        width: auto;
    }

    .favicon {
        display: none;
        height: 40px;
        width: 40px;
        border-radius: 8px;
        object-fit: contain;
    }

    nav {
        display: flex;
        gap: 2rem;
        font-weight: 600;
    }

    nav a {
        text-decoration: none;
        color: inherit;
        transition: color 0.2s ease;
    }

    nav a:hover {
        color: var(--accent-red);
    }

    @media (max-width: 900px) {
        .nav-wrapper { padding-inline: 1rem; }
        .header-actions { gap: 0.4rem; }
        .desktop-nav { gap: 1rem; }

        .logotype {
            display: none;
        }

        .favicon {
            display: block;
        }
    }
    @media (max-width: 640px) {
        header { height: auto; min-height: var(--header-height); }
        .nav-wrapper { flex-wrap: wrap; row-gap: 0.25rem; padding-block: 0.35rem; }
        .desktop-nav { order: 1; width: 100%; justify-content: center; flex-wrap: wrap; }
        .desktop-nav a { padding-block: 0.2rem; }
    }

    @media (max-width: 480px) {
        .nav-wrapper { padding-inline: 0.75rem; }
        .favicon { width: 36px; height: 36px; }
    }
</style>