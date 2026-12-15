<script lang="ts">
	import { page } from '$app/state';
	import { languageFromPath } from '$lib/i18n/languages';
	import { localizedPath } from '$lib/i18n/paths';
	import { translations } from './copy';
	import Button from '$lib/components/generic/Button.svelte';
	import Seo from '$lib/components/Seo.svelte';


	const language = $derived(languageFromPath(page.url.pathname));
	const copy = $derived(translations[language]);
</script>

<Seo
	title={copy.title}
	description={copy.description}
/>

<div class="document-page">
	<div class="container">
		<header class="doc-header">
			<h1>{copy.heading}</h1>
			<p class="last-updated">{copy.subtitle}</p>
		</header>

		<article class="doc-content">
			<section>
				<h2>{copy.stack}</h2>
				<p>{copy.stackIntro}</p>
				<ul>
					<li><strong>SvelteKit & Svelte 5:</strong> {copy.svelte}</li>
					<li><strong>TypeScript:</strong> {copy.typescript}</li>
					<li><strong>Vite:</strong> {copy.vite}</li>
				</ul>
			</section>

			<section>
				<h2>{copy.fonts}</h2>
				<ul>
					<li>
						<strong>Adwaita Sans:</strong> {copy.adwaita}
					</li>
				</ul>
			</section>

			<section>
				<h2>{copy.assets}</h2>
				<p>{copy.attributions}</p>
				<ul>
					<li>
						<a href="https://www.flaticon.com/free-icons/github" title={copy.githubTitle} target="_blank" rel="noopener noreferrer" class="text-link">
							{copy.githubCredit}
						</a>
					</li>
					<li>
						<a href="https://www.flaticon.com/free-icons/linkedin" title={copy.linkedinTitle} target="_blank" rel="noopener noreferrer" class="text-link">
							{copy.linkedinCredit}
						</a>
					</li>
					<li>
						<a href="https://www.flaticon.com/free-icons/fiverr" title={copy.fiverrTitle} target="_blank" rel="noopener noreferrer" class="text-link">
							{copy.fiverrCredit}
						</a>
					</li>
					<li>
						<a href="https://www.flaticon.com/free-icons/email" title={copy.emailTitle} target="_blank" rel="noopener noreferrer" class="text-link">
							{copy.emailCredit}
						</a>
					</li>
				</ul>
			</section>

			<section>
				<h2>{copy.team}</h2>
				<p>{copy.teamIntro} <strong>Pro-Historic Games</strong>{copy.teamThanks}</p>
				<ul>
					<li>
						<strong>Pablo Fernández</strong> {copy.artist}
					</li>
					<li>
						<strong>Fernando Boza</strong> {copy.artist}
					</li>
					<li>
						<strong>Xabier Goñi</strong> {copy.programmer}
						<a href="https://github.com/Zubialde" target="_blank" rel="noopener noreferrer" class="text-link">
							{copy.portfolio}
						</a>
					</li>
				</ul>
			</section>
		</article>

		<div class="doc-footer">
			<Button href={localizedPath(language)} variant="secondary" text={copy.home} iconType="none" />
		</div>
	</div>
</div>

<style>
    .document-page {
        min-height: calc(100dvh - var(--header-height));
        background-color: var(--bg-primary);
        background-image: radial-gradient(var(--bg-dot) 1.5px, transparent 1.5px);
        background-size: 24px 24px;
        padding: 4rem 0;
    }

    .doc-header {
        text-align: center;
        margin-bottom: 4rem;
    }

    .doc-header h1 {
        font-family: var(--font-sans);
        font-size: clamp(2.5rem, 5vw, 3.5rem);
        font-weight: 900;
        color: var(--text-primary);
        margin: 0 0 0.5rem 0;
        letter-spacing: -1px;
    }

    .last-updated {
        color: var(--text-secondary);
        font-weight: 600;
        font-size: 1.1rem;
        margin: 0;
    }

    .doc-content {
        max-width: 800px;
        margin: 0 auto;
        background: #ffffff;
        padding: 3rem 4rem;
        border-radius: 24px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .doc-content section {
        margin-bottom: 2.5rem;
    }

    .doc-content section:last-child {
        margin-bottom: 0;
    }

    .doc-content h2 {
        font-family: var(--font-sans);
        font-size: 1.5rem;
        font-weight: 800;
        margin: 0 0 1rem 0;
        color: var(--text-primary);
    }

    .doc-content p, .doc-content li {
        font-size: 1.05rem;
        line-height: 1.7;
        color: #4a4d55;
        margin: 0 0 1rem 0;
    }

    .doc-content ul {
        padding-left: 1.5rem;
        margin-bottom: 1.5rem;
    }

    .text-link {
        color: var(--accent-red);
        text-decoration: none;
        font-weight: 700;
        transition: opacity 0.2s;
    }

    .text-link:hover {
        opacity: 0.8;
    }

    .doc-footer {
        max-width: 800px;
        margin: 3rem auto 0 auto;
        display: flex;
        justify-content: center;
    }

    @media (max-width: 768px) {
        .doc-content {
            padding: 2rem;
        }
    }
</style>