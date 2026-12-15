<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';
	import { evidence } from '$lib/projects';
	import { translations } from './copy';
	import { MODRINTH_URL } from '$lib/utils/constants';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/generic/Button.svelte';


	const language = $derived(languageFromPath(page.url.pathname));
	const spanish = $derived(language === 'es');
	const copy = $derived(translations[language]);
	const media = evidence.modding;
</script>

<Seo
	title={copy.title}
	description={copy.description}
	image="/images/social/modding-social.jpg"
	imageAlt={copy.imageAlt}
/>

<div class="project-page">
<div class="project-header container">
	<div class="tags">
		<span class="tag">Java</span>
		<span class="tag">NeoForge 1.21.1</span>
		<span class="tag">{copy.modTag}</span>
	</div>
	<h1>{copy.titleHeading}</h1>
	<p class="lead">{copy.lead}</p>
</div>


<ProjectMedia hero media={media.gameplay} poster="/images/via-equina-poster.jpg" label={copy.imageAlt} pending={spanish ? 'Demostración de navegación pendiente.' : 'Navigation demonstration pending.'} />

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
			{#if media.releaseUrl}
				<Button href={media.releaseUrl} variant="primary" text={spanish ? 'Ver publicación' : 'View release'} />
			{:else}
				<p>{spanish ? 'Enlace del mod pendiente de publicación.' : 'Mod release link pending.'}</p>
			{/if}
			<Button href={MODRINTH_URL} target="_blank" rel="noopener noreferrer" variant="primary" text={copy.modrinth} iconType="arrow-up-right" />
		</div>
	</div>

	<div class="main-content">
		<h2>{spanish ? 'Mods y modpacks para Minecraft Java' : 'Minecraft Java mods and modpacks'}</h2>
		<p>{spanish
			? 'Desarrollo mods para clientes y creadores de contenido. Mi trabajo incluye bloques, objetos, entidades, habilidades e integración con otros mods. También configuro modpacks, ajusto recetas y progresión y resuelvo problemas de compatibilidad.'
			: 'I develop mods for clients and content creators, including custom blocks, items, entities, abilities, and integrations. I also configure modpacks, customize recipes and progression, and troubleshoot compatibility.'}</p>
		<p>{spanish ? 'He trabajado con Fabric, Forge y NeoForge, principalmente en Minecraft 1.20.1 y 1.21.1.' : 'I’ve worked with Fabric, Forge, and NeoForge, primarily on Minecraft 1.20.1 and 1.21.1.'}</p>
		<h2>{copy.integrationTitle}</h2>
		<p>{copy.integration}</p>

		<h2>{copy.navigationTitle}</h2>
		<p>{copy.navigation}</p>
		<ProjectMedia media={media.hud} label={spanish ? 'Interfaz de equitación' : 'Horseback riding HUD'}
			pending={spanish ? 'Captura de la interfaz pendiente.' : 'HUD capture pending.'} />


		<h2>{copy.mechanicsTitle}</h2>
		<p>{copy.mechanics}</p>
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