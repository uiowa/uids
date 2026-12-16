<script setup lang="ts">
// The Fonts page's opening section: its heading and text (the slot), then a card for each
// font. The cards and their grid are UIDS's own Vue components. A card's media is a band of
// letters in that font, and the card links to the font's section.
import UidsCard from '../../../../src/components/card/Card.vue';
import UidsGrid from '../../../../src/components/grid/Grid.vue';
import UidsGridItem from '../../../../src/components/grid/GridItem.vue';

defineProps<{
  fonts: { id: string; name: string; weight: string; text: string }[];
}>();
</script>

<template>
  <section class="ty-roles">
    <slot />
    <UidsGrid type="twocol--50-50">
      <UidsGridItem
        v-for="f in fonts"
        :key="f.id"
      >
        <UidsCard
          :url="`#${f.id}`"
          :button_align_bottom="true"
          headline_level="h3"
          media_shape="no-crop"
        >
          <template #media>
            <div
              class="ty-letters"
              :class="[`spX--${f.id}`, `spX-weight--${f.weight}`]"
              aria-hidden="true"
            >
              <span>AaBbCcDd 1234</span>
            </div>
          </template>
          <template #title>{{ f.name }}</template>
          <p>{{ f.text }}</p>
        </UidsCard>
      </UidsGridItem>
    </UidsGrid>
  </section>
</template>
