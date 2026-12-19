<script lang="ts">
	import '$lib/components/case-study/case-study.css';
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import { languageFromPath } from '$lib/i18n/languages';
	import Benchmarks from './Benchmarks.svelte';
	import Clip from './Clip.svelte';
	import { translations } from './copy';
	import { clips, symbiosisImages } from './media';
	import Button from '$lib/components/generic/Button.svelte';
	import CodeBlock from '$lib/components/case-study/CodeBlock.svelte';
	import Diagram from './Diagram.svelte';
	import Icon, { type IconName } from '$lib/components/case-study/Icon.svelte';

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
	#conveyors {
		--section-tint: var(--mint);
	}
	#tilt-shift {
		--section-tint: var(--peach);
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
