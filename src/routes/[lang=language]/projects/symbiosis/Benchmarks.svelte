<script lang="ts">
	import type { Language } from '$lib/i18n/languages';
	import { translations } from './copy';
	import BarChart from '$lib/components/case-study/BarChart.svelte';

	let { language }: { language: Language } = $props();

	const copy = $derived(translations[language].performance);
	const locale = $derived(language === 'es' ? 'es-ES' : 'en-GB');
	const milliseconds = $derived(
		new Intl.NumberFormat(locale, {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		})
	);
	const counts = $derived(new Intl.NumberFormat(locale));
	const frameBudget = 16.67;

	// Pooled release-player results from the supplied measurement report.
	const measurements = [
		{ name: 'open', revision: '2d9329c', agents: 2000, median: 1.76, p95: 2.32, p99: 2.83 },
		{ name: 'barrier', revision: '2d9329c', agents: 2000, median: 1.77, p95: 2.37, p99: 2.97 },
		{ name: 'open', revision: '2d9329c', agents: 4000, median: 2.81, p95: 3.8, p99: 4.83 },
		{ name: 'barrier', revision: '2d9329c', agents: 4000, median: 3.14, p95: 4.13, p99: 5.02 }
	] as const;

	const scaling = $derived(
		measurements.map((row) => ({
			label: `${copy[row.name]} · ${counts.format(row.agents)} ${copy.agents.toLowerCase()}`,
			value: row.p99,
			display: milliseconds.format(row.p99) + ' ms',
			purple: row.name === 'barrier'
		}))
	);

	const triangles = $derived([
		{ label: copy.fullDetail, value: 1554337, display: counts.format(1554337) },
		{ label: copy.overview, value: 974689, display: counts.format(974689) }
	]);
</script>

<div class="results">
	<BarChart
		title={copy.scaleChart}
		rows={scaling}
		maximum={18}
		reference={{ value: frameBudget, label: copy.budget }}
	/>
	<div class="table-wrap">
		<table>
			<caption>{copy.table}</caption>
			<thead>
				<tr>
					<th scope="col">{copy.workload}</th>
					<th scope="col">{copy.agents}</th>
					<th scope="col">{copy.median}</th>
					<th scope="col">p95</th>
					<th scope="col">p99</th>
				</tr>
			</thead>
			<tbody>
				{#each measurements as row (`${row.name}-${row.agents}`)}
					<tr>
						<th scope="row">{copy[row.name]}<small><code>{row.revision}</code></small></th>
						<td>{counts.format(row.agents)}</td>
						<td>{milliseconds.format(row.median)}</td>
						<td>{milliseconds.format(row.p95)}</td>
						<td>{milliseconds.format(row.p99)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<p class="table-note">{copy.percentileNote}</p>
	</div>
</div>

<p>{copy.interpretation}</p>
<p>{copy.profiling}</p>

<div class="conveyor-result">
	<BarChart title={copy.conveyorChart} rows={triangles} maximum={1600000} />
	<p>{copy.conveyor}</p>
</div>

<p>{copy.focusMeasurement}</p>

<style>
	.results,
	.conveyor-result {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: 1rem;
		align-items: start;
		margin-block: 1.5rem;
	}
	.table-wrap {
		margin: 0;
		min-width: 0;
		padding: clamp(0.7rem, 2.2vw, 1.25rem);
		border: 2px solid #272322;
		box-shadow: var(--tile-shadow);
		border-radius: 1rem;
		background: #f6e8b3;
	}
	caption {
		font-weight: 900;
		line-height: 1.3;
	}
	.conveyor-result {
		--chart-color: #eadcf6;
	}
	table {
		width: 100%;
		font-variant-numeric: tabular-nums;
		border-collapse: collapse;
	}
	caption {
		text-align: left;
		padding-bottom: 0.65rem;
	}
	th,
	td {
		padding: 0.6rem 0.45rem;
		border-bottom: 1px solid #e4dfe8;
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
	.table-note {
		margin: 0.8rem 0 0;
		font-size: 0.875rem;
	}
	p {
		max-width: 74ch;
		color: var(--text-secondary);
		line-height: 1.65;
	}
	.conveyor-result p {
		margin: 0;
		align-self: center;
	}
	@media (max-width: 880px) {
		.results,
		.conveyor-result {
			grid-template-columns: minmax(0, 1fr);
		}
		th,
		td {
			padding: 0.45rem 0.22rem;
			font-size: 0.8rem;
		}
		thead th {
			overflow-wrap: anywhere;
		}
	}
</style>
