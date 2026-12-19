<script lang="ts">
	import '$lib/components/case-study/case-study.css';
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import { languageFromPath } from '$lib/i18n/languages';
	import Button from '$lib/components/generic/Button.svelte';
	import Clip from '$lib/components/case-study/Clip.svelte';
	import CodeBlock from '$lib/components/case-study/CodeBlock.svelte';
	import Diagram from '$lib/components/case-study/Diagram.svelte';
	import Icon, { type IconName } from '$lib/components/case-study/Icon.svelte';
	import Benchmarks from './Benchmarks.svelte';
	import { translations } from './copy';

	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(translations[language]);
	const images = '/images/projects/crop-guardian';
	const captures = `${images}/captures`;
	const loops = '/videos/crop-guardian/loops';
	const reel = '/videos/crop-guardian-reel';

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
	imageAlt={copy.shareAlt}
/>

{#snippet still(
	name: string,
	details: { title: string; alt: string; caption: string },
	width = 1440,
	height = 1080
)}
	<figure class="still">
		<!-- eslint-disable svelte/no-navigation-without-resolve -- The link opens the original static image. -->
		<a
			class="figure-link"
			href={`${captures}/${name}.png`}
			aria-label={`${copy.media.openImage} · ${details.title}`}
		>
			<img
				src={`${captures}/${name}.webp`}
				alt={details.alt}
				{width}
				{height}
				loading="lazy"
				decoding="async"
			/>
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
		<figcaption><strong>{details.title}</strong><span>{details.caption}</span></figcaption>
	</figure>
{/snippet}

{#snippet loopClip(
	name: 'original-field' | 'hive-lord' | 'weapon-upgrade',
	poster: string,
	details: { title: string; caption: string }
)}
	<Clip
		{...details}
		poster={`${captures}/${poster}.webp`}
		sources={[{ src: `${loops}/${name}.mp4`, type: 'video/mp4' }]}
		loop
		related={[
			{
				href: `${loops}/${name}.gif`,
				label: copy.media.openGif,
				ariaLabel: `${copy.media.openGif} · ${details.title}`
			},
			{
				href: `${captures}/${poster}.png`,
				label: copy.media.openImage,
				ariaLabel: `${copy.media.openImage} · ${details.title}`
			}
		]}
	/>
{/snippet}

{#snippet systemDiagram(
	name: 'waves' | 'progression',
	details: { title: string; caption: string; alt: string }
)}
	<Diagram title={details.title} caption={details.caption}>
		<img
			src={`${images}/diagrams/${name}-${language}.svg`}
			alt={details.alt}
			width="480"
			height={name === 'waves' ? 534 : 514}
			loading="lazy"
			decoding="async"
		/>
	</Diagram>
{/snippet}

