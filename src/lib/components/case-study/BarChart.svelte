<script lang="ts">
	import Icon from './Icon.svelte';

	let {
		title,
		rows,
		maximum,
		reference
	}: {
		title: string;
		rows: { label: string; value: number; display: string; purple?: boolean }[];
		maximum: number;
		reference?: { value: number; label: string };
	} = $props();
</script>

<figure class="chart">
	<figcaption><Icon name="performance" />{title}</figcaption>
	<ul>
		{#each rows as { label, value, display, purple } (label)}
			<li>
				<div class="value"><span>{label}</span><strong>{display}</strong></div>
				<div class="track" aria-hidden="true">
					<span class="bar" class:purple style:width={`${(100 * value) / maximum}%`}></span>
					{#if reference}
						<span class="reference" style:left={`${(100 * reference.value) / maximum}%`}></span>
					{/if}
				</div>
			</li>
		{/each}
	</ul>
	{#if reference}<p class="legend"><span aria-hidden="true"></span>{reference.label}</p>{/if}
</figure>

<style>
	.chart {
		margin: 0;
		min-width: 0;
		padding: clamp(0.7rem, 2.2vw, 1.25rem);
		border: 2px solid var(--line);
		box-shadow: var(--tile-shadow);
		border-radius: 1rem;
		background: var(--chart-color, #e1efed);
	}
	figcaption {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-weight: 900;
		line-height: 1.3;
	}
	figcaption :global(svg) {
		flex-shrink: 0;
	}
	ul {
		list-style: none;
		padding: 0;
		margin: 1rem 0 0;
	}
	li + li {
		margin-top: 0.8rem;
	}
	.value {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.2rem 0.8rem;
		font-size: 0.94rem;
	}
	.value strong {
		font-variant-numeric: tabular-nums;
	}
	.track {
		position: relative;
		height: 0.7rem;
		margin-top: 0.32rem;
		border-radius: 0.25rem;
		background: #fffaf3;
	}
	.bar {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: var(--bar-color, #117968);
	}
	.purple {
		background: #744caf;
	}
	.reference {
		position: absolute;
		top: -0.15rem;
		bottom: -0.15rem;
		border-left: 2px dashed #332343;
		transform: translateX(-1px);
	}
	.legend {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin: 0.85rem 0 0;
		font-size: 0.85rem;
		color: var(--text-secondary);
		line-height: 1.65;
	}
	.legend span {
		height: 1em;
		border-left: 2px dashed #332343;
	}
</style>
