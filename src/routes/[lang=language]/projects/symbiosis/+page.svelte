<script lang="ts">
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import { languageFromPath } from '$lib/i18n/languages';
	import Benchmarks from './Benchmarks.svelte';
	import Clip from './Clip.svelte';
	import { translations } from './copy';
	import { clips, symbiosisImages } from './media';
	import Button from '$lib/components/generic/Button.svelte';
	import CodeBlock from './CodeBlock.svelte';
	import Diagram from './Diagram.svelte';
	import Icon, { type IconName } from './Icon.svelte';

	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(translations[language]);

	// Illustrative excerpts of the algorithms described in the case study.
	const navigationCode = `using Unity.Mathematics;
using static Unity.Mathematics.math;

static float2 Steer(
    float3 bottomLeft, float3 bottomRight,
    float3 topLeft, float3 topRight,
    float2 uv, float decay, float speed,
    float sway, float2 separation)
{
    var bottom = lerp(bottomLeft, bottomRight, uv.x);
    var top = lerp(topLeft, topRight, uv.x);
    var field = lerp(bottom, top, uv.y);

    var heading = normalizesafe(field.xy);
    var lateral = new float2(-heading.y, heading.x);
    var pace = speed * (1f - saturate(field.z * decay));
    return (heading + lateral * sway) * pace + separation;
}`;
	const conveyorCode = `using System;

static (int Stored, int InTransit) CountCargo(
    double elapsedSeconds, double pickupInterval,
    int sourceStock, int capacity, int travelTicks)
{
    var pickups = (int)Math.Floor(elapsedSeconds / pickupInterval) + 1;
    var limit = Math.Min(sourceStock, capacity);
    var admitted = Math.Min(pickups, limit);
    var stored = Math.Clamp(pickups - travelTicks, 0, limit);
    return (stored, admitted - stored);
}`;
	const tiltCode = `float BlurRadius(float2 pixel, float2 center,
    float2 normal, float halfWidth, float transition, float maxRadius)
{
    float distance = abs(dot(pixel - center, normal));
    return smoothstep(0.0, transition, distance - halfWidth) * maxRadius;
}

float4 Composite(float4 sharp, float4 blurred, float mask)
{
    return float4(lerp(sharp.rgb, blurred.rgb, mask), sharp.a);
}`;

	const navigationReferences = [
		'https://howtorts.github.io/2014/01/04/basic-flow-fields.html',
		'https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter23_Crowd_Pathfinding_and_Steering_Using_Flow_Field_Tiles.pdf',
		'https://github.com/meshula/OpenSteer/blob/master/include/OpenSteer/SteerLibrary.h'
	];
	const tiltReferences = [
		'https://www.cambridgeincolour.com/tutorials/tilt-shift-lenses2.htm',
		'https://docs.unity.com/en-us/engine/6000.3/manual/render-pipelines/universal-render-pipeline/customizing-urp/render-graph/blit'
	];
</script>

<Seo
	title="Symbiosis | Nacho Colorado"
	description={copy.description}
	image="/images/social/symbiosis-social.jpg"
	imageAlt={copy.shareAlt}
/>

