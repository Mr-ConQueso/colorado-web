import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter(),
		paths: { relative: false },
		prerender: {
			entries: ['/', '/en', '/es', '/404', '/en/404', '/es/404', '/sitemap.xml']
		}
	}
};

export default config;
