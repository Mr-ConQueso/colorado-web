<script lang="ts">
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import { projectCards } from '$lib/projects';

	const language = $derived(languageFromPath(page.url.pathname));
	const spanish = $derived(language === 'es');
	const title = $derived(spanish ? 'Proyectos' : 'Projects');
	const description = $derived(
		spanish
			? 'Casos de estudio sobre jugabilidad, IA, simulación y desarrollo de mods para Minecraft Java.'
			: 'Case studies in gameplay programming, AI, simulation, and Minecraft Java mod development.'
	);
	const projects = $derived(projectCards(language));
</script>

<Seo title={title + ' | Nacho Colorado'} {description} />

<section class="container project-index">
	<h1>{title}</h1>
	<p>{description}</p>
	<!-- eslint-disable svelte/no-navigation-without-resolve -- localizedPath wraps SvelteKit resolve. -->
	<ul class="projects">
		{#each projects.slice(0, 4) as project (project.id)}
			<li>
				<h2><a href={localizedPath(language, project.buttonLink)}>{project.name}</a></h2>
				<p>{project.description}</p>
			</li>
		{/each}
		<li>
			<h2><a href={localizedPath(language, '/projects/masked-approval')}>Masked Approval</a></h2>
			<p>
				{spanish
					? 'Programación de sistemas e interfaz y construcción de niveles en un equipo de cuatro personas.'
					: 'Systems and UI programming and level building on a four-person team.'}
			</p>
		</li>
		{#each projects.slice(4) as project (project.id)}
			<li>
				<h2><a href={localizedPath(language, project.buttonLink)}>{project.name}</a></h2>
				<p>{project.description}</p>
			</li>
		{/each}
	</ul>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<section class="pending" aria-labelledby="pending-title">
		<h2 id="pending-title">{spanish ? 'Por documentar' : 'Pending documentation'}</h2>
		<p>
			{spanish
				? 'Friendly Fire · Material pendiente de autorización.'
				: 'Friendly Fire · Media pending permission to share.'}
		</p>
		<p>
			{spanish
				? 'XR y experiencias interactivas · Espacio para futuros prototipos.'
				: 'XR and interactive experiences · Space for future prototypes.'}
		</p>
	</section>
</section>

<style>
	.project-index {
		max-width: 900px;
		padding-block: clamp(2.5rem, 8vw, 6rem);
	}
	h1 {
		margin: 0;
		font-size: clamp(2.5rem, 7vw, 4rem);
		line-height: 1.05;
	}
	p {
		color: var(--text-secondary);
		line-height: 1.6;
	}
	.projects {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: 1rem;
		padding: 0;
		margin: 2rem 0;
		list-style: none;
	}
	li,
	.pending {
		padding: clamp(1rem, 4vw, 1.5rem);
		background: white;
		border: 1px solid #d5d1c8;
		border-radius: 16px;
	}
	h2 {
		margin: 0;
		font-size: 1.35rem;
	}
	a {
		color: var(--text-primary);
		text-underline-offset: 0.2em;
	}
	p:last-child {
		margin-bottom: 0;
	}
</style>
