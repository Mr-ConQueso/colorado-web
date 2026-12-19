<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, caption, children }: { title: string; caption: string; children: Snippet } =
		$props();
</script>

<figure>
	<div class="graphic">{@render children()}</div>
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
	.graphic :global(:is(svg, img)) {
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
