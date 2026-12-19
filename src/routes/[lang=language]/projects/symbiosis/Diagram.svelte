<script lang="ts">
	import Diagram from '$lib/components/case-study/Diagram.svelte';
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

<Diagram {title} {caption}>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- Only repository-owned SVG files are embedded. -->
	{@html diagrams[`./diagrams/${name}-${language}.svg`]}
</Diagram>
