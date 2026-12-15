<script module lang="ts">
	export type MediaAsset =
		| { src: string; kind: 'image' }
		| { src: string; kind: 'video'; silent: true; captions?: never }
		| {
				src: string;
				kind: 'video';
				silent?: false;
				captions: { src: string; language: 'en' | 'es'; label: string };
		  };
</script>

<script lang="ts">
	let {
		media,
		poster,
		label,
		caption,
		pending,
		hero = false
	}: {
		media?: MediaAsset;
		poster?: string;
		label: string;
		caption?: string;
		pending?: string;
		hero?: boolean;
	} = $props();
</script>

<figure class:hero class:container={hero}>
	{#if media?.kind === 'video' && media.silent}
		<video src={media.src} {poster} aria-label={label} controls playsinline preload="none" muted
		></video>
	{:else if media?.kind === 'video'}
		<video src={media.src} {poster} aria-label={label} controls playsinline preload="none">
			<track
				kind="captions"
				src={media.captions.src}
				srclang={media.captions.language}
				label={media.captions.label}
			/>
		</video>
	{:else if media || poster}
		<img
			src={media?.src ?? poster}
			alt={label}
			loading={hero ? 'eager' : 'lazy'}
			decoding="async"
		/>
	{/if}
	{#if !media && !poster && pending}
		<p class="placeholder">{pending}</p>
	{:else if caption || (!media && pending)}
		<figcaption>{media ? caption : (pending ?? caption)}</figcaption>
	{/if}
</figure>

<style>
	figure {
		margin: 2rem 0;
		padding: 1rem;
		border: 1px solid #d5d1c8;
		border-radius: 16px;
		background: white;
	}
	figure.hero {
		margin: 0 auto clamp(2rem, 5vw, 4rem);
		padding: 0 1.5rem;
		border: 0;
		background: transparent;
	}
	img,
	video {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: contain;
		border-radius: 12px;
	}
	video {
		background: var(--text-primary);
	}
	figcaption,
	.placeholder {
		color: var(--text-secondary);
		text-align: center;
	}
	figcaption {
		margin-top: 0.75rem;
	}
	.placeholder {
		display: grid;
		place-items: center;
		min-height: 7rem;
		margin: 0;
		padding: 1rem;
		border: 1px dashed #aaa69d;
		border-radius: 10px;
	}
</style>
