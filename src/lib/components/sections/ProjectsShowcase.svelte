<script lang="ts">
	import { page } from '$app/state';
	import Keycap, { type KeycapColors } from '$lib/components/Keycap.svelte';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import { projectCardColors } from '$lib/projects';

	const language = $derived(languageFromPath(page.url.pathname));
	const spanish = $derived(language === 'es');

	// SVG paints the keys in order, so each foreground key covers the sides behind it.
	const projectKeys = $derived([
		{
			id: 'nolme',
			lines: ['Nölme'],
			colors: { top: '#87a7f2', bottom: '#5274b8' },
			x: 704,
			y: 154,
			fontSize: 43
		},
		{
			id: 'symbiosis',
			lines: ['Symbiosis'],
			href: '/projects/symbiosis',
			colors: projectCardColors.symbiosis,
			x: 371,
			y: 183,
			width: 324,
			fontSize: 56
		},
		{
			id: 'friendly-fire',
			lines: ['Friendly', 'Fire'],
			colors: { top: '#f39874', bottom: '#c0563b' },
			x: 731,
			y: 380,
			fontSize: 34
		},
		{
			id: 'crop-guardian',
			lines: ['Crop', 'Guardian'],
			href: '/projects/crop-guardian',
			colors: projectCardColors['crop-guardian'],
			x: 443,
			y: 430,
			fontSize: 34
		},
		{
			id: 'modding',
			lines: spanish ? ['Modding de', 'Minecraft'] : ['Minecraft', 'Modding'],
			href: '/projects/modding',
			colors: { ...projectCardColors.modding, text: '#fff' },
			x: 628,
			y: 535,
			fontSize: spanish ? 26.5 : 30
		},
		{
			id: 'masked-approval',
			lines: ['Masked', 'Approval'],
			href: '/projects/masked-approval',
			colors: { top: '#add38d', bottom: '#69945b' },
			x: 329,
			y: 579,
			fontSize: 34
		},
		{
			id: 'portfolio',
			lines: spanish ? ['Web del', 'portfolio'] : ['Portfolio', 'Website'],
			colors: { top: '#ede2c6', bottom: '#cdc2ac' },
			x: 520,
			y: 683,
			fontSize: 34
		},
		{
			id: 'mouse-game',
			lines: ['Mouse', 'Game'],
			href: '/projects/mouse-game',
			colors: projectCardColors['mouse-game'],
			x: 710,
			y: 789,
			fontSize: 38
		},
		{
			id: 'all-projects',
			lines: spanish ? ['Todos los', 'proyectos'] : ['All', 'Projects'],
			href: '/projects',
			colors: { top: '#2a4968', bottom: '#182e47', text: '#fff' },
			x: 355,
			y: 808,
			width: 225,
			fontSize: 44
		},
		{
			id: 'hextrek',
			lines: ['HexTrek'],
			href: '/projects/hextrek',
			colors: { ...projectCardColors.hextrek, text: '#fff' },
			x: 665,
			y: 954,
			fontSize: 35
		}
	] satisfies {
		id: string;
		lines: [string, ...string[]];
		href?: string;
		colors: KeycapColors;
		x: number;
		y: number;
		width?: number;
		fontSize: number;
	}[]);
</script>

<section
	class="showcase-section"
	aria-label={spanish ? 'Selección de proyectos' : 'Selected projects'}
>
	<svg class="isometric-board" viewBox="174 150 730 1164">
		{#each projectKeys as { id, href, ...key } (id)}
			<Keycap {...key} href={href ? localizedPath(language, href) : undefined} />
		{/each}
	</svg>
</section>

<style>
	.showcase-section {
		display: grid;
		justify-items: center;
		padding: clamp(3rem, 8vw, 6rem) 1rem;
		background-color: var(--bg-primary);
	}

	.isometric-board {
		display: block;
		width: min(100%, 724px);
		height: auto;
	}
</style>
