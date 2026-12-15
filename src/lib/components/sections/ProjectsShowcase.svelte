<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import Keycap from '$lib/components/Keycap.svelte';
	import type { KeycapType } from '$lib/components/Keycap.svelte';

	const language = $derived(languageFromPath(page.url.pathname));
	const spanish = $derived(language === 'es');
	const projects = $derived([
		{
			text: 'Symbiosis',
			type: 'long',
			left: 240,
			top: 0,
			image: '/images/projects/symbiosis/stills/navigation-hero.webp',
			href: localizedPath(language, '/projects/symbiosis')
		},
		{ text: 'Nölme', type: 'middle', left: 376, top: 84 },
		{
			text: spanish ? 'Cultivos' : 'Crop',
			label: 'Crop Guardian',
			type: 'normal',
			left: 175,
			top: 40,
			href: localizedPath(language, '/projects/crop-guardian')
		},
		{
			text: 'Mods',
			label: spanish ? 'Modding de Minecraft' : 'Minecraft Modding',
			type: 'normal',
			left: 311,
			top: 124,
			image: '/images/projects/modding/Horse.png',
			href: localizedPath(language, '/projects/modding')
		},
		{
			text: spanish ? 'Máscara' : 'Mask',
			label: 'Masked Approval',
			type: 'normal',
			left: 110,
			top: 80,
			href: localizedPath(language, '/projects/masked-approval')
		},
		{ text: spanish ? 'Fuego' : 'Fire', type: 'normal', left: 175, top: 120 },
		{ text: 'Web', type: 'normal', left: 246, top: 164 },
		{
			text: spanish ? 'Proyectos' : 'All Projects',
			type: 'middle',
			left: 45,
			top: 120,
			href: localizedPath(language, '/projects')
		},
		{
			text: 'Mouse',
			label: 'Mouse Game',
			type: 'normal',
			left: 181,
			top: 204,
			href: localizedPath(language, '/projects/mouse-game')
		}
	] satisfies {
		text: string;
		label?: string;
		type: KeycapType;
		left: number;
		top: number;
		image?: string;
		href?: string;
	}[]);
</script>

<section
	class="showcase-section"
	aria-label={spanish ? 'Selección de proyectos' : 'Selected projects'}
>
	<div class="isometric-board">
		{#each projects as project, index (index)}
			<Keycap {...project} zIndex={index + 1} />
		{/each}
	</div>
</section>

<style>
	.showcase-section {
		width: 100%;
		padding: 6rem 0;
		background-color: var(--bg-primary);
		display: flex;
		justify-content: center;
		align-items: center;
		overflow: hidden;
	}

	.isometric-board {
		position: relative;
		/* Base bounding box to contain the exact layout values provided above */
		flex: 0 0 560px;
		height: 330px;
		transform-origin: center center;
		/* Scale up the entire layout seamlessly depending on screen size */
		transform: scale(1.3);
	}

	@media (max-width: 768px) {
		.isometric-board {
			transform: scale(0.9);
		}
	}

	@media (max-width: 560px) {
		.isometric-board {
			transform: scale(0.8);
		}
	}

	@media (max-width: 480px) {
		.isometric-board {
			transform: scale(0.65);
		}
	}
	@media (max-width: 360px) {
		.isometric-board {
			transform: scale(0.55);
		}
	}
</style>
