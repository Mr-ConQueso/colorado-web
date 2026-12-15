<!-- src/routes/cookies/+page.svelte -->
<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import { translations } from './copy';
	import Button from '$lib/components/generic/Button.svelte';
	import AnalyticsPreference from '$lib/analytics/AnalyticsPreference.svelte';
	import Seo from '$lib/components/Seo.svelte';


	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(translations[language]);
</script>

<Seo
	title={copy.title}
	description={copy.description}
/>

<div class="document-page">
	<div class="container">
		<header class="doc-header">
			<h1>{copy.heading}</h1>
			<p class="last-updated">{copy.intro}</p>
		</header>

		<div class="doc-content settings-panel">
			<!-- Essential Cookies -->
			<div class="cookie-group">
				<div class="cookie-info">
					<h2>{copy.essential}</h2>
					<p>{copy.storage}</p>
				</div>
				<div class="toggle-wrapper">
					<span class="status-badge required">{copy.required}</span>
				</div>
			</div>

			<!-- Analytics Cookies -->
			<div class="cookie-group">
				<div class="cookie-info">
					<h2>{copy.analytics}</h2>
					<p>{copy.analyticsDetails}</p>
				</div>
				<div class="toggle-wrapper">
					<span class="status-badge none">{copy.unused}</span>
				</div>
			</div>

			<!-- Marketing Cookies -->
			<div class="cookie-group">
				<div class="cookie-info">
					<h2>{copy.marketing}</h2>
					<p>{copy.marketingDetails}</p>
				</div>
				<div class="toggle-wrapper">
					<span class="status-badge none">{copy.unused}</span>
				</div>
			</div>

			<AnalyticsPreference />

			<div class="actions">
				<Button href={localizedPath(language)} variant="primary" text={copy.home} iconType="none" />
			</div>
		</div>
	</div>
</div>

<style>
    .document-page {
        min-height: calc(100dvh - var(--header-height));
        background-color: var(--bg-primary);
        background-image: radial-gradient(var(--bg-dot) 1.5px, transparent 1.5px);
        background-size: 24px 24px;
        padding: 4rem 0;
    }

    .doc-header {
        text-align: center;
        margin-bottom: 3rem;
    }

    .doc-header h1 {
        font-family: var(--font-sans);
        font-size: clamp(2.5rem, 5vw, 3.5rem);
        font-weight: 900;
        color: var(--text-primary);
        margin: 0 0 0.5rem 0;
        letter-spacing: -1px;
    }

    .last-updated {
        color: var(--text-secondary);
        font-weight: 600;
        font-size: 1.1rem;
        margin: 0;
    }

    .settings-panel {
        max-width: 700px;
        margin: 0 auto;
        background: #ffffff;
        padding: 3rem;
        border-radius: 24px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .cookie-group {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 2rem;
        margin-bottom: 2rem;
        border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        gap: 2rem;
    }

    .cookie-group:last-of-type {
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }

    .cookie-info h2 {
        font-family: var(--font-sans);
        margin: 0 0 0.5rem 0;
        font-size: 1.25rem;
        font-weight: 800;
    }

    .cookie-info p {
        margin: 0;
        font-size: 0.95rem;
        line-height: 1.5;
        color: #4a4d55;
    }

    .toggle-wrapper {
        flex-shrink: 0;
    }

    .status-badge {
        padding: 8px 14px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 800;
        text-transform: uppercase;
        white-space: nowrap;
    }

    .status-badge.required {
        background: #e8f7f0;
        color: #096f53;
        border: 1px solid #a2f3dc;
    }

    .status-badge.none {
        background: #f5f3ee;
        color: var(--text-secondary);
        border: 1px solid rgba(0,0,0,0.1);
    }

    .actions {
        display: flex;
        justify-content: flex-end;
        margin-top: 3rem;
        padding-top: 2rem;
        border-top: 1px solid rgba(0, 0, 0, 0.08);
    }

    @media (max-width: 600px) {
        .settings-panel { padding: 2rem; }
        .cookie-group {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }
        .toggle-wrapper { align-self: flex-start; }
    }
</style>