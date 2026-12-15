<script lang="ts">
	import ProjectCard from '$lib/components/generic/ProjectCard.svelte';
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import { projectCards } from '$lib/projects';
	import { siteCopy } from '$lib/i18n/site-copy';

	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);

	const cards = $derived(projectCards(language));
	const positions = [3, 2, 4, 1, 5];

	let activeIndex = $state(0);
	let start: { x: number; y: number } | undefined;

	function move(step: number) {
		activeIndex = Math.max(0, Math.min(cards.length - 1, activeIndex + step));
	}

	function startSwipe(event: TouchEvent) {
		const touch = event.touches[0];
		start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : undefined;
	}

	function endSwipe(event: TouchEvent) {
		if (!start) return;
		const touch = event.changedTouches[0];
		const dx = touch.clientX - start.x;
		const dy = touch.clientY - start.y;
		start = undefined;
		if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
	}
</script>

<section class="deck-container" id="featured-projects" aria-label={copy.projects}>
	<div class="deck-controls">
		<button
			type="button"
			aria-label={language === 'es' ? 'Proyecto anterior' : 'Previous project'}
			aria-disabled={activeIndex === 0}
			onclick={() => move(-1)}>‹</button
		>
		<span aria-live="polite" aria-atomic="true"
			>{cards[activeIndex].name} · {activeIndex + 1}/{cards.length}</span
		>
		<button
			type="button"
			aria-label={language === 'es' ? 'Proyecto siguiente' : 'Next project'}
			aria-disabled={activeIndex === cards.length - 1}
			onclick={() => move(1)}>›</button
		>
	</div>
	<div class="deck-window">
		<div
			class="deck-wrapper"
			ontouchstart={startSwipe}
			ontouchend={endSwipe}
			ontouchcancel={() => (start = undefined)}
		>
			{#each cards as card, i (card.id)}
				<div
					class="card-slot card-{positions[i]}"
					class:is-active={i === activeIndex}
					class:is-prev={i === activeIndex - 1}
					class:is-next={i === activeIndex + 1}
				>
					<ProjectCard
						logoSrc={card.logoSrc}
						characterSrc={card.characterSrc}
						tags={card.tags}
						description={card.description}
						bgGradient={card.bgGradient}
						tagBgColor={card.tagBgColor}
						tagTextColor={card.tagTextColor}
						buttonBgColor={card.buttonBgColor}
						buttonLink={localizedPath(language, card.buttonLink)}
						projectName={card.name}
						buttonText={language === 'es' ? `Ver ${card.name}` : `View ${card.name}`}
					/>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.deck-container {
		width: 100%;
	}
	.deck-window {
		display: grid;
		justify-items: center;
		overflow: clip;
		touch-action: pan-y;
	}
	.deck-controls {
		display: none;
	}
	.deck-wrapper {
		display: grid;
		position: relative;
		width: 360px;
		min-height: 500px;
		transform: translateY(36px);
	}
	.card-slot {
		grid-area: 1 / 1;
		min-width: 0;
		transform-origin: bottom center;
		transition:
			transform 0.3s ease,
			opacity 0.3s ease;
	}
	.card-1 {
		--shift: -340px;
		--drop: 80px;
		--angle: -16deg;
		z-index: 1;
	}
	.card-2 {
		--shift: -170px;
		--drop: 30px;
		--angle: -8deg;
		z-index: 2;
	}
	.card-3 {
		--shift: 0px;
		--drop: 0px;
		--angle: 0deg;
		z-index: 3;
	}
	.card-4 {
		--shift: 170px;
		--drop: 30px;
		--angle: 8deg;
		z-index: 2;
	}
	.card-5 {
		--shift: 340px;
		--drop: 80px;
		--angle: 16deg;
		z-index: 1;
	}

	@media (hover: hover) {
		.card-slot:hover {
			--card-height-scale: 0.94;
			--card-brightness: 1.1;
		}
	}

	.card-slot:focus-within {
		--card-height-scale: 0.94;
		--card-brightness: 1.1;
	}

	@media (min-width: 901px) {
		.card-slot {
			transform: translate(var(--shift), var(--drop)) rotate(var(--angle));
		}
		.card-slot:hover,
		.card-slot:focus-within {
			z-index: 10;
			transform: translate(clamp(-29vw, var(--shift), 29vw), -20px);
		}
	}

	@media (max-width: 900px) {
		.deck-controls {
			display: grid;
			grid-template-columns: 2.75rem minmax(0, 1fr) 2.75rem;
			align-items: center;
			gap: 0.5rem;
			max-width: 420px;
			margin: 1.5rem auto 0.75rem;
			text-align: center;
			font-weight: 700;
		}
		.deck-controls button {
			min-height: 2.75rem;
			border: 1px solid currentColor;
			border-radius: 0.75rem;
			background: white;
			color: var(--text-primary);
			font: 700 1.5rem/1 var(--font-sans);
			cursor: pointer;
		}
		.deck-controls button[aria-disabled='true'] {
			opacity: 0.5;
			cursor: default;
		}
		.deck-wrapper {
			width: min(100% - 1.5rem, 420px);
			min-height: 26rem;
			transform: none;
		}
		.card-slot {
			visibility: hidden;
		}
		.card-slot.is-prev,
		.card-slot.is-next {
			visibility: visible;
			pointer-events: none;
			--card-content-visibility: hidden;
			opacity: 0.85;
			z-index: 1;
		}
		.card-slot.is-prev {
			transform: translate(-72%, 20px) rotate(-8deg) scale(0.9);
		}
		.card-slot.is-next {
			transform: translate(72%, 20px) rotate(8deg) scale(0.9);
		}
		.card-slot.is-active {
			visibility: visible;
			z-index: 2;
		}
	}
</style>
