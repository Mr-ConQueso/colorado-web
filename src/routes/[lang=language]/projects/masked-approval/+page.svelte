<script lang="ts">
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';
	import Button from '$lib/components/generic/Button.svelte';
	import { languageFromPath } from '$lib/i18n/languages';
	import { evidence } from '$lib/projects';

	const spanish = $derived(languageFromPath(page.url.pathname) === 'es');
	const description = $derived(
		spanish
			? 'Programación de sistemas e interfaz y construcción de niveles para Masked Approval.'
			: 'Systems and UI programming and level building for Masked Approval.'
	);
</script>

<Seo title="Masked Approval | Nacho Colorado" {description} />

<article class="container">
	<h1>Masked Approval</h1>
	<p>{description}</p>
	<Button
		href="https://pro-historic.itch.io/masked-approval"
		variant="primary"
		text={spanish ? 'Ver en itch.io' : 'View on itch.io'}
		iconType="arrow-up-right"
	/>
	<ProjectMedia
		media={evidence.maskedApproval.gameplay}
		label="Masked Approval"
		pending={spanish
			? 'Capturas o vídeo de la partida pendientes.'
			: 'Gameplay footage or screenshots pending.'}
	/>
	<h2>{spanish ? 'El proyecto' : 'The project'}</h2>
	<p>
		{spanish
			? 'Un juego 3D de ambientación digital. Un bot interactúa con publicaciones de influencers en un juego de combates rápidos y mejoras.'
			: 'A 3D game set in a digital world, with a bot interacting with influencer posts through fast combat and an upgrade loop.'}
	</p>
	<h2>{spanish ? 'Mi contribución' : 'My contribution'}</h2>
	<p>
		{spanish
			? 'Programé sistemas e interfaz y construí niveles en un equipo de cuatro personas, con dos programadores y dos artistas.'
			: 'I programmed systems and UI and built levels on a team of two programmers and two artists.'}
	</p>
</article>

<style>
	article {
		max-width: 900px;
		padding-block: clamp(2.5rem, 8vw, 6rem);
	}
	h1 {
		margin: 0;
		font-size: clamp(2.5rem, 7vw, 4rem);
		line-height: 1.05;
	}
	p {
		color: var(--text-secondary);
		line-height: 1.6;
	}
</style>
