<!-- src/lib/analytics/AnalyticsPreference.svelte -->
<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { siteCopy } from '$lib/i18n/site-copy';

	import { onMount } from 'svelte';
	import { analyticsConfigured, analyticsCookie, hasAnalyticsOptedOut, hasDoNotTrack } from './preference';

	let optedOut = $state(false);
	let ready = $state(false);
	let doNotTrack = $state(false);
	let saveFailed = $state(false);

	function savePreference(optOut: boolean): void {
		const secure =
			window.location.protocol === 'https:' ? '; Secure' : '';

		if (optOut) {
			document.cookie =
				`${analyticsCookie}=1; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
		} else {
			document.cookie =
				`${analyticsCookie}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
		}

		optedOut = hasAnalyticsOptedOut();

		saveFailed = optedOut !== optOut;
		if (!saveFailed) window.location.reload();
	}

	function optOut(): void {
		savePreference(true);
	}

	function optIn(): void {
		savePreference(false);
	}

	onMount(() => {
		optedOut = hasAnalyticsOptedOut();
		doNotTrack = hasDoNotTrack();
		ready = true;
	});
	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(siteCopy[language]);
</script>

<section class="analytics-preference" aria-labelledby="analytics-preference-title">
	<div class="preference-header">
		<h2 id="analytics-preference-title">{copy.analytics}</h2>
		{#if ready}
			{@const disabled = !analyticsConfigured || doNotTrack || optedOut}
			<span class="status-badge {disabled ? 'opted-out' : 'active'}">
				{disabled ? copy.optedOut : copy.analyticsActive}
			</span>
		{/if}
	</div>

	<p>
		{copy.analyticsDetails}
	</p>

	{#if ready && analyticsConfigured && !doNotTrack}
		<div class="actions">
			{#if optedOut}
				<button class="btn-primary" type="button" onclick={optIn}>
					{copy.allowAnalytics}
				</button>
			{:else}
				<button class="btn-secondary" type="button" onclick={optOut}>
					{copy.optOutAnalytics}
				</button>
			{/if}
		</div>
	{/if}
	{#if saveFailed}
		<p role="status">{language === 'es' ? 'El navegador no permitió guardar la preferencia.' : 'The browser blocked saving this preference.'}</p>
	{/if}
</section>

<style>
    .analytics-preference {
        background: #fafafc;
        border: 1px solid rgba(0, 0, 0, 0.08);
        border-radius: 16px;
        padding: 2.5rem;
        margin-top: 4rem;
    }

    .preference-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
        flex-wrap: wrap;
        gap: 1rem;
    }

    .analytics-preference h2 {
        font-family: var(--font-sans);
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-primary);
        margin: 0;
    }

    .analytics-preference p {
        font-size: 1.05rem;
        line-height: 1.7;
        color: #4a4d55;
        margin: 0 0 2rem 0;
    }

    .status-badge {
        padding: 8px 14px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 800;
        text-transform: uppercase;
        white-space: nowrap;
    }

    .status-badge.active {
        background: #e8f7f0;
        color: #096f53;
        border: 1px solid #a2f3dc;
    }

    .status-badge.opted-out {
        background: #f5f3ee;
        color: var(--text-secondary);
        border: 1px solid rgba(0, 0, 0, 0.1);
    }

    .actions {
        display: flex;
        gap: 1rem;
    }

    button {
        font-family: var(--font-sans);
        font-size: 0.95rem;
        font-weight: 800;
        padding: 14px 28px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s ease;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .btn-primary {
        background: var(--text-primary, #1a1a1a);
        color: #ffffff;
        border: none;
    }

    .btn-primary:hover {
        opacity: 0.9;
        transform: translateY(-2px);
    }

    .btn-secondary {
        background: transparent;
        color: var(--text-primary, #1a1a1a);
        border: 2px solid var(--text-primary, #1a1a1a);
    }

    .btn-secondary:hover {
        background: rgba(0, 0, 0, 0.03);
        transform: translateY(-2px);
    }

    @media (max-width: 600px) {
        .analytics-preference {
            padding: 2rem;
        }

        .preference-header {
            flex-direction: column;
            align-items: flex-start;
        }

        button {
            width: 100%;
        }
    }
</style>