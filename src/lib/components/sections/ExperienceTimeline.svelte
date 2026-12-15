<script lang="ts">
	import { FIVERR_URL, ITCHIO_URL } from '$lib/utils/constants.ts';
	import TextButton from '$lib/components/generic/TextButton.svelte';
	import Button from '$lib/components/generic/Button.svelte';
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';
	import { resumePath } from '$lib/i18n/paths';
	import type { Pathname } from '$app/types';
	import Dot from '$lib/components/generic/Dot.svelte';

	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
	const experiences = $derived([
		{
			role: language === 'es' ? 'Desarrollador de videojuegos' : 'Game Developer',
			company: 'Pro-Historic Games',
			linkUrl: ITCHIO_URL,
			date: language === 'es' ? '2026 – actualidad' : '2026 – Present',
			desc: language === 'es'
				? 'Cofundé el estudio y dirijo la arquitectura técnica de sus juegos con C# y simulaciones a gran escala con DOTS.'
				: 'Co-founded the studio and lead technical architecture for games using C# and large-scale DOTS simulations.'
		},
		{
			role: language === 'es' ? 'Desarrollador freelance' : 'Freelance Developer',
			company: 'Fiverr',
			linkUrl: FIVERR_URL,
			date: language === 'es' ? '2021 – actualidad' : '2021 – Present',
			desc: language === 'es'
				? 'Desarrollé sistemas de juego, mods de Minecraft y experiencias a medida para distintos clientes.'
				: 'Built custom game systems, Minecraft mods and interactive experiences for clients.'
		},
		{
			role: language === 'es' ? 'Graduado' : 'Graduate',
			company: language === 'es' ? 'Diseño interactivo' : 'Interactive Design',
			linkUrl: 'https://u-tad.com',
			date: '2024 – 2026',
			desc: language === 'es'
				? 'Grado en Diseño de Productos Interactivos – U-tad, Madrid.'
				: 'Degree in Interactive Product Design – U-tad, Madrid.'
		}
	]);
</script>

<section class="experience-section" id="experience" aria-labelledby="experience-title">
	<h2 id="experience-title" class="sr-only">{copy.experience}</h2>
	<div class="timeline">
		{#each experiences as exp, i (exp.linkUrl)}
			<div class="timeline-item" class:indented={i % 2 !== 0}>

				<div class="dot-wrapper">
					<div class="dot"></div>
					<!-- Dynamically stretching SVG S-curve connector -->
					{#if i < experiences.length - 1}
						<svg aria-hidden="true" class="connector" preserveAspectRatio="none" viewBox="0 0 100 100">
							{#if i % 2 === 0}
								<!-- Curve from Left to Right -->
								<path d="M 0 0 C 0 50, 100 50, 100 100" vector-effect="non-scaling-stroke" />
							{:else}
								<!-- Curve from Right to Left -->
								<path d="M 100 0 C 100 50, 0 50, 0 100" vector-effect="non-scaling-stroke" />
							{/if}
						</svg>
					{/if}
				</div>

				<div class="content">
					<div class="header">
						<h3 class="role-title">
							<span class="role">{exp.role}</span>
							<Dot style="color: #d84b45; margin: 0 0.3rem;"/>
							<TextButton
								href={exp.linkUrl as Pathname & {}}
								text={exp.company}
								style="font-size: 1.2rem;"
							/>
						</h3>
						<span class="date">{exp.date}</span>
					</div>
					<p class="desc">{exp.desc}</p>
				</div>

			</div>
		{/each}
	</div>

	<div class="cta-wrapper">
		<Button href={resumePath(language)} text={copy.fullResume} download/>
	</div>
</section>

<style>
    .experience-section {
        width: 100%;
        max-width: 900px;
        margin: 0 auto;
        padding: 4rem 2rem;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        --curve-width: 5rem;
        --dot-size: 18px;
        --accent-color: #1a1a1a;
    }

    .timeline {
        display: flex;
        flex-direction: column;
        gap: 4rem;
    }

    .timeline-item {
        display: flex;
        gap: 2rem;
        position: relative;
        transition: transform 0.3s ease;
    }

    .timeline-item.indented {
        padding-left: var(--curve-width);
    }

    .dot-wrapper {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        width: var(--dot-size);
        flex-shrink: 0;
    }

    .dot {
        width: var(--dot-size);
        height: var(--dot-size);
        border-radius: 50%;
        background-color: var(--accent-color);
        margin-top: 5px;
        z-index: 2;
        box-shadow: 0 0 0 4px rgba(26, 26, 26, 0.1);
    }

    .connector {
        position: absolute;
        top: calc(5px + (var(--dot-size) / 2));
        height: calc(100% + 4rem);
        width: var(--curve-width);
        z-index: 1;
        overflow: visible;
    }

    .timeline-item:not(.indented) .connector {
        left: calc(var(--dot-size) / 2);
    }

    .timeline-item.indented .connector {
        right: calc(var(--dot-size) / 2);
    }

    path {
        fill: none;
        stroke: var(--accent-color);
        stroke-width: 3px;
        stroke-linecap: round;
        stroke-dasharray: 8 6;

    }

    .content {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding-top: 2px;
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .role-title {
        margin: 0;
        text-transform: uppercase;
        font-size: 1.15rem;
        font-weight: 900;
        letter-spacing: -0.3px;
        color: #1a1a1a;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.2rem;
    }

    .date {
        font-size: 0.85rem;
        font-weight: 800;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        white-space: nowrap;
    }

    .desc {
        margin: 0;
        font-size: 1.05rem;
        line-height: 1.6;
        font-weight: 500;
        color: #4a4d55;
        max-width: 95%;
    }

    .cta-wrapper {
        margin-top: 5rem;
        display: flex;
        justify-content: flex-start;
        padding-left: calc(var(--dot-size) + 2rem);
    }

    @media (max-width: 768px) {
        .experience-section {
            --curve-width: 2.5rem;
            padding: 3rem 1rem;
        }

        .header {
            flex-direction: column;
        }

        .timeline-item.indented {
            padding-left: var(--curve-width);
        }

        .cta-wrapper {
            padding-left: 0;
            justify-content: center;
        }
    }
</style>