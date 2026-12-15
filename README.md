# sv
Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Cloudflare Pages

Use `npm run build` as the build command and `build` as the output directory.
SvelteKit prerenders the English and Spanish routes. Cloudflare Pages serves the
HTML, PDFs, legacy redirects, and language-specific 404 pages from that directory.

`npm run preview` previews the output with Wrangler Pages, including the redirect
rules. Optional `PUBLIC_MATOMO_URL` and `PUBLIC_MATOMO_SITE_ID` values are read
at build time.

The first visit to `/` uses the browser language, with English as the fallback.
The language switcher remembers the choice in browser local storage. Direct links
under `/en` or `/es` always open in their indicated language.

## Updating the portfolio

- Edit homepage and shared interface translations in `src/lib/i18n/site-copy.ts`.
  Edit each case study's copy in its `copy.ts` or page under
  `src/routes/[lang=language]/projects`.
- Edit featured card names, artwork and descriptions in `src/lib/projects.ts`.
  The featured list also sets the projects index order. Keep the case-study URLs
  and the entries in `src/routes/sitemap.xml/+server.ts` in sync when adding a page.
- Copy approved media to `static/images` or `static/videos` and fill the relevant
  slot under `evidence` in `src/lib/projects.ts`. Use a path starting with
  `/images/` or `/videos/`. For a video with speech or meaningful audio,
  supply a WebVTT captions file, a language, and a label. For a silent video,
  mark it `silent: true` and describe the relevant visuals in the case study.
- Add benchmark rows only when the measurements are available. Each row has a
  translated system name and result plus an entity count. Publish the report or
  release URL in the corresponding slot to replace its placeholder with a link.
  Friendly Fire stays in the pending list until its material can be shared.
- Cloudflare's Pages redirect file handles route changes. To enforce the
  canonical `www.nachocolorado.me` host, set a domain-level 301 from the apex
  to `www` in the Cloudflare dashboard, preserving paths and query strings.
  That rule lives outside the static build.
