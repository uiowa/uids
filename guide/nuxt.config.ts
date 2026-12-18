// The UIDS guide on the AIS docs layer. The guide is not an AIS app, so the docs layer is the
// only one in `extends` (the layer's README, "Without ais-nuxt").
//
// The site's base path is Nuxt's `app.baseURL`: '/' for a release, '/branches/<branch>/' for a
// pull request's preview. The root `guide:build` script sets it from UIDS's BASE_URL.
import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
  extends: ['@ais-public/ais-nuxt-docs'],

  // The shell's styles first, then UIDS's tokens and the guide's own (app/assets/css/docs.css).
  css: ['~/assets/css/docs.css'],

  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true,
    },
  },

  app: {
    head: {
      // The pages' language, for screen readers and translation tools. The layer sets none.
      htmlAttrs: { lang: 'en' },
      link: [
        // The faces the shell uses but does not ship (the layer's README, "Fonts"), with the
        // weights and italics the Fonts page shows.
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Zilla+Slab:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Antonio:wght@100;300;700&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Special+Gothic:wdth,wght@75,400..700&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/css/all.min.css',
        },
      ],
    },
  },

  // In development, serve the root build's Storybook and CSS (www/, from `yarn production`) at
  // the paths they have on the published site. The published site gets them from that build.
  $development: {
    nitro: {
      publicAssets: [
        { dir: '../www/storybook', baseURL: '/storybook' },
        { dir: '../www/dist', baseURL: '/dist' },
      ],
    },
  },

  // Pages use UIDS's components, styles and tabs script from src/, above this folder. The dev
  // server serves only the folders named here, so name the repository root.
  vite: {
    server: {
      fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] },
    },
  },

  // The Fonts page's sections put their h2 inside a component, which the outline should reach.
  content: { build: { markdown: { toc: { searchDepth: 4 } } } },

  compatibilityDate: '2026-12-01',
});
