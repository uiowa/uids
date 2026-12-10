<template>
  <div :class="classes">
    <div class="list-container__inner">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import '../../scss/layout/_grid.scss'
import { computed } from 'vue';

const props = defineProps({
  /**
   * The type of grid to display.
   */
  type: {
    type: String,
    default: 'threecol--33-34-33',
  },

  /**
   * Let an item that is alone in its column grow to the column's height, so
   * items in a row share a height.
   */
  fill_height: {
    type: Boolean,
    default: false,
  },
})

const classes = computed(() => {
  let classes = [];

  classes.push(`list-container grid--${ props.type }`);

  if (props.fill_height) {
    classes.push('grid--fill-height');
  }

  return classes;
});
</script>
