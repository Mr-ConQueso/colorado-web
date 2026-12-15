<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';

	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
	let paused = $state(false);
	const pauseLabel = $derived(language === 'es' ? 'Pausar el texto' : 'Pause scrolling text');
	const playLabel = $derived(language === 'es' ? 'Reanudar el texto' : 'Resume scrolling text');
</script>

<div class="marquee-container" class:paused>
	<button
		type="button"
		aria-label={paused ? playLabel : pauseLabel}
		onclick={() => (paused = !paused)}
	>
		<span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
	</button>
	<div class="marquee-window">
		<div class="marquee-content" aria-hidden="true">
			{#each [0, 1] as group (group)}
				<div class="marquee-group">
					{#each [0, 1, 2] as repeat (repeat)}
						<span>{copy.skills}</span>
					{/each}
				</div>
			{/each}
		</div>
		<p class="skills">{copy.skills}</p>
	</div>
</div>

<style>
	.marquee-container {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 1rem;
		background: #1a1a1a;
		color: #ff5277;
	}
	button {
		flex: 0 0 2.75rem;
		min-height: 2.75rem;
		border: 1px solid currentColor;
		border-radius: 0.5rem;
		background: transparent;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	.marquee-window {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		container-type: inline-size;
	}
	.marquee-content {
		display: flex;
		width: max-content;
		animation: marquee 45s linear infinite;
	}
	.marquee-group {
		display: flex;
		min-width: 100cqw;
		justify-content: space-around;
		white-space: nowrap;
	}
	.marquee-group span {
		padding-inline-end: 1rem;
	}
	.marquee-content,
	.skills {
		font-size: clamp(1rem, 3vw, 1.5rem);
		font-weight: 900;
		letter-spacing: 0.075em;
	}
	.skills {
		position: absolute;
		width: 1px;
		height: 1px;
		clip-path: inset(50%);
		overflow: hidden;
		margin: 0;
	}
	.paused .marquee-content {
		animation-play-state: paused;
	}
	@keyframes marquee {
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		button,
		.marquee-content {
			display: none;
		}
		.skills {
			position: static;
			width: auto;
			height: auto;
			clip-path: none;
		}
	}
</style>
