<script lang="ts">
	import { symbiosisImages, symbiosisVideos, type clips } from './media';

	import Clip from '$lib/components/case-study/Clip.svelte';

	let {
		clip,
		title,
		caption
	}: {
		clip: (typeof clips)[keyof typeof clips];
		title: string;
		caption: string;
	} = $props();

	const formats = $derived(clip.preferred === 'webm' ? ['webm', 'mp4'] : ['mp4', 'webm']);
</script>

<Clip
	{title}
	{caption}
	poster={`${symbiosisImages}/stills/${clip.poster}.webp`}
	sources={formats.map((format) => ({
		src: `${symbiosisVideos}/${clip.name}.${format}`,
		type: `video/${format}`
	}))}
/>
