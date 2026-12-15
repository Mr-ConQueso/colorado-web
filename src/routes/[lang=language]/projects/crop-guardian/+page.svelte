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
	const media = evidence.cropGuardian;
</script>

<Seo
	title="Crop Guardian | Nacho Colorado"
	description={copy.description}
	image="/images/social/crop-guardian-social.jpg"
	imageAlt={copy.imageAlt}
/>

<div class="project-page">
	<div class="project-header container">
		<div class="tags">
			<span class="tag">Unity</span>
			<span class="tag">C#</span>
			<span class="tag">{copy.soloTag}</span>
			<span class="tag">{copy.optimization}</span>
			<span class="tag">Nintendo 3DS</span>
		</div>
		<h1>Crop Guardian</h1>
		<p class="lead">{copy.lead}</p>
	</div>

	
	<ProjectMedia hero media={{ kind: 'video', silent: true, src: '/videos/crop-guardian-loop.mp4' }}
		poster="/images/crop-guardian-poster.jpg" label={spanish ? 'Partida de Crop Guardian' : 'Crop Guardian gameplay'}
		caption={spanish ? 'Demostración sin audio del movimiento y los disparos en Crop Guardian.' : 'Silent gameplay demonstration showing movement and firing in Crop Guardian.'} />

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
				<Button href="https://pro-historic.itch.io/crop-guardian" target="_blank" rel="noopener noreferrer" variant="primary" text={copy.play} iconType="arrow-up-right" />
			</div>
		</div>

		<div class="main-content">
			<h2>{copy.ownership}</h2>
			<p>{copy.overview}</p>

			<h2>{copy.progression}</h2>
			<p>{copy.gameLoop}</p>
			<p>{spanish
				? 'También implementé el guardado, los encuentros con jefes y la integración del sonido, la música, las partículas y los efectos sobre el terreno.'
				: 'I also implemented save data, boss encounters, and integrated sound, music, particles, and ground effects.'}</p>

			<ProjectMedia media={{ kind: 'image', src: '/images/crop-guardian-pooling.webp' }}
				label={copy.poolingAlt} caption={copy.poolingCaption} />

			<h2>{copy.poolingTitle}</h2>
			<p>{copy.pooling}</p>

			<h2>{copy.portTitle}</h2>
			<p>{copy.portIntro}<br>{copy.portDetails}</p>

			<ProjectMedia media={media.port} label={spanish ? 'Adaptación a Nintendo 3DS' : 'Nintendo 3DS port'}
				pending={spanish ? 'Captura o vídeo de Nintendo 3DS pendiente.' : 'Nintendo 3DS screenshot or footage pending.'} />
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

    @media (max-width: 900px) {
        .project-content {
            grid-template-columns: minmax(0, 1fr);
            gap: 2rem;
        }
    }
</style>