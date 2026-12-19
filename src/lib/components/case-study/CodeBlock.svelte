<script lang="ts">
	import Icon from './Icon.svelte';

	let { title, code, language }: { title: string; code: string; language: 'C#' | 'HLSL' } =
		$props();

	const keywords = new Set([
		'public',
		'void',
		'bool',
		'if',
		'else',
		'true',
		'false',
		'null',
		'static',
		'return',
		'using',
		'int',
		'float',
		'float2',
		'float3',
		'float4',
		'var'
	]);
	const tokens = $derived(
		[
			...code.matchAll(/\/\/[^\n]*|\b\d+(?:\.\d+)?f?\b|\b[A-Za-z_]\w*\b|[^A-Za-z_\d/]+|[\s\S]/g)
		].map(({ 0: text, index }) => ({
			text,
			index,
			kind: text.startsWith('//')
				? 'comment'
				: keywords.has(text)
					? 'keyword'
					: /^\d/.test(text)
						? 'number'
						: /^\w/.test(text) && code[index + text.length] === '('
							? 'function'
							: /^\w/.test(text)
								? 'identifier'
								: ''
		}))
	);
</script>

<figure>
	<figcaption><Icon name="code" /><strong>{title}</strong><span>{language}</span></figcaption>
	<pre><code
			>{#each tokens as token (token.index)}<span class={token.kind}>{token.text}</span
				>{/each}</code
		></pre>
</figure>

<style>
	figure {
		margin: 0;
		border: 2px solid #222;
		border-radius: 1rem;
		background: #1e1e1e;
		color: #d4d4d4;
		box-shadow: var(--tile-shadow);
	}
	figcaption {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.8rem 1rem;
		border-radius: 0.85rem 0.85rem 0 0;
		background: #2d2d30;
		color: #e4e4e4;
	}
	figcaption span {
		margin-inline-start: auto;
		font-size: 0.75rem;
		color: #ddd;
	}
	pre {
		margin: 0;
		padding: 0.9rem 1rem 1.15rem;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
		font:
			0.85rem/1.65 Consolas,
			'Liberation Mono',
			monospace;
		tab-size: 4;
	}
	.comment {
		color: #82a96f;
	}
	.keyword {
		color: #86baf0;
	}
	.number {
		color: #b5cea8;
	}
	.function {
		color: #dcdcaa;
	}
	.identifier {
		color: #9cdcfe;
	}
</style>
