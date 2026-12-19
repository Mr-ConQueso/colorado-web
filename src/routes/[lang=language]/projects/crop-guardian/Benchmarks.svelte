<script lang="ts">
	import BarChart from '$lib/components/case-study/BarChart.svelte';
	import type { Language } from '$lib/i18n/languages';
	import { translations } from './copy';

	let { language }: { language: Language } = $props();

	const copy = $derived(translations[language].performance);
	const locale = $derived(language === 'es' ? 'es-ES' : 'en-GB');
	const milliseconds = $derived(
		new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
	);

	// Four-second samples from the supplied Linux profiling report.
	const measurements = [
		{ arena: 'farm', sample: 1, frames: 240, p50: 16.67, p95: 16.67, p99: 16.69, gc: 180 },
		{ arena: 'farm', sample: 2, frames: 240, p50: 16.67, p95: 16.68, p99: 16.7, gc: 182 },
		{ arena: 'farm', sample: 3, frames: 235, p50: 16.67, p95: 18.28, p99: 30.24, gc: 182 },
		{ arena: 'infested', sample: 1, frames: 240, p50: 16.67, p95: 16.68, p99: 17.07, gc: 180 },
		{ arena: 'infested', sample: 2, frames: 239, p50: 16.67, p95: 17.02, p99: 20.44, gc: 182 },
		{ arena: 'infested', sample: 3, frames: 240, p50: 16.67, p95: 16.68, p99: 16.98, gc: 182 }
	] as const;

	const timing = $derived(
		measurements.map((row) => ({
			label: `${copy[row.arena]} · ${copy.sample} ${row.sample}`,
			value: row.p99,
			display: `${milliseconds.format(row.p99)} ms`,
			purple: row.arena === 'infested'
		}))
	);
	const reuse = $derived([
		{ label: copy.farm, value: 192, display: '192' },
		{ label: copy.infested, value: 194, display: '194', purple: true }
	]);
</script>

<div class="bento results">
	<div class="wide">
		<BarChart
			title={copy.timingChart}
			rows={timing}
			maximum={34}
			reference={{ value: 16.67, label: copy.reference }}
		/>
	</div>
	<div class="narrow">
		<BarChart title={copy.reuseChart} rows={reuse} maximum={200} />
		<p>{copy.reuseNote}</p>
	</div>
</div>

<div class="table-wrap">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="table-scroll" role="region" aria-label={copy.table} tabindex="0">
		<table>
			<caption>{copy.table}</caption>
			<thead>
				<tr>
					<th scope="col">{copy.arena}</th>
					<th scope="col">{copy.frames}</th>
					<th scope="col">p50 (ms)</th>
					<th scope="col">p95 (ms)</th>
					<th scope="col">p99 (ms)</th>
					<th scope="col">{copy.gc}</th>
				</tr>
			</thead>
			<tbody>
				{#each measurements as row (`${row.arena}-${row.sample}`)}
					<tr>
						<th scope="row">{copy[row.arena]}<small>{copy.sample} {row.sample}</small></th>
						<td>{row.frames}</td>
						<td>{milliseconds.format(row.p50)}</td>
						<td>{milliseconds.format(row.p95)}</td>
						<td>{milliseconds.format(row.p99)}</td>
						<td>{row.gc}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="table-note">{copy.sampleNote}</p>
</div>

<p>{copy.timingNote}</p>

<style>
	.results {
		align-items: start;
		--bar-color: #326d4a;
	}
	.narrow {
		--chart-color: var(--lilac);
	}
	.table-wrap {
		padding: clamp(0.7rem, 2.2vw, 1.25rem);
		border: 2px solid var(--line);
		box-shadow: var(--tile-shadow);
		border-radius: 1rem;
		background: var(--butter);
	}
	.table-scroll {
		overflow-x: auto;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}
	caption {
		padding-bottom: 0.65rem;
		text-align: left;
		font-weight: 900;
		line-height: 1.3;
	}
	th,
	td {
		padding: 0.6rem 0.45rem;
		border-bottom: 1px solid #d6cba3;
		text-align: right;
	}
	th:first-child {
		text-align: left;
	}
	th small {
		display: block;
		margin-top: 0.25rem;
		color: var(--text-secondary);
		font-weight: 400;
	}
	p {
		max-width: 74ch;
		color: var(--text-secondary);
		line-height: 1.65;
	}
	.table-note {
		margin: 0.8rem 0 0;
		font-size: 0.875rem;
	}
	@media (max-width: 600px) {
		th,
		td {
			padding: 0.45rem 0.25rem;
			font-size: 0.82rem;
		}
	}
</style>
