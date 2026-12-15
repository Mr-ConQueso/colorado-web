<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';
	import { resumePath } from '$lib/i18n/paths';

	import Button from '$lib/components/generic/Button.svelte';

	let { align = 'center' }: { align?: 'left' | 'center' | 'right' } = $props();
	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
</script>

<div class="cta-container align-{align}">
	<Button
		href="#contact"
		variant="primary"
		text={copy.contact}
		iconType="arrow-up-right"
	/>

	<Button
		href={resumePath(language)}
		variant="secondary"
		iconType="arrow-down"
		download
	>
		<span class="full-text">{copy.downloadResume}</span>
		<span class="compact-text">{copy.resume}</span>
	</Button>
</div>

<style>
    .cta-container {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        align-items: center;
        width: 100%;
        box-sizing: border-box;
    }

    .align-left { justify-content: flex-start; align-items: flex-start; }
    .align-center { justify-content: center; align-items: center; }
    .align-right { justify-content: flex-end; align-items: flex-end; }

    .compact-text {
        display: none;
    }

    .full-text {
        display: inline;
    }

    @media (max-height: 800px) {
        .cta-container {
            flex-direction: row;
            flex-wrap: nowrap;
            gap: 0.5rem;
        }

        :global(.cta-container a),
        :global(.cta-container button) {
            flex: 1;
            padding-left: 0.75rem;
            padding-right: 0.75rem;
            white-space: nowrap;
        }

        .full-text {
            display: none;
        }

        .compact-text {
            display: inline;
        }
    }
</style>