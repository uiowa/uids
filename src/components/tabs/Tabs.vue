<script setup lang="ts">
import '../../scss/components/tabs.scss';
import { onMounted, ref, useSlots } from 'vue';

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  aria_label: {
    type: String,
    default: 'Tabs',
  },
  /**
   * A `title` per tab, and its panel's `content` as an HTML string. A `panel-<index>` slot
   * (`panel-0` for the first) takes the place of its panel's `content`.
   */
  items: {
    type: Array,
    required: true,
  },
  /**
   * Index of the tab that is open on load.
   */
  selected: {
    type: Number,
    default: 0,
  },
});

const slots = useSlots();
const root = ref(null);

function panelAttrs(index: number) {
  return {
    id: props.id + '__panel--' + index,
    class: 'tab__content',
    role: 'tabpanel',
    tabindex: '0',
    'aria-labelledby': props.id + '__tab--' + index,
    hidden: index !== props.selected,
  };
}

onMounted(async () => {
  // tabs.js needs a browser, so it loads here: at the top it would stop a page rendered
  // without one. Its first load sets up every tab set on the page, this one included, and
  // registers window.UidsTabs; a tab set mounted after that is set up here.
  const alreadyLoaded = 'UidsTabs' in window;
  await import('../../assets/js/tabs.js');
  const Tabs = (window as unknown as { UidsTabs?: new (el: Element) => unknown }).UidsTabs;
  if (!Tabs || !root.value) return;
  if (alreadyLoaded) new Tabs(root.value);
  // tabs.js opens the first panel; reopen the selected tab's (a #hash tab included).
  root.value.querySelectorAll('[role="tab"]').forEach((tab) => {
    document.getElementById(tab.getAttribute('aria-controls')).hidden = tab.getAttribute('aria-selected') !== 'true';
  });
});
</script>

<template>
  <div :id="props.id" ref="root" class="tabs-collection">
    <div role="tablist" :aria-label="props.aria_label">
      <button
        v-for="(item, index) in props.items"
        :key="index"
        :id="props.id + '__tab--' + index"
        class="tab__button"
        role="tab"
        :aria-selected="index === props.selected ? 'true' : 'false'"
        :aria-controls="props.id + '__panel--' + index"
        :tabindex="index === props.selected ? null : -1"
      >
        {{ item.title }}
      </button>
    </div>
    <template v-for="(item, index) in props.items" :key="index">
      <div v-if="slots['panel-' + index]" v-bind="panelAttrs(index)">
        <slot :name="'panel-' + index" />
      </div>
      <div v-else v-bind="panelAttrs(index)" v-html="item.content"></div>
    </template>
  </div>
</template>
