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
	const media = evidence.symbiosis;
</script>

<Seo
	title="Symbiosis | Nacho Colorado"
	description={copy.description}
	image="/images/social/symbiosis-social.jpg"
	imageAlt={copy.imageAlt}
/>

<div class="project-page">
<div class="project-header container">
	<div class="tags">
		<span class="tag">Unity 6</span>
		<span class="tag">C#</span>
		<span class="tag">DOTS/ECS</span>
		<span class="tag">{copy.optimization}</span>
	</div>
	<h1>Symbiosis</h1>
	<p class="lead">{copy.lead}</p>
</div>


<ProjectMedia hero media={media.gameplay} poster="/images/symbiosis-poster.jpg" label={copy.imageAlt} pending={spanish ? 'Vídeo de la partida pendiente.' : 'Gameplay footage pending.'} />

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
			{#if media.dataUrl}
				<Button href={media.dataUrl} variant="primary" text={spanish ? 'Ver datos de rendimiento' : 'View benchmark data'} />
			{:else}
				<p>{spanish ? 'Informe de rendimiento pendiente.' : 'Benchmark report pending.'}</p>
			{/if}
		</div>
	</div>

	<div class="main-content">
		<p>{spanish
			? 'Symbiosis fue un proyecto universitario de equipo. Propuse la idea, ayudé en la producción y fui uno de los dos programadores de los sistemas más complejos. El equipo dedicó unos cuatro meses a preproducción y ocho a producción. El proyecto quedó como prototipo técnico.'
			: 'Symbiosis was a university team project. I originated the idea, helped produce it, and was one of two developers responsible for its more complex systems. The team spent about four months in preproduction and eight in production. The project remained a technical prototype.'}</p>
		<h2>{copy.challengeTitle}</h2>
		<p>{copy.challenge}</p>

		<h2>{copy.navigationTitle}</h2>
		<p>{copy.navigation}</p>
		<ProjectMedia media={media.flowField} label={spanish ? 'Depuración del campo de flujo' : 'Flow-field debug view'}
			pending={spanish ? 'Diagrama o captura de depuración pendiente.' : 'Flow-field diagram or debug capture pending.'} />


		<h2>{copy.lodTitle}</h2>
		<p>{copy.lod}</p>

		<div class="performance-metrics">
			<h3>{spanish ? 'Pruebas de rendimiento' : 'Performance testing'}</h3>
			<p>{spanish
				? 'Probé la navegación con unas 2.000 entidades simultáneas. Las mediciones del Profiler están pendientes.'
				: 'I tested navigation with about 2,000 simultaneous entities. Profiler measurements are pending.'}</p>
			{#if media.benchmarks?.length}
				<table>
					<caption>{spanish ? 'Mediciones del Profiler' : 'Profiler measurements'}</caption>
					<thead><tr><th scope="col">{copy.system}</th><th scope="col">{copy.entityCount}</th><th scope="col">{spanish ? 'Resultado' : 'Result'}</th></tr></thead>
					<tbody>
						{#each media.benchmarks as row (row)}
							<tr>
								<th scope="row">{row.system[language]}</th>
								<td>{row.entityCount.toLocaleString(spanish ? 'es-ES' : 'en-GB')}</td>
								<td>{row.result[language]}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			{/if}
		</div>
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