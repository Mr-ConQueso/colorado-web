<script lang="ts">
	import Icon from './Icon.svelte';
	import type { Language } from '$lib/i18n/languages';

	let {
		poster,
		sources,
		title,
		caption,
		tracks = [],
		loop = false,
		related
	}: {
		poster: string;
		sources: { src: string; type: string }[];
		title: string;
		caption: string;
		tracks?: { src: string; language: Language; label: string; default?: boolean }[];
		loop?: boolean;
		related?: { href: string; label: string; ariaLabel: string }[];
	} = $props();

	const id = $props.id();
	const captionId = id + '-caption';
</script>

<figure>
	<div class="stage">
		<video
			aria-label={title}
			aria-describedby={captionId}
			{poster}
			controls
			playsinline
			preload="none"
			muted={tracks.length === 0}
			{loop}
		>
			{#each sources as { src, type } (src)}
				<source {src} {type} />
			{/each}
			{#each tracks as track (track.language)}
				<track
					kind="captions"
					src={track.src}
					srclang={track.language}
					label={track.label}
					default={track.default}
				/>
			{/each}
		</video>
	</div>
	<figcaption>
		<p class="title"><Icon name="video" />{title}</p>
		<p id={captionId}>{caption}</p>
		{#if related}
			<div class="related">
				{#each related as link (link.href)}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- These links open static media files. -->
					<a href={link.href} aria-label={link.ariaLabel}>{link.label}</a>
				{/each}
			</div>
		{/if}
	</figcaption>
</figure>

<style>
	figure {
		margin: 0;
		min-width: 0;
		overflow: hidden;
		border: 2px solid var(--line);
		box-shadow: var(--tile-shadow);
		border-radius: 1rem;
		background: var(--clip-color, #e1efed);
	}
	.stage {
		aspect-ratio: var(--clip-ratio, 16 / 9);
		background: var(--clip-stage, #182b36);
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
	.related {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1rem;
		margin-top: 0.6rem;
		font-size: 0.9rem;
	}
</style>
