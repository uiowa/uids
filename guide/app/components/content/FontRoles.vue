<script setup lang="ts">
// The Fonts page's opening section: its heading and text (the slot), then a UIDS card for each
// font. A card opens on a band of letters in that font and links to the font's section.
defineProps<{
  fonts: { id: string; name: string; weight: string; text: string }[];
}>();
</script>

<template>
  <section class="ty-roles">
    <slot />
    <div class="list-container grid--twocol--50-50">
      <div class="list-container__inner">
        <div
          v-for="f in fonts"
          :key="f.id"
          class="grid__column"
        >
          <div class="card card--button-align-bottom click-container">
            <div
              class="ty-letters"
              :class="[`spX--${f.id}`, `spX-weight--${f.weight}`]"
              aria-hidden="true"
            >
              <span>AaBbCcDd 1234</span>
            </div>
            <div class="card__body">
              <header>
                <h3 class="headline">
                  <a
                    class="click-target"
                    :href="`#${f.id}`"
                    >{{ f.name }}</a
                  >
                </h3>
              </header>
              <p>{{ f.text }}</p>
              <footer>
                <div
                  class="bttn bttn--primary bttn--medium bttn--transparent bttn--light-font bttn--circle bttn--no-text"
                  aria-hidden="true"
                >
                  <i class="fa-solid fa-arrow-right" />
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
