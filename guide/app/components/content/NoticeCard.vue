<script setup lang="ts">
// A gray UIDS card with a brand icon on the left, for a note the reader should see first.
// `icon` is a file in public/, written from the site root.
const props = defineProps<{ icon: string; title: string }>();
const base = useRuntimeConfig().app.baseURL;
const src = computed(() => base + props.icon.replace(/^\//, ''));
</script>

<template>
  <div class="column-container ty-before-start">
    <div class="card card--layout-left borderless bg--gray">
      <div class="media media--small media--square">
        <div class="media__inner">
          <img
            :src="src"
            alt=""
            width="150"
            height="150"
          />
        </div>
      </div>
      <div class="card__body">
        <header>
          <h2 class="headline">{{ title }}</h2>
        </header>
        <p><slot mdc-unwrap="p" /></p>
      </div>
    </div>
  </div>
</template>
