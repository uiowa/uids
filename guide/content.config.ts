import { defineContentConfig } from '@nuxt/content';
import { docsCollections } from '@ais-public/ais-nuxt-docs/collections';

export default defineContentConfig({
  collections: docsCollections({ include: 'pages/**/*.md', prefix: '/' }),
});