{#snippet heading(icon: IconName, title: string)}
	<h2 class="section-heading"><span class="section-icon"><Icon name={icon} /></span>{title}</h2>
{/snippet}

{#snippet jump(icon: IconName, href: `#${string}`, label: string)}
	<Button {href} variant="drop" iconType="none" bgColor="var(--jump-color)" shadowColor="#272322">
		<span class="jump-label"><Icon name={icon} />{label}</span>
	</Button>
{/snippet}

<article class="container case-study crop-guardian">
	<header class="project-header">
		<div class="project-intro">
			<p class="context">{copy.project}</p>
			<h1>Crop Guardian</h1>
			<p class="lead">{copy.lead}</p>
			<ul class="tags" aria-label={copy.technologies}>
				{#each ['Unity 6.3', 'C#', 'WebGL'] as tag (tag)}
					<li>{tag}</li>
				{/each}
			</ul>
		</div>
		<dl class="facts">
			<div>
				<dt>{copy.role}</dt>
				<dd>{copy.roleValue}</dd>
			</div>
			<div>
				<dt>{copy.art}</dt>
				<dd>{copy.artists}</dd>
			</div>
			<div>
				<dt>{copy.platform}</dt>
				<dd><a href="https://pro-historic.itch.io/crop-guardian">{copy.play}</a></dd>
			</div>
		</dl>
	</header>

	<nav class="contents" aria-label={copy.toc}>
		{@render jump('overview', '#overview', copy.overview.shortTitle)}
		{@render jump('navigation', '#waves', copy.waves.shortTitle)}
		{@render jump('progression', '#progression', copy.progression.shortTitle)}
		{@render jump('controls', '#browser', copy.browser.shortTitle)}
		{@render jump('performance', '#performance', copy.performance.shortTitle)}
	</nav>

	<Clip
		{...copy.media.reel}
		poster={`${captures}/reel-poster.webp`}
		sources={[{ src: reel + '.mp4', type: 'video/mp4' }]}
		tracks={[
			{ src: reel + '.en.vtt', language: 'en', label: 'English', default: language === 'en' },
			{ src: reel + '.es.vtt', language: 'es', label: 'Español', default: language === 'es' }
		]}
	/>

	<section id="overview">
		{@render heading('overview', copy.overview.title)}
		<p>{copy.overview.context}</p>
		<div class="contribution">
			<h3>{copy.overview.contributionTitle}</h3>
			<p>{copy.overview.contribution}</p>
		</div>
	</section>

	<section id="waves">
		{@render heading('navigation', copy.waves.title)}
		<p>{copy.waves.campaign}</p>
		<p>{copy.waves.navigation}</p>
		<p>{copy.waves.defeat}</p>

		<div class="bento">
			<div class="narrow">
				{@render systemDiagram('waves', copy.waves.diagram)}
			</div>
			<div class="wide">
				<CodeBlock title={copy.waves.codeTitle} code={defeatCode} language="C#" />
			</div>
			<div class="equal">
				{@render loopClip('original-field', 'original-arena-combat', copy.media.farm)}
			</div>
			<div class="equal">
				{@render loopClip('hive-lord', 'infested-field-hive-lord', copy.media.hive)}
			</div>
		</div>

		<h3>{copy.waves.audioTitle}</h3>
		<p>{copy.waves.audio}</p>
	</section>

	<section id="progression">
		{@render heading('progression', copy.progression.title)}
		<p>{copy.progression.rewards}</p>
		<p>{copy.progression.shop}</p>
		<p>{copy.progression.save}</p>

		<div class="bento">
			<div class="wide stack">
				{@render loopClip('weapon-upgrade', 'weapon-shop-upgrade', copy.media.upgrade)}
				<CodeBlock title={copy.progression.codeTitle} code={purchaseCode} language="C#" />
			</div>
			<div class="narrow">
				{@render systemDiagram('progression', copy.progression.diagram)}
			</div>
		</div>

		<h3>{copy.progression.resultsTitle}</h3>
		<div class="bento result-stills">
			<div class="equal">{@render still('campaign-clear', copy.media.campaign)}</div>
			<div class="equal">{@render still('endless-results', copy.media.endless)}</div>
		</div>
	</section>

	<section id="browser">
		{@render heading('controls', copy.browser.title)}
		<p>{copy.browser.controls}</p>

		<div class="bento">
			<div class="wide">{@render still('touch-layout-emulated', copy.media.touch, 860, 393)}</div>
			<div class="narrow browser-evidence">
				<p>{copy.browser.verification}</p>
				<h3>{copy.browser.leaderboardTitle}</h3>
				<p>{copy.browser.leaderboard}</p>
			</div>
		</div>
	</section>

	<section id="performance">
		{@render heading('performance', copy.performance.title)}
		<p>{copy.performance.method}</p>
		<Benchmarks {language} />
	</section>
</article>

<style>
	.crop-guardian {
		--accent: #825016;
		--clip-color: var(--butter);
		--clip-stage: #191826;
	}
	.facts {
		--mint: #f6e8b3;
	}
	#waves {
		--clip-color: var(--lilac);
	}
	#progression {
		--section-tint: var(--mint);
		--clip-color: var(--mint);
	}
	#browser {
		--section-tint: var(--peach);
		--still-color: var(--peach);
	}
	#waves .bento,
	#progression .bento {
		--clip-ratio: 4 / 3;
	}
	.result-stills > div:first-child {
		--still-color: var(--butter);
	}
	.result-stills > div:last-child {
		--still-color: var(--lilac);
	}
	.browser-evidence p {
		margin: 0;
		color: var(--text-secondary);
		line-height: 1.65;
	}
</style>
