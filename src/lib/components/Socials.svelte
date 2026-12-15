<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';

	import { GITHUB_URL, LINKEDIN_URL, FIVERR_URL, CONTACT_EMAIL, MODRINTH_URL } from '$lib/utils/constants.ts';

	let { showLabel = true, align = 'left', compact = false }: {
		showLabel?: boolean;
		align?: 'left' | 'center' | 'right';
		compact?: boolean;
	} = $props();
	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
</script>

<div class="socials-container align-{align}" class:compact>
	{#if showLabel}
		<span class="socials-label">{copy.socials}</span>
	{/if}

	<!-- eslint-disable svelte/no-navigation-without-resolve -- Profile destinations are external URLs. -->
<div class="socials-grid">
		<!-- GitHub -->
		<a
			href={GITHUB_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="social-button"
			aria-label={copy.github}
		>
			<img src="/icons/github.webp" alt=""  />
		</a>

		<a
			href={MODRINTH_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="social-button"
			aria-label={copy.modrinth}
		>
			<img src="/icons/modrinth.webp" alt=""  />
		</a>

		<!-- LinkedIn -->
		<a
			href={LINKEDIN_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="social-button"
			aria-label={copy.linkedin}
		>
			<img src="/icons/linkedin.webp" alt="" />
		</a>

		<!-- FIVERR -->
		<a
			href={FIVERR_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="social-button"
			aria-label={copy.fiverr}
		>
			<img src="/icons/fiverr.webp" alt="" />
		</a>

		<!-- Email -->
		<a
			href="mailto:{CONTACT_EMAIL}"
			target="_blank"
			rel="noopener noreferrer"
			class="social-button"
			aria-label={copy.email}
		>
			<img src="/icons/mail.webp" alt="" />
		</a>
	</div>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
</div>

<style>
    .socials-container {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        width: fit-content;
    }

    .align-left { align-items: flex-start; }
    .align-center { align-items: center; }
    .align-right { align-items: flex-end; }

    .socials-label {
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        font-size: 0.75rem;
        font-weight: 800;
        letter-spacing: 0.8px;
        color: #55575d;
        text-transform: uppercase;
    }

    .socials-grid {
        display: flex;
        align-items: center;
        gap: 0.6rem;
    }

    .social-button {
        width: 44px;
        height: 44px;
        border-radius: 14px;
        background-color: #ffffff;
        color: #1a1a1a;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        border: 1px solid rgba(0, 0, 0, 0.08);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
        transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1),
        box-shadow 0.2s ease,
        background-color 0.2s ease,
        color 0.2s ease;
    }

    .social-button img {
        width: 20px;
        height: 20px;
    }

    .social-button:hover {
        transform: translateY(-3px) scale(1.05);
        background-color: #1a1a1a;
        color: #ffffff;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
    }

    .social-button:active {
        transform: translateY(-1px) scale(0.98);
    }
    @media (max-width: 480px) {
        .compact .socials-grid { gap: 0.25rem; }
        .compact .social-button { width: clamp(1.75rem, 11vw, 2.5rem); height: 2.25rem; }
    }
</style>