{#snippet still(
	name: string,
	details: { title: string; alt: string; caption?: string },
	width = 1920,
	height = 1080
)}
	{@const image = `${symbiosisImages}/stills/${name}`}
	<figure class="still">
		<!-- eslint-disable svelte/no-navigation-without-resolve -- The link opens the original static image. -->
		<a
			class="figure-link"
			href={image + '.png'}
			aria-label={`${copy.media.openImage} · ${details.title}`}
		>
			<img
				src={image + '.webp'}
				alt={details.alt}
				{width}
				{height}
				loading="lazy"
				decoding="async"
			/>
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
		<figcaption>
			<strong>{details.title}</strong>{#if details.caption}<span>{details.caption}</span>{/if}
		</figcaption>
	</figure>
{/snippet}

{#snippet heading(icon: IconName, title: string)}
	<h2 class="section-heading"><span class="section-icon"><Icon name={icon} /></span>{title}</h2>
{/snippet}

{#snippet jump(icon: IconName, href: `#${string}`, label: string)}
	<Button {href} variant="drop" iconType="none" bgColor="var(--jump-color)" shadowColor="#272322">
		<span class="jump-label"><Icon name={icon} />{label}</span>
	</Button>
{/snippet}

<article class="container case-study">
	<header class="project-header">
		<div class="project-intro">
			<p class="context">{copy.project}</p>
			<h1>Symbiosis</h1>
			<p class="lead">{copy.lead}</p>
			<ul class="tags" aria-label={language === 'es' ? 'Tecnologías' : 'Technologies'}>
				{#each ['Unity 6', 'C#', 'ECS', 'Burst', 'URP'] as tag (tag)}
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
				<dt>{copy.team}</dt>
				<dd><a href="https://www.pro-historic.com/">Pro-Historic</a></dd>
			</div>
			<div>
				<dt>{copy.production}</dt>
				<dd>{copy.productionValue}</dd>
			</div>
		</dl>
	</header>

	<nav class="contents" aria-label={copy.toc}>
		{@render jump('overview', '#overview', copy.overview.shortTitle)}
		{@render jump('navigation', '#navigation', copy.navigation.shortTitle)}
		{@render jump('conveyors', '#conveyors', copy.conveyor.shortTitle)}
		{@render jump('tilt', '#tilt-shift', copy.tilt.shortTitle)}
		{@render jump('performance', '#performance', copy.performance.shortTitle)}
	</nav>

	<div class="hero-clip">
		<Clip clip={clips.navigation} {...copy.media.hero} />
	</div>

	<section id="overview">
		{@render heading('overview', copy.overview.title)}
		<p>{copy.overview.context}</p>
		<div class="contribution">
			<h3>{copy.overview.contributionTitle}</h3>
			<p>{copy.overview.contribution}</p>
		</div>
	</section>

	<section id="navigation">
		{@render heading('navigation', copy.navigation.title)}
		<p>{copy.navigation.intro}</p>
		<p>{copy.navigation.routing}</p>
		<p>{copy.navigation.steering}</p>

		<div class="bento navigation-bento">
			<div class="narrow">
				<Diagram name="navigation" {language} {...copy.navigation.diagram} />
			</div>
			<div class="wide">
				<CodeBlock title={copy.navigation.codeTitle} code={navigationCode} language="C#" />
			</div>
			<div class="wide"><Clip clip={clips.closeup} {...copy.media.closeup} /></div>
			<div class="narrow stack">
				{@render still('navigation-field', copy.media.field)}
				<Clip clip={clips.barrier} {...copy.media.obstacles} />
			</div>
		</div>

		<h3>{copy.navigation.workTitle}</h3>
		<p>{copy.navigation.work}</p>
		<p>{copy.navigation.rendering}</p>
		<p>{copy.navigation.batching}</p>
		<p>{copy.navigation.referencesIntro}</p>
		<ul class="reference-links">
			{#each navigationReferences as url, index (url)}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Technical references are external. -->
				<li><a href={url}>{copy.navigation.references[index]}</a></li>
			{/each}
		</ul>
	</section>

	<section id="conveyors">
		{@render heading('conveyors', copy.conveyor.title)}
		<p>{copy.conveyor.intro}</p>
		<p>{copy.conveyor.route}</p>
		<p>{copy.conveyor.accounting}</p>
		<p>{copy.conveyor.presentation}</p>

		<div class="bento conveyor-bento">
			<div class="wide stack">
				<Clip clip={clips.conveyor} {...copy.media.conveyor} />
				<CodeBlock title={copy.conveyor.codeTitle} code={conveyorCode} language="C#" />
			</div>
			<div class="narrow"><Diagram name="conveyor" {language} {...copy.conveyor.diagram} /></div>
		</div>

		<div class="zoom-panel">
			<h3 id="conveyor-frames">{copy.conveyor.frameTitle}</h3>
			<ol class="zoom-sequence" aria-labelledby="conveyor-frames">
				<li>{@render still('conveyor-detailed', copy.media.detailed)}</li>
				<li>{@render still('conveyor-aggregate', copy.media.aggregate)}</li>
				<li>{@render still('conveyor-restored', copy.media.restored)}</li>
			</ol>
		</div>
	</section>

	<section id="tilt-shift">
		{@render heading('tilt', copy.tilt.title)}
		<p>{copy.tilt.intro}</p>
		<p>{copy.tilt.renderGraph}</p>
		<p>{copy.tilt.composite}</p>

		<h3>{copy.tilt.comparisonTitle}</h3>
		<p>{copy.tilt.comparison}</p>
		<div class="bento tilt-bento">
			<div class="equal">{@render still('tilt-shift-off', copy.media.effectOff)}</div>
			<div class="equal">{@render still('tilt-shift-on', copy.media.effectOn)}</div>
			<div class="narrow"><Diagram name="tilt-shift" {language} {...copy.tilt.diagram} /></div>
			<div class="wide stack">
				<CodeBlock title={copy.tilt.codeTitle} code={tiltCode} language="HLSL" />
				{@render still('tilt-shift-comparison', copy.media.effectCrops, 1456, 710)}
			</div>
		</div>
		<ul class="reference-links">
			{#each tiltReferences as url, index (url)}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Technical references are external. -->
				<li><a href={url}>{copy.tilt.references[index]}</a></li>
			{/each}
		</ul>
	</section>

	<section id="performance">
		{@render heading('performance', copy.performance.title)}
		<p>{copy.performance.method}</p>
		<Benchmarks {language} />
	</section>
</article>

<style>
	:global(html:has(.case-study)) {
		scroll-behavior: auto;
	}

	.case-study {
		--ink: #252023;
		--accent: #71398f;
		--line: #272322;
		--tile-shadow: 0 5px 0 #272322;
		--mint: #d7eee3;
		--lilac: #eadcf6;
		--peach: #f9ded4;
		--butter: #f6e8b3;
		max-width: 1200px;
		padding: clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem) 2rem;
	}
	.project-header {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(15rem, 20rem);
		gap: clamp(1.25rem, 4vw, 3rem);
		align-items: end;
	}
	.context {
		margin: 0 0 0.6rem;
		color: var(--accent);
		font-weight: 900;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		font-size: 0.82rem;
	}
	h1 {
		margin: 0;
		color: var(--ink);
		font: 900 clamp(3rem, 8vw, 6.25rem)/0.97 var(--font-sans);
		letter-spacing: -0.05em;
	}
	.lead {
		max-width: 35ch;
		margin: 1rem 0 0;
		font-size: clamp(1.125rem, 2.8vw, 1.65rem);
		line-height: 1.4;
	}
	.tags,
	.reference-links {
		padding: 0;
		list-style: none;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 1rem 0 0;
	}
	.tags li {
		padding: 0.25rem 0.7rem;
		border: 1px solid var(--ink);
		border-radius: 2rem;
		background: var(--lilac);
		font-weight: 900;
		font-size: 0.85rem;
	}
	.tags li:nth-child(3n + 2) {
		background: var(--mint);
	}
	.tags li:nth-child(3n) {
		background: var(--butter);
	}
	.facts {
		margin: 0;
		padding: 1rem 1.2rem;
		border: 2px solid var(--line);
		border-radius: 1rem;
		background: var(--mint);
		box-shadow: var(--tile-shadow);
	}
	.facts div + div {
		margin-top: 0.75rem;
	}
	dt {
		font-weight: 900;
	}
	dd {
		margin: 0.15rem 0 0;
		color: #383433;
	}

	.contents {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-block: 1.75rem 1.5rem;
		--jump-color: var(--butter);
	}
	.contents :global(a) {
		padding: 0.55rem 0.85rem;
		min-height: 2.75rem;
		text-decoration: none;
	}
	.contents :global(a:nth-child(even)) {
		--jump-color: var(--lilac);
	}
	.contents :global(a:nth-child(3n)) {
		--jump-color: var(--mint);
	}
	.jump-label {
		display: flex;
		align-items: center;
		gap: 0.38rem;
	}
	.jump-label :global(svg) {
		width: 1.05rem;
		height: 1.05rem;
	}

	section {
		--section-tint: var(--lilac);
		margin-top: clamp(2.75rem, 7vw, 5rem);
		padding-top: clamp(1.5rem, 4vw, 2.5rem);
		border-top: 2px solid #ded5ce;
	}
	#overview,
	#performance {
		--section-tint: var(--butter);
	}
	#conveyors {
		--section-tint: var(--mint);
	}
	#tilt-shift {
		--section-tint: var(--peach);
	}
	.section-heading {
		display: flex;
		align-items: flex-start;
		gap: 0.7rem;
		max-width: 32ch;
		margin: 0 0 1rem;
		font-size: clamp(1.65rem, 4vw, 2.9rem);
		line-height: 1.08;
		letter-spacing: -0.025em;
	}
	.section-icon {
		display: grid;
		flex: 0 0 auto;
		place-items: center;
		width: clamp(2rem, 5vw, 2.85rem);
		aspect-ratio: 1;
		background: var(--section-tint);
		border: 2px solid var(--line);
		border-radius: 0.65rem;
		box-shadow: 0 3px 0 var(--line);
		color: var(--ink);
	}
	.section-icon :global(svg) {
		width: 60%;
		height: auto;
	}
	h3 {
		margin: 1.6rem 0 0.6rem;
		font-size: clamp(1.2rem, 2.5vw, 1.45rem);
		line-height: 1.25;
	}
	p {
		max-width: 75ch;
		color: var(--text-secondary);
		line-height: 1.65;
	}
	section > p {
		font-size: clamp(1rem, 1.35vw, 1.1rem);
	}
	a {
		color: #57348a;
		text-underline-offset: 0.22em;
		font-weight: 700;
	}
	.contribution {
		max-width: 77ch;
		padding: 1rem 1.2rem;
		border: 2px solid var(--line);
		border-radius: 0.9rem;
		background: var(--butter);
		box-shadow: var(--tile-shadow);
	}
	.contribution h3 {
		margin-top: 0;
	}
	.contribution p {
		margin-bottom: 0;
		color: #413421;
	}

	.bento {
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		gap: clamp(1rem, 2vw, 1.45rem);
		margin-block: 1.75rem;
		align-items: center;
	}
	.bento > div {
		min-width: 0;
	}
	.wide {
		grid-column: span 7;
	}
	.narrow {
		grid-column: span 5;
	}
	.equal {
		grid-column: span 6;
	}
	.stack {
		display: grid;
		gap: clamp(1rem, 2vw, 1.45rem);
	}
	.navigation-bento {
		--clip-color: var(--lilac);
	}
	.navigation-bento .stack,
	.tilt-bento {
		--still-color: var(--peach);
	}
	.tilt-bento > .equal:nth-child(2) {
		--still-color: var(--lilac);
	}

	.still {
		min-width: 0;
		margin: 0;
		border: 2px solid var(--line);
		border-radius: 1rem;
		background: var(--still-color, white);
		box-shadow: var(--tile-shadow);
	}
	.still img {
		width: 100%;
		height: auto;
		display: block;
		border-radius: 0.85rem 0.85rem 0 0;
	}
	.figure-link {
		display: block;
		border-radius: 0.85rem 0.85rem 0 0;
	}
	.figure-link:focus-visible {
		outline-offset: -4px;
	}
	figcaption {
		padding: 0.75rem 0.95rem;
		line-height: 1.5;
	}
	figcaption strong,
	figcaption span {
		display: block;
	}
	figcaption span {
		margin-top: 0.2rem;
		color: #463c46;
	}

	.zoom-panel {
		padding: clamp(0.85rem, 3vw, 1.8rem);
		border: 2px solid var(--line);
		border-radius: 1.25rem;
		background: var(--mint);
		box-shadow: var(--tile-shadow);
	}
	.zoom-panel h3 {
		margin: 0 0 1rem;
	}
	.zoom-sequence {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.48fr) minmax(0, 1fr);
		align-items: center;
		list-style: none;
		padding: 0;
		margin: 0;
		gap: clamp(1.15rem, 4vw, 2.75rem);
	}
	.zoom-sequence li {
		position: relative;
	}
	.zoom-sequence li:nth-child(2) {
		--still-color: var(--butter);
	}
	.zoom-sequence li:not(:last-child)::after {
		content: '';
		position: absolute;
		top: 50%;
		left: calc(100% + clamp(0.3rem, 1.4vw, 1rem));
		width: clamp(0.45rem, 1.25vw, 0.65rem);
		aspect-ratio: 1;
		border: solid #316350;
		border-width: 2px 2px 0 0;
		transform: translateY(-50%) rotate(45deg);
	}
	.reference-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.3rem;
		line-height: 1.55;
	}
	@media (max-width: 820px) {
		.project-header {
			grid-template-columns: minmax(0, 1fr);
		}
		.bento {
			grid-template-columns: minmax(0, 1fr);
		}
		.bento > div {
			grid-column: auto;
		}
	}
	@media (max-width: 680px) {
		.zoom-sequence {
			grid-template-columns: minmax(0, 1fr);
			justify-items: center;
			gap: 1.55rem;
		}
		.zoom-sequence li {
			width: 84%;
		}
		.zoom-sequence li:nth-child(2) {
			width: 100%;
		}
		.zoom-sequence li:not(:last-child)::after {
			top: calc(100% + 0.6rem);
			left: calc(50% - 0.3rem);
			transform: rotate(135deg);
		}
	}
</style>
