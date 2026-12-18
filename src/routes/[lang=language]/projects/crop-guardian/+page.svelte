<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';
	import { translations } from './copy';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/generic/Button.svelte';

	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(translations[language]);
	const screenshots = [
		'original-arena-combat',
		'infested-field-hive-lord',
		'weapon-shop-upgrade',
		'campaign-clear',
		'endless-results',
		'touch-layout-emulated'
	];
	const screenshotPath = '/images/projects/crop-guardian/captures';
	const reel = $derived({
		kind: 'video' as const,
		src: '/videos/crop-guardian-reel.mp4',
		captions: {
			src: `/videos/crop-guardian-reel.${language}.vtt`,
			language,
			label: language === 'es' ? 'Español' : 'English'
		}
	});

	const defeatCode = `public void KillSelf()
{
    if (!_alive) return;
    _alive = false;
    if (_navMeshAgent) _navMeshAgent.enabled = false;
    _onDefeated?.Invoke(_boss);
    _onDefeated = null;
    if (_managedPool != null) _managedPool.Release(this);
    else gameObject.SetActive(false);
}`;

	const purchaseCode = `public bool TryBuy(int weapon)
{
    if (weapon < 0 || weapon >= WeaponCount || weaponTiers[weapon] >= 2)
        return false;

    int price = Price(weapon);
    if (coins < price) return false;

    coins -= price;
    weaponTiers[weapon]++;
    return true;
}`;
</script>

<Seo
	title="Crop Guardian | Nacho Colorado"
	description={copy.description}
	image="/images/social/crop-guardian-social.jpg"
	imageAlt={copy.imageAlt}
/>

<div class="project-page">
	<div class="project-header container">
		<div class="tags">
			<span class="tag">Unity</span>
			<span class="tag">C#</span>
			<span class="tag">{copy.soloTag}</span>
		</div>
		<h1>Crop Guardian</h1>
		<p class="lead">{copy.lead}</p>
	</div>

	<ProjectMedia
		hero
		media={reel}
		poster={`${screenshotPath}/original-arena-combat.webp`}
		label={copy.videoLabel}
		caption={copy.videoCaption}
	/>

	<article class="container project-content">
		<div class="sidebar">
			<div class="meta-block">
				<h2>{copy.role}</h2>
				<p>{copy.roleValue}</p>
			</div>
			<div class="meta-block">
				<h2>{copy.art}</h2>
				<p>{copy.artists}</p>
			</div>
			<div class="meta-block mt-4">
				<Button
					href="https://pro-historic.itch.io/crop-guardian"
					target="_blank"
					rel="noopener noreferrer"
					variant="primary"
					text={copy.play}
					iconType="arrow-up-right"
				/>
			</div>
		</div>

		<div class="main-content">
			<h2>{copy.overviewTitle}</h2>
			<p>{copy.overview}</p>

			<h2>{copy.wavesTitle}</h2>
			<p>{copy.waves}</p>
			<ol class="flow" aria-label={copy.wavesTitle}>
				{#each copy.waveFlow as step (step)}
					<li>{step}</li>
				{/each}
			</ol>
			<p>{copy.pooling}</p>
			<details>
				<summary>{copy.enemyCode}</summary>
				<pre><code>{defeatCode}</code></pre>
			</details>

			<h2>{copy.progressionTitle}</h2>
			<p>{copy.progression}</p>
			<ol class="flow" aria-label={copy.progressionTitle}>
				{#each copy.rewardFlow as step (step)}
					<li>{step}</li>
				{/each}
			</ol>
			<details>
				<summary>{copy.rewardCode}</summary>
				<pre><code>{purchaseCode}</code></pre>
			</details>

			<div class="screenshots">
				{#each screenshots as screenshot, i (screenshot)}
					<ProjectMedia
						media={{ kind: 'image', src: `${screenshotPath}/${screenshot}.webp` }}
						label={copy.captures[i]}
						caption={copy.captures[i]}
					/>
				{/each}
			</div>

			<h2>{copy.performanceTitle}</h2>
			<p>{copy.performance}</p>

			<h2>{copy.browserTitle}</h2>
			<p>{copy.browser}</p>
			<p>{copy.leaderboard}</p>
			<p>
				<a href="https://docs.unity.com/en-us/leaderboards/features">{copy.cloudLink}</a>
			</p>
		</div>
	</article>
</div>

<style>
	.project-page {
		min-height: calc(100dvh - var(--header-height));
		background-color: var(--bg-primary);
		padding-bottom: 4rem;
	}

	.project-header {
		padding-block: clamp(2.5rem, 8vw, 6rem) 2rem;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
	}

	.tag {
		font-family: var(--font-sans);
		font-size: 0.85rem;
		color: var(--accent-red);
		background: rgba(216, 75, 69, 0.1);
		padding: 0.25rem 0.6rem;
		border-radius: 4px;
		text-transform: uppercase;
		font-weight: 800;
	}

	.project-header h1 {
		font-family: var(--font-rounded);
		font-size: clamp(2.5rem, 5vw, 4rem);
		font-weight: 900;
		color: var(--text-primary);
		margin: 0 0 0.5rem 0;
		letter-spacing: -1px;
	}

	.lead {
		font-size: 1.5rem;
		color: var(--text-secondary);
		margin: 0;
	}

	.project-content {
		display: grid;
		grid-template-columns: 250px minmax(0, 1fr);
		gap: 4rem;
		align-items: start;
	}

	.meta-block {
		margin-bottom: 2rem;
	}

	.meta-block h2 {
		font-family: var(--font-rounded);
		font-size: 0.9rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-secondary);
		margin: 0 0 0.5rem 0;
	}

	.meta-block p {
		font-family: var(--font-sans);
		font-size: 1.05rem;
		color: var(--text-primary);
		margin: 0;
	}

	.mt-4 {
		margin-top: 2rem;
	}

	.main-content {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.main-content h2 {
		font-family: var(--font-rounded);
		font-size: 2rem;
		font-weight: 800;
		color: var(--text-primary);
		margin: 3rem 0 1rem 0;
	}

	.main-content h2:first-child {
		margin-top: 0;
	}

	.main-content p {
		font-family: var(--font-sans);
		font-size: 1.125rem;
		line-height: 1.7;
		color: var(--text-secondary);
		margin: 0 0 1.5rem 0;
	}

	.screenshots {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
		gap: 1rem;
		margin-block: 2rem;
	}

	.screenshots :global(figure) {
		margin: 0;
	}

	.flow {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr));
		gap: 0.75rem;
		padding: 0;
		margin: 1.5rem 0;
	}

	.flow li {
		list-style-position: inside;
		padding: 0.875rem;
		border: 1px solid #d5d1c8;
		border-radius: 0.5rem;
		color: var(--text-primary);
		background: var(--bg-primary);
	}

	.flow li::marker {
		font-weight: 800;
		color: var(--accent-red);
	}

	summary {
		cursor: pointer;
		font-weight: 700;
	}

	pre {
		padding: 1rem;
		border: 1px solid #d5d1c8;
		border-radius: 0.5rem;
		overflow-x: auto;
	}

	@media (max-width: 900px) {
		.project-content {
			grid-template-columns: minmax(0, 1fr);
			gap: 2rem;
		}
	}
</style>
