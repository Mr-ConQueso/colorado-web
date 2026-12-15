<script module lang="ts">
	export type KeycapType = 'normal' | 'middle' | 'long';
</script>

<script lang="ts">
	let {
		text,
		label,
		image,
		href,
		type,
		left,
		top,
		zIndex
	}: {
		text: string;
		label?: string;
		image?: string;
		href?: string;
		type: KeycapType;
		left: number;
		top: number;
		zIndex: number;
	} = $props();
	const accessibleLabel = $derived(
		label && !label.toLowerCase().includes(text.toLowerCase())
			? `${text} — ${label}`
			: (label ?? text)
	);
</script>

<svelte:element
	this={href ? 'a' : 'span'}
	{href}
	aria-label={href ? accessibleLabel : undefined}
	aria-hidden={href ? undefined : 'true'}
	class="keycap-wrapper {type}"
	style="left: {left}px; top: {top}px; z-index: {zIndex};"
	draggable="false"
>
	<img src="/svg/keycap-{type}.svg" alt="" class="keycap-svg" draggable="false" />
	<span class="surface-content">
		{#if image}
			<img src={image} alt="" class="bg-image" draggable="false" />
		{/if}
		<span class="keycap-text">{text}</span>
	</span>
</svelte:element>

<style>
	.keycap-wrapper {
		position: absolute;
		display: block;
		text-decoration: none;

		pointer-events: none;
		user-select: none;
		-webkit-user-drag: none;
		-webkit-tap-highlight-color: transparent;
	}

	.keycap-wrapper[href] .surface-content {
		pointer-events: auto;
		cursor: pointer;
	}
	.keycap-wrapper:focus-visible {
		z-index: 20 !important;
	}
	.keycap-wrapper:focus-visible .surface-content {
		outline: 4px solid var(--text-primary);
	}
	.keycap-wrapper.normal {
		width: 120px;
	}
	.keycap-wrapper.middle {
		width: 180px;
	} /* 1.5x width */
	.keycap-wrapper.long {
		width: 240px;
	} /* 2.0x width */

	.keycap-svg {
		width: 100%;
		height: auto;
		display: block;
		pointer-events: none;
	}

	.surface-content {
		position: absolute;
		/* Base alignment to center the content over the top of the SVG */
		top: 0;
		left: 50%;

		/* These percentages work dynamically for all 3 widths because of the wrapper scaling */
		width: 50%;
		height: 50%;
		margin-top: 10%; /* Adjust this slightly if your specific SVGs have more/less top padding */

		transform-style: preserve-3d;
		/* The magic CSS projection to map standard rectangles onto an isometric plane */
		transform: translateX(-50%) rotateX(60deg) rotateZ(45deg);

		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		border-radius: 6px;
		pointer-events: none;
		overflow: hidden;
	}

	.keycap-wrapper[href]:active {
		transform: translateY(3px);
	}

	.bg-image {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: 1;
		opacity: 0.8;
		transition: opacity 0.2s;
	}

	.keycap-wrapper:hover .bg-image {
		opacity: 1;
	}

	.keycap-text {
		position: relative;
		z-index: 2;
		font-family: var(--font-sans, sans-serif);
		font-weight: 900;
		font-size: 1.1rem;
		line-height: 1;
		text-align: center;
		text-transform: uppercase;
		letter-spacing: -0.5px;
		background: #e7dcc1;
		border-radius: 0.2rem;
		padding: 0.1rem 0.2rem;
	}
</style>
