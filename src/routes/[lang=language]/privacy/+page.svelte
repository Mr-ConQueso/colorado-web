<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import { translations } from './copy';
	import Button from '$lib/components/generic/Button.svelte';
	import { CONTACT_EMAIL } from '$lib/utils/constants.ts';
	import Seo from '$lib/components/Seo.svelte';
	import AnalyticsPreference from '$lib/analytics/AnalyticsPreference.svelte';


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
			<p class="last-updated">{copy.updated}</p>
		</header>

		<article class="doc-content">
			<section>
				<h2>{copy.controllerTitle}</h2>
				<p>
					{copy.intro}
				</p>
				<p>
					<strong>{copy.controller}</strong> Nacho Colorado<br>
					<strong>{copy.contact}</strong> <a href="mailto:{CONTACT_EMAIL}" class="text-link">{CONTACT_EMAIL}</a>
				</p>
			</section>

			<section>
				<h2>{copy.analyticsTitle}</h2>
				<p>
					{copy.analyticsIntro} <strong>Matomo Analytics</strong>{copy.analyticsPurpose}
				</p>
				<p>
					{copy.basisIntro} <strong>{copy.basis}</strong> {copy.basisDetails}
				</p>
			</section>

			<section>
				<h2>{copy.dataTitle}</h2>
				<p>
					{copy.dataIntro}
				</p>
				<ul>
					<li><strong>{copy.pageInfo}</strong> {copy.pageDetails}</li>
					<li><strong>{copy.requestInfo}</strong> {copy.requestDetails}</li>
					<li><strong>{copy.deviceInfo}</strong> {copy.deviceDetails}</li>
					<li><strong>{copy.displayInfo}</strong> {copy.displayDetails}</li>
					<li><strong>{copy.geoInfo}</strong> {copy.geoDetails} <strong>{copy.anonymization}</strong></li>
				</ul>
				<p>{copy.otherData}</p>
			</section>

			<section>
				<h2>{copy.dntTitle}</h2>
				<p>
					{copy.cookiesIntro} <strong>{copy.cookiesEmphasis}</strong>{copy.cookiesDetails}
				</p>
				<p>
					<strong>{copy.dnt}</strong> {copy.dntDetails}
				</p>
			</section>

			<section>
				<h2>{copy.hostingTitle}</h2>
				<p>
					<strong>{copy.websiteHosting}</strong> {copy.websiteHostingDetails}
				</p>
				<p>
					<strong>{copy.analyticsHosting}</strong> {copy.analyticsHostingDetails}
				</p>
			</section>

			<section>
				<h2>{copy.rightsTitle}</h2>
				<p>
					{copy.retention}
				</p>
				<p>
					{copy.rights}
				</p>
			</section>

			<AnalyticsPreference />
		</article>

		<div class="doc-footer">
			<Button href={localizedPath(language)} variant="secondary" text={copy.home} iconType="none" />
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
        margin-bottom: 4rem;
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
        font-size: 1rem;
        margin: 0;
    }

    .doc-content {
        max-width: 800px;
        margin: 0 auto;
        background: #ffffff;
        padding: 3rem 4rem;
        border-radius: 24px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .doc-content section {
        margin-bottom: 2.5rem;
    }

    .doc-content section:last-child {
        margin-bottom: 0;
    }

    .doc-content h2 {
        font-family: var(--font-sans);
        font-size: 1.5rem;
        font-weight: 800;
        margin: 0 0 1rem 0;
        color: var(--text-primary);
    }

    .doc-content p, .doc-content li {
        font-size: 1.05rem;
        line-height: 1.7;
        color: #4a4d55;
        margin: 0 0 1rem 0;
    }

    .text-link {
        color: var(--accent-red);
        text-decoration: none;
        font-weight: 700;
        transition: opacity 0.2s;
    }

    .text-link:hover {
        opacity: 0.8;
    }

    .doc-footer {
        max-width: 800px;
        margin: 3rem auto 0 auto;
        display: flex;
        justify-content: center;
    }

    @media (max-width: 768px) {
        .doc-content {
            padding: 2rem;
        }
    }
</style>