<script setup lang="ts">
// One font's section of the Fonts page: its heading and text (the slot), a specimen, a download
// button, a "When to use" callout, and an accordion of do and don't examples.
//
// - `id` names the font. It picks the specimen's face (.spX--<id> in pages.css) and the example
//   images: public/images/examples/typography-<id>-do-1.png to -dont-3.png.
// - `weights` lists the specimen's weight lines. An icon font gives `icons` and `styles` instead.
// - An example's text may hold a link, written as HTML.
const props = defineProps<{
  id: string;
  weights?: { weight: string; name: string; italic?: boolean }[];
  icons?: string[];
  styles?: { name: string; weight: string; prefix: string }[];
  download: { label: string; href: string; icon: string };
  when: string[];
  examples: { do: string[]; dont: string[] };
}>();

const pairs = Array.from(
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  (c) => c + c.toLowerCase(),
);
const images = useRuntimeConfig().app.baseURL + 'images/examples/';
const cards = computed(() => [
  ...props.examples.do.map((text, i) => ({
    text,
    alt: 'Do example',
    file: `typography-${props.id}-do-${i + 1}.png`,
  })),
  ...props.examples.dont.map((text, i) => ({
    text,
    alt: "Don't example",
    file: `typography-${props.id}-dont-${i + 1}.png`,
  })),
]);
</script>

<template>
  <section class="ty-band">
    <hr />
    <div class="list-container grid--twocol--67-33">
      <div class="list-container__inner">
        <div class="grid__column">
          <slot />
          <div
            v-if="styles"
            class="spX faS"
          >
            <p class="ty-label">Styles</p>
            <div
              v-for="s in styles"
              :key="s.name"
              class="faS-row"
            >
              <span
                class="nm"
                :class="`spX-weight--${s.weight}`"
                >{{ s.name }}</span
              ><span class="ic"
                ><i
                  v-for="icon in icons"
                  :key="icon"
                  :class="[s.prefix, `fa-${icon}`]"
                  aria-hidden="true"
                /><span class="sr-only">{{ icons?.join(', ') }}</span></span
              >
            </div>
          </div>
          <div
            v-else
            class="spX"
            :class="`spX--${id}`"
          >
            <p class="spX-alpha">
              <template
                v-for="pair in pairs"
                :key="pair"
                >{{ pair }}<wbr /></template
              >0123456789
            </p>
            <p class="ty-label">Weights and styles</p>
            <ul class="spX-w">
              <li
                v-for="w in weights"
                :key="w.name"
                :class="`spX-weight--${w.weight}`"
              >
                {{ w.name
                }}<template v-if="w.italic"
                  >{{ ' ' }}<span aria-hidden="true">•</span>{{ ' '
                  }}<i>Italic</i></template
                >
              </li>
            </ul>
          </div>
          <p class="ty-action">
            <a
              class="bttn bttn--primary bttn--medium bttn--light-font"
              :href="download.href"
              >{{ download.label
              }}<i
                :class="download.icon"
                aria-hidden="true"
            /></a>
          </p>
        </div>
        <div class="grid__column">
          <div class="callout border--left">
            <h3>When to use</h3>
            <ul>
              <li
                v-for="w in when"
                :key="w"
              >
                {{ w }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="ty-ex">
      <div
        class="accordion accordion--white"
        role="tablist"
        aria-multiselectable="false"
        :aria-owns="`${id}-examples-heading`"
      >
        <details
          class="accordion__item"
          role="none"
        >
          <summary
            :id="`${id}-examples-heading`"
            class="accordion__heading"
            role="tab"
            :aria-controls="`${id}-examples-content`"
          >
            <h2>
              <i
                class="fas fa-chevron-up"
                aria-hidden="true"
              />Usage examples
            </h2>
          </summary>
          <div
            :id="`${id}-examples-content`"
            class="accordion__content"
            role="tabpanel"
            :aria-labelledby="`${id}-examples-heading`"
          >
            <div class="list-container grid--threecol--33-34-33 grid--gap__sm">
              <div class="list-container__inner">
                <div
                  v-for="c in cards"
                  :key="c.file"
                  class="grid__column"
                >
                  <div class="card card--media-padded">
                    <div class="media media--large media--square">
                      <div class="media__inner">
                        <img
                          class="border"
                          :src="images + c.file"
                          :alt="c.alt"
                          width="266"
                          height="266"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div class="card__body"><p v-html="c.text" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
