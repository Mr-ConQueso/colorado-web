<script module lang="ts">
	export type IconName =
		| 'overview'
		| 'navigation'
		| 'conveyors'
		| 'tilt'
		| 'progression'
		| 'controls'
		| 'performance'
		| 'code'
		| 'video';
</script>

<script lang="ts">
	let { name }: { name: IconName } = $props();
</script>

<svg
	aria-hidden="true"
	width="22"
	height="22"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
>
	{#if name === 'overview'}
		<path d="M12 2.5 21 7.7v8.6l-9 5.2-9-5.2V7.7z M3 7.7l9 5.2 9-5.2 M12 13v8.4" />
	{:else if name === 'navigation'}
		<circle cx="12" cy="12" r="9" /><path d="m15.7 8.3-2 5.4-5.4 2 2-5.4z" />
	{:else if name === 'conveyors'}
		<path d="M5 5h14m-4-3 4 3-4 3M5 19h14m-10-3-4 3 4 3" /><rect
			x="9"
			y="9"
			width="6"
			height="6"
			rx="1"
		/>
	{:else if name === 'tilt'}
		<circle cx="12" cy="12" r="9" /><path d="m6 5 5 7m9-4-9 4m5 7-5-7m-7 4 7-4" />
	{:else if name === 'progression'}
		<path d="M4 10h16v10H4zM7 10V6h10v4m-7 5h4" />
	{:else if name === 'controls'}
		<path
			d="M8 7h8a4 4 0 0 1 4 3l1 5a2.5 2.5 0 0 1-4 2.5L15 16H9l-2 1.5A2.5 2.5 0 0 1 3 15l1-5a4 4 0 0 1 4-3Z M7 12h4m-2-2v4m7-2h.01m2 2h.01"
		/>
	{:else if name === 'performance'}
		<path d="M4 20h16M7 16v-4m5 4V8m5 8V4" />
	{:else if name === 'code'}
		<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16" />
	{:else}
		<rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3z" />
	{/if}
</svg>
