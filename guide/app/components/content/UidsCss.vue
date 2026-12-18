<script setup lang="ts">
// Loads UIDS's built stylesheet on this page, for a page drawn with UIDS components (cards,
// buttons, grids, accordion, tabs). The files are the root build's: dist/css beside the guide.
const base = useRuntimeConfig().app.baseURL;
useHead({
  link: ['dist/css/uids.css', 'dist/css/components/tabs.css'].map((file) => ({
    rel: 'stylesheet',
    href: base + file,
  })),
});
</script>

<template>
  <span hidden />
</template>
