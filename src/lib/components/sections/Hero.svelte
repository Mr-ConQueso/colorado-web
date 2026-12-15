<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';


	import CtaButtons from '$lib/components/CtaButtons.svelte';
	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
</script>

<section class="hero">
	<h1 class="title">
		<span class="sr-only desktop-title">Nacho Colorado</span>
		<span class="desktop-title"> <span class="sr-only"> — </span>{copy.developer}<br />{copy.systems}</span>
		<span class="mobile-title">Nacho Colorado.</span>
	</h1>
	<p class="subtitle">
		<span class="desktop-title">{copy.heroIntro}<br />{copy.heroFocus}<br />{copy.heroModding}</span>
		<span class="mobile-subtitle">{copy.mobileIntro}</span>
	</p>
	<CtaButtons/>
</section>

<style>
    .hero {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-top: 3rem;
        gap: 1.2rem;
        z-index: 2;
    }

    .hero .title {
        font-size: clamp(2.8rem, 5vw, 4.5rem);
        font-weight: 900;
        line-height: 1.05;
        letter-spacing: -1.5px;
        color: #181818;
        margin: 0;
    }

    .hero .subtitle {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-secondary);
        line-height: 1.45;
        margin: 0;
    }

    .hero .mobile-title,
    .hero .mobile-subtitle {
        display: none;
    }

    @media (max-width: 900px) {
        .hero {
            padding-top: 0;
            gap: 0;
        }

        .hero .mobile-title {
            display: block;
            font-size: clamp(2rem, 10vw, 2.6rem);
            padding-bottom: 0.5rem;
            font-weight: 900;
            line-height: 1.05;
            letter-spacing: -1.5px;
            color: #181818;
            margin: 0;
        }

        .hero .mobile-subtitle {
            display: block;
            font-size: 1.25rem;
            padding-bottom: 0.8rem;
            font-weight: 700;
            color: var(--text-secondary);
            line-height: 1.45;
            margin: 0;
        }

        .hero .desktop-title {
            display: none;
        }
		}
    @media (max-height: 700px) {
				.hero {
						padding-top: 0;
				}
		}

    @media (min-height: 701px) {
        .hero {
            padding-top: 2vh;
        }
		}
</style>