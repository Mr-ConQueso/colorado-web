<script lang="ts">
	import type { Language } from '$lib/i18n/languages';

	const diagrams = import.meta.glob<string>('./diagrams/*.svg', {
		eager: true,
		query: '?raw',
		import: 'default'
	});

	let {
		name,
		language,
		title,
		caption
	}: {
		name: 'navigation' | 'conveyor' | 'tilt-shift';
		language: Language;
		title: string;
		caption: string;
	} = $props();
</script>

<figure>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- Only repository-owned SVG files are embedded. -->
	<div class="graphic">{@html diagrams[`./diagrams/${name}-${language}.svg`]}</div>
	<figcaption><strong>{title}</strong><span>{caption}</span></figcaption>
</figure>

<style>
	figure {
		min-width: 0;
		margin: 0;
	}
	.graphic {
		max-width: 32rem;
		margin-inline: auto;
	}
	.graphic :global(svg) {
		display: block;
		width: 100%;
		height: auto;
	}
	figcaption {
		padding: 0.4rem clamp(0.25rem, 3vw, 1rem) 0;
		line-height: 1.5;
	}
	figcaption span {
		display: block;
		margin-top: 0.2rem;
		color: var(--text-secondary);
	}
</style>
