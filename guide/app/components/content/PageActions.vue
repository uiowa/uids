<script setup lang="ts">
// A row of UIDS buttons under a page's intro. `icon` is a Font Awesome class.
defineProps<{ actions: { label: string; href: string; icon: string }[] }>();
</script>

<template>
  <p class="ty-actions">
    <a
      v-for="a in actions"
      :key="a.href"
      class="bttn bttn--tertiary bttn--medium bttn--light-font"
      :href="a.href"
      >{{ a.label
      }}<i
        :class="a.icon"
        aria-hidden="true"
    /></a>
  </p>
</template>
