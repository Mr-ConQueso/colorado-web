<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';
	import { evidence } from '$lib/projects';
	import { translations } from './copy';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/generic/Button.svelte';


	const language = $derived(languageFromPath(page.url.pathname));
	const spanish = $derived(language === 'es');
	const copy = $derived(translations[language]);
	const media = evidence.hextrek;
</script>

<Seo
	title="HexTrek | Nacho Colorado"
	description={copy.description}
	image="/images/social/hextrak-social.jpg"
	imageAlt={copy.imageAlt}
/>

<div class="project-page">
<div class="project-header container">
	<div class="tags">
		<span class="tag">React Native</span>
		<span class="tag">MapLibre</span>
		<span class="tag">SQLCipher</span>
		<span class="tag">{copy.gridTag}</span>
		<span class="tag">{copy.privacyTag}</span>
	</div>
	<h1>HexTrek</h1>
	<p class="lead">{copy.lead}</p>
</div>

<ProjectMedia hero media={media.demo} label={copy.imageAlt} pending={spanish ? 'Capturas o demostración de la aplicación pendientes.' : 'App screenshots or demo pending.'} />

<article class="container project-content">
	<div class="sidebar">
		<div class="meta-block">
			<h2>{copy.role}</h2>
			<p>{copy.roleValue}</p>
		</div>
		<div class="meta-block">
			<h2>{copy.focus}</h2>
			<p>{copy.focusValue}</p>
		</div>
		<div class="meta-block mt-4">
			{#if media.apkUrl}
				<Button href={media.apkUrl} variant="primary" text={spanish ? 'Descargar APK' : 'Download APK'} />
			{:else}
				<p>{spanish ? 'APK o enlace de descarga pendiente.' : 'APK or release link pending.'}</p>
			{/if}
		</div>
	</div>

	<div class="main-content">
		<h2>{copy.concept}</h2>
		<p>
			{copy.intro}
		</p>
		<p>
			{copy.difference} <strong>{copy.localPrivacy}</strong>{copy.privacyDetails}
		</p>

		<h2>{copy.features}</h2>
		<ul class="feature-list">
			<li><strong>{copy.trackingLabel}</strong> {copy.tracking}</li>
			<li><strong>{copy.indexingLabel}</strong> {copy.indexing}</li>
			<li><strong>{copy.storageLabel}</strong> {copy.storage}</li>
			<li><strong>{copy.renderingLabel}</strong> {copy.rendering}</li>
			<li><strong>{copy.progressLabel}</strong> {copy.progress}</li>
		</ul>

		<h2>{copy.architecture}</h2>
		<p>
			{copy.architectureIntro}
		</p>

		<h3>{copy.framework}</h3>
		<p>
			{copy.frameworkDetails}
		</p>

		<h3>{copy.mapEngine}</h3>
		<p>
			MapLibre (<code>@maplibre/maplibre-react-native</code>{copy.mapEngineDetails}
			<strong>{copy.offlineLabel}</strong> {copy.offlineConfig} <code>styleURL</code> {copy.offlineResult}
		</p>

		<h3>{copy.gridEngine}</h3>
		<p>
			{copy.gridIntro} <code>h3-reactnative</code> {copy.gridDetails}
		</p>

		<div class="technical-callout">
			<h4>{copy.databaseTitle}</h4>
			<p>
				{copy.databaseIntro}<code>@op-engineering/op-sqlite</code>):
			</p>
			<ul>
				<li><strong>{copy.jsiLabel}</strong> {copy.jsiDetails}</li>
				<li><strong>{copy.encryptionLabel}</strong> {copy.encryptionDetails}</li>
			</ul>
		</div>

		<h3>{copy.securityTitle}</h3>
		<p>
			{copy.securityIntro} <code>react-native-keychain</code>{copy.securityDetails}
		</p>
	</div>
</article>
</div>

<style>
    .project-page {
        min-height: calc(100dvh - var(--header-height));
        background-color: var(--bg-primary);
        padding-bottom: 4rem;
    }

    .project-header {
        padding-block: clamp(2.5rem, 8vw, 6rem) 2rem;
    }

    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
    }

    .tag {
        font-family: var(--font-sans);
        font-size: 0.85rem;
        color: var(--accent-red);
        background: rgba(216, 75, 69, 0.1);
        padding: 0.25rem 0.6rem;
        border-radius: 4px;
        text-transform: uppercase;
        font-weight: 800;
    }

    .project-header h1 {
        font-family: var(--font-rounded);
        font-size: clamp(2.5rem, 5vw, 4rem);
        font-weight: 900;
        color: var(--text-primary);
        margin: 0 0 0.5rem 0;
        letter-spacing: -1px;
    }

    .lead {
        font-size: 1.5rem;
        color: var(--text-secondary);
        margin: 0;
    }

    .project-content {
        display: grid;
        grid-template-columns: 250px minmax(0, 1fr);
        gap: 4rem;
        align-items: start;
    }

    .meta-block {
        margin-bottom: 2rem;
    }

    .meta-block h2 {
        font-family: var(--font-rounded);
        font-size: 0.9rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-secondary);
        margin: 0 0 0.5rem 0;
    }

    .meta-block p {
        font-family: var(--font-sans);
        font-size: 1.05rem;
        color: var(--text-primary);
        margin: 0;
    }

    .mt-4 {
        margin-top: 2rem;
    }

    .main-content { min-width: 0; overflow-wrap: anywhere; }

    .main-content h2 {
        font-family: var(--font-rounded);
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-primary);
        margin: 3rem 0 1rem 0;
    }

    .main-content h2:first-child {
        margin-top: 0;
    }

    .main-content p {
        font-family: var(--font-sans);
        font-size: 1.125rem;
        line-height: 1.7;
        color: var(--text-secondary);
        margin: 0 0 1.5rem 0;
    }

    .technical-callout {
        margin: 3rem 0;
        background: #ffffff;
        padding: 1.5rem;
        border: 1px solid rgba(0, 0, 0, 0.05);
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
    }

    @media (max-width: 900px) {
        .project-content {
            grid-template-columns: minmax(0, 1fr);
            gap: 2rem;
        }
    }
</style>