<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	const spanish = $derived(languageFromPath(page.url.pathname) === 'es');
</script>

<section class="container about" id="about" aria-labelledby="about-title">
	<h2 id="about-title">{spanish ? 'Sobre mí' : 'About me'}</h2>
	<p>
		{spanish
			? 'Soy Nacho Colorado, desarrollador de videojuegos especializado en jugabilidad y sistemas con Unity y C#. Me gradué en Diseño de Productos Interactivos en U-tad y trabajo con IA, interfaces y simulaciones optimizadas. También desarrollo mods y modpacks de Minecraft Java para clientes.'
			: 'I’m Nacho Colorado, a Unity and C# developer focused on gameplay and systems. I graduated in Interactive Product Design at U-tad and work on AI, UI, and optimized simulations. I also develop Minecraft Java mods and modpacks for clients.'}
	</p>
	<p>
		{spanish
			? 'Me interesa aplicar estas habilidades a la realidad virtual y a otras experiencias interactivas.'
			: 'I’m interested in applying those skills to VR and other interactive experiences.'}
	</p>
</section>

<style>
	.about {
		max-width: 900px;
		padding-block: 3rem 0;
	}
	h2 {
		margin: 0;
		font-size: clamp(1.75rem, 4vw, 2.25rem);
	}
	p {
		color: var(--text-secondary);
		line-height: 1.65;
	}
</style>
