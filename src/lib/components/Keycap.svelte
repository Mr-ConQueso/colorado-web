<svelte:options namespace="svg" />

<script module lang="ts">
	type Point = readonly [number, number];

	function midpoint([ax, ay]: Point, [bx, by]: Point): Point {
		return [(ax + bx) / 2, (ay + by) / 2];
	}

	function lower([x, y]: Point, distance: number): Point {
		return [x, y + distance];
	}

	function inset([x, y]: Point, [tx, ty]: Point): Point {
		const radius = 30;
		const scale = radius / Math.hypot(tx - x, ty - y);
		return [x + (tx - x) * scale, y + (ty - y) * scale];
	}

	function corner(vertex: Point, previous: Point, next: Point) {
		const start = inset(vertex, previous);
		const end = inset(vertex, next);
		const beforeMiddle = midpoint(start, vertex);
		const afterMiddle = midpoint(vertex, end);

		return {
			start,
			end,
			middle: midpoint(beforeMiddle, afterMiddle),
			beforeMiddle,
			afterMiddle,
			curve: `Q ${vertex} ${end}`
		};
	}

	export type KeycapColors = {
		top: string;
		bottom: string;
		text?: string;
	};
</script>

<script lang="ts">
	import type { ResolvedPathname } from '$app/types';

	let {
		x,
		y,
		colors,
		lines,
		fontSize,
		width = 160,
		href
	}: {
		x: number;
		y: number;
		colors: KeycapColors;
		lines: readonly [string, ...string[]];
		fontSize: number;
		width?: number;
		href?: ResolvedPathname;
	} = $props();

	const label = $derived(lines.join(' '));
	const height = 145;
	const slope = 0.545;
	const sideX = -140 / height;
	const sideY = 112 / height;
	const depth = 155;
	const flare = 23;
	const pressDistance = 32;

	// Project the top corners onto the same plane used for the lettering.
	const back = [0, 0] as const;
	const right = $derived([width, width * slope] as const);
	const left = [sideX * height, sideY * height] as const;
	const front = $derived([right[0] + left[0], right[1] + left[1]] as const);
	const center = $derived(midpoint(back, front));

	const topBack = $derived(corner(back, left, right));
	const topRight = $derived(corner(right, back, front));
	const topFront = $derived(corner(front, right, left));
	const topLeft = $derived(corner(left, front, back));

	const baseBack = [0, depth] as const;
	const baseRight = $derived([right[0] + flare, right[1] + depth] as const);
	const baseFront = $derived([front[0], front[1] + depth] as const);
	const baseLeft = [left[0] - flare, left[1] + depth] as const;

	const bottomRight = $derived(corner(baseRight, baseBack, baseFront));
	const bottomFront = $derived(corner(baseFront, baseRight, baseLeft));
	const bottomLeft = $derived(corner(baseLeft, baseFront, baseBack));

	const face = $derived(`M ${topBack.start} ${topBack.curve}
		L ${topRight.start} ${topRight.curve}
		L ${topFront.start} ${topFront.curve}
		L ${topLeft.start} ${topLeft.curve} Z`);
	const base = $derived(
		[
			`L ${bottomLeft.middle} Q ${bottomLeft.beforeMiddle} ${bottomLeft.start}`,
			`L ${bottomFront.end} Q ${baseFront} ${bottomFront.start}`,
			`L ${bottomRight.end} Q ${bottomRight.afterMiddle} ${bottomRight.middle}`
		].join(' ')
	);

	function body(distance: number): string {
		return `M ${lower(topLeft.middle, distance)} ${base} L ${lower(topRight.middle, distance)} Z`;
	}

	function seam(distance: number): string {
		return `M ${lower(topFront.middle, distance)} L ${bottomFront.middle}`;
	}
</script>

{#snippet artwork()}
	<!-- Keep the hover target stationary while the key moves underneath it. -->
	<path class="hit-area" aria-hidden="true" d={body(0)} />
	<path class="hit-area" aria-hidden="true" d={face} />
	<g class="artwork" style:--keycap-travel="{pressDistance}px">
		<path class="body" d={body(0)} style:--pressed-shape={'path("' + body(pressDistance) + '")'} />
		<path class="seam" d={seam(0)} style:--pressed-shape={'path("' + seam(pressDistance) + '")'} />
		<g class="top">
			<path class="face" d={face} />
			<text
				aria-hidden="true"
				font-size={fontSize}
				transform="matrix(1 {slope} {sideX} {sideY} {center[0]} {center[1]})"
			>
				{#each lines as line, index (index)}
					<tspan x="0" y={(index - (lines.length - 1) / 2) * fontSize * 1.08 + fontSize * 0.34}
						>{line}</tspan
					>
				{/each}
			</text>
		</g>
	</g>
{/snippet}

<g
	class="keycap"
	transform="translate({x} {y})"
	style:--keycap-ink={colors.text ?? '#111'}
	style:--keycap-face={colors.top}
	style:--keycap-body={colors.bottom}
>
	{#if href}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Callers supply a resolved path. -->
		<a {href} aria-label={label}>
			{@render artwork()}
		</a>
	{:else}
		<g role="img" aria-label={label}>
			{@render artwork()}
		</g>
	{/if}
</g>

<style>
	.hit-area {
		fill: transparent;
	}

	.artwork {
		pointer-events: none;
	}

	.artwork path {
		stroke: #171411;
		stroke-width: 3.5;
		stroke-linejoin: round;
	}

	.artwork .seam {
		fill: none;
		stroke-width: 2.5;
	}

	.face {
		transition: fill 150ms ease;
	}

	.body,
	.seam {
		transition:
			d 150ms ease,
			fill 150ms ease;
	}

	.top {
		transition: transform 150ms ease;
	}

	text {
		fill: var(--keycap-ink);
		font-family: var(--font-sans, sans-serif);
		font-weight: 700;
		text-anchor: middle;
		pointer-events: none;
		user-select: none;
	}

	a {
		cursor: pointer;
	}

	@media (hover: hover) {
		.keycap:hover .artwork {
			--keycap-press: var(--keycap-travel);
			--keycap-highlight: 8%;
		}
	}

	a:is(:active, :focus-visible) .artwork {
		--keycap-press: var(--keycap-travel);
		--keycap-highlight: 8%;
	}

	.artwork .body {
		fill: color-mix(in srgb, var(--keycap-body), #fff var(--keycap-highlight, 0%));
	}

	.artwork .face {
		fill: color-mix(in srgb, var(--keycap-face), #fff var(--keycap-highlight, 0%));
	}

	@media (hover: hover) {
		.keycap:hover :is(.body, .seam) {
			d: var(--pressed-shape);
		}
	}

	a:is(:active, :focus-visible) :is(.body, .seam) {
		d: var(--pressed-shape);
	}

	.top {
		transform: translateY(var(--keycap-press, 0px));
	}

	a:focus-visible {
		outline: none;
		box-shadow: none;
	}

	a:focus-visible .face {
		stroke: var(--keycap-ink);
		stroke-width: 6;
	}
</style>
