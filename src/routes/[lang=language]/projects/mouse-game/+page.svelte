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
	const media = evidence.mouseGame;
</script>

<Seo
	title="Mouse Game | Nacho Colorado"
	description={copy.description}
	image="/images/social/mouse-game-social.jpg"
	imageAlt={copy.imageAlt}
/>

<div class="project-page">
<div class="project-header container">
	<div class="tags">
		<span class="tag">Unity</span>
		<span class="tag">C#</span>
		<span class="tag">{copy.aiTag}</span>
		<span class="tag">NavMesh</span>
	</div>
	<h1>Mouse Game</h1>
	<p class="lead">{copy.lead}</p>
</div>

<ProjectMedia hero media={media.gameplay} label={copy.imageAlt} pending={spanish ? 'Vídeo de la partida pendiente.' : 'Gameplay footage pending.'} />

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
			<Button href="https://pro-historic.itch.io/mouse-game" target="_blank" rel="noopener noreferrer" variant="primary" text={copy.play} iconType="arrow-up-right" />
		</div>
	</div>

	<div class="main-content">
		<h2>{copy.conceptTitle}</h2>
		<p>{copy.concept}</p>
		<p>{spanish
			? 'En el equipo de dos programadores y dos artistas, programé sistemas e interfaces y construí niveles.'
			: 'On a team of two programmers and two artists, I programmed systems and UI and built levels.'}</p>

		<h2>{copy.aiTitle}</h2>
		<p>{copy.ai}</p>
		<ProjectMedia media={media.navigation} label={spanish ? 'Depuración de los enlaces de NavMesh' : 'NavMesh Links debug view'}
			pending={spanish ? 'Captura de navegación pendiente.' : 'Navigation capture pending.'} />


		<h2>{copy.traversalTitle}</h2>
		<p>{copy.traversal}</p>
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