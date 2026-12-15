<!-- src/lib/landing5/ProjectCard.svelte -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import type { ResolvedPathname } from '$app/types';

	interface Props {
		projectName: string;
		logoSrc?: string;
		logoHeight?: string;
		tags?: string[];
		description?: string;
		characterSrc?: string;
		characterHeight?: string;
		buttonText?: string;
		buttonLink?: ResolvedPathname;
		bgGradient?: string;
		tagBgColor?: string;
		tagTextColor?: string;
		buttonBgColor?: string;
	}

	let {
		projectName,
		logoSrc = '',
		logoHeight = '110px',
		tags = ['OPTIMIZATION', 'SOLO', 'NINTENDO 3DS'],
		description = 'First-person survival tower defense.\nFend off alien hordes to protect your\nharvest.',
		characterSrc = '',
		characterHeight = '55%',
		buttonText = 'LEARN MORE',
		buttonLink = resolve('/'),
		bgGradient = 'linear-gradient(180deg, #f5b800 0%, #8a4e00 100%)',
		tagBgColor = '#fce476',
		tagTextColor = '#5e3700',
		buttonBgColor = '#a75d00'
	}: Props = $props();

	// Supports both actual newlines and literal "\n" sequences.
	let descriptionLines = $derived(description.split(/\\n|\n/));
</script>

<div class="crop-card" style="background: {bgGradient};">
	<div class="character-anchor" style="height: {characterHeight};">
		{#if characterSrc}
			<img
				src={characterSrc}
				alt=""
				class="character-img"
			/>
		{:else}
			<div
				class="pixel-placeholder"
				style="background-color: {buttonBgColor};"
			></div>
		{/if}
	</div>

	<div class="content-layer">
		<div class="logo-wrapper" style="height: {logoHeight};">
			{#if logoSrc}
				<img src={logoSrc} alt={projectName} class="logo-img" />
			{:else}
				<div class="fallback-logo">{projectName}</div>
			{/if}
		</div>

		<div class="tag-list">
			{#each tags as tag, i (i)}
				<span
					class="tag"
					style="background-color: {tagBgColor}; color: {tagTextColor};"
				>
					{tag}
				</span>
			{/each}
		</div>

		<p class="description" style="color: {tagTextColor}; background: {tagBgColor};">
			{#each descriptionLines as line, i (i)}
				{line}{#if i < descriptionLines.length - 1}<br />{/if}
			{/each}
		</p>
	</div>

	<!-- eslint-disable svelte/no-navigation-without-resolve -- Internal URLs are resolved by callers; -->
	<a
		href={buttonLink}
		class="learn-more-btn"
		style="background-color: {buttonBgColor};"
	>
		{buttonText}
		<img src="/icons/arrow.webp" alt="" class="arrow-icon" />
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</div>

<style>
    /* Card Container */
    .crop-card {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 40px;
        overflow: hidden;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        font-family: 'Arial Black', Impact, sans-serif;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        transform: scaleY(var(--card-height-scale, 1));
        transform-origin: bottom center;
        filter: brightness(var(--card-brightness, 1));
        transition: transform 0.15s ease, filter 0.15s ease;
    }

    .character-anchor {
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: flex-end;
        z-index: 1;
        pointer-events: none;
    }

    .character-img {
        height: 100%;
        width: auto;
        max-width: 100%;
        object-fit: contain;
        object-position: bottom center;
        opacity: 0.9;
    }

    .pixel-placeholder {
        width: 240px;
        height: 100%;
        mask-image: linear-gradient(
                to top,
                rgba(0, 0, 0, 1),
                rgba(0, 0, 0, 0.2)
        );
        -webkit-mask-image: linear-gradient(
                to top,
                rgba(0, 0, 0, 1),
                rgba(0, 0, 0, 0.2)
        );
        border-radius: 20px 20px 0 0;
    }

    .content-layer {
        position: relative;
        z-index: 2;
        padding: clamp(1.25rem, 4vw, 2.5rem) clamp(1rem, 4vw, 2rem) 0;
        visibility: var(--card-content-visibility, inherit);
        display: flex;
        flex-direction: column;
    }

    .logo-wrapper {
        width: 100%;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        justify-content: flex-start;
    }

    .logo-img {
        height: 100%;
        width: auto;
        max-width: 100%;
        object-fit: contain;
    }

    .fallback-logo {
        color: white;
        font-size: clamp(1.7rem, 3.5vw, 2.8rem);
        font-weight: 900;
        line-height: 1;
        overflow-wrap: anywhere;
        text-transform: uppercase;
    }

    .tag-list {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-bottom: 20px;
    }

    .tag {
        padding: 4px 8px;
        border-radius: 20px;
        font-size: 0.65rem;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .description {
        margin: 0;
        font-size: 0.95rem;
        font-weight: 900;
        font-family: 'Nunito', 'Segoe UI', system-ui, sans-serif;
        line-height: 1.3;
        white-space: pre-line;
        padding: 0.5rem 0.65rem;
        border-radius: 0.5rem;
        align-self: flex-start;
    }

    .learn-more-btn {
        position: relative;
        margin: auto clamp(1rem, 4vw, 2rem) 4rem;
        min-height: 3.5rem;
        padding: 0.5rem;
        text-align: center;
        visibility: var(--card-content-visibility, inherit);
        color: white;
        border: none;
        border-radius: 12px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
        font-size: 0.95rem;
        text-transform: uppercase;
        font-weight: 900;
        text-decoration: none;
        cursor: pointer;
        z-index: 10;
        transition: filter 0.2s ease, transform 0.1s ease;
    }

    .content-layer { margin-bottom: 1rem; }

    @media (max-width: 900px) {
        .learn-more-btn { margin-bottom: 1.25rem; }
    }

    .learn-more-btn:hover {
        filter: brightness(0.9);
    }

    .learn-more-btn:active {
        transform: scale(0.98);
    }

    .arrow-icon {
        width: 12px;
        height: 12px;
        margin-top: 2px;
    }
</style>
