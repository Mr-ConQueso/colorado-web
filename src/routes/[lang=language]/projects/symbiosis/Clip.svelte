<script lang="ts">
	import { symbiosisImages, symbiosisVideos, type clips } from './media';

	import Icon from './Icon.svelte';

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
	const mediaId = $derived(`symbiosis-clip-${clip.name}`);
</script>

<figure>
	<div class="stage" id={mediaId}>
		<video
			aria-label={title}
			aria-describedby={mediaId + '-caption'}
			poster={`${symbiosisImages}/stills/${clip.poster}.webp`}
			controls
			playsinline
			preload="none"
			muted
		>
			{#each formats as format (format)}
				<source src={`${symbiosisVideos}/${clip.name}.${format}`} type={`video/${format}`} />
			{/each}
		</video>
	</div>
	<figcaption>
		<p class="title"><Icon name="video" />{title}</p>
		<p id={mediaId + '-caption'}>{caption}</p>
	</figcaption>
</figure>

<style>
	figure {
		margin: 0;
		min-width: 0;
		overflow: hidden;
		border: 2px solid #222;
		box-shadow: var(--tile-shadow);
		border-radius: 1rem;
		background: var(--clip-color, #e1efed);
	}
	.stage {
		aspect-ratio: 16 / 9;
		background: #182b36;
	}
	video {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	figcaption {
		padding: clamp(0.9rem, 2.2vw, 1.35rem);
	}
	p {
		margin: 0;
		color: #4c4652;
		line-height: 1.55;
	}
	.title {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin-bottom: 0.25rem;
		color: var(--text-primary);
		font-weight: 900;
	}
	.title :global(svg) {
		flex-shrink: 0;
	}
</style>
