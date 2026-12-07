<script lang="ts">
import { computed } from "vue";
import '../../scss/components/brand-footer.scss';
import UidsLogo, { logoUrl } from '../logo/Logo.vue';

export default {
  name: 'uids-iowa-footer',
  components: { UidsLogo },
  props: {
    /**
     * The site name, shown below the logo.
     */
    site_name: {
      type: String,
      default: '',
    },
    /**
     * URL that the site name links to.
     */
    site_url: {
      type: String,
      default: '',
    },
    healthcare: {
      type: Boolean,
      default: false,
    },

  },
  setup(props, context) {
    /**
     * Get computed classes based on properties of the component.
     */
    const getClasses = computed(() => {
      let classes = ['footer'];
      return classes;
    });

    return {
      getClasses,
      logoUrl,
    };
  },
};
</script>

<template>
  <footer :class="getClasses">
    <div class="footer__container footer__container--flex">
      <div class="footer__links footer__links--contact">
        <uids-logo :healthcare="healthcare" :url="logoUrl(healthcare)" context="footer"></uids-logo>
        <div v-if="site_name" class="site-name">
          <a v-if="site_url" :href="site_url">{{ site_name }}</a>
          <template v-else>{{ site_name }}</template>
        </div>
        <!-- @slot Default slot shows content below the site name. -->
        <slot></slot>
      </div>
      <!-- @slot Menus slot shows content beside the contact section, such as footer menus. -->
      <slot name="menus"></slot>
    </div>
    <div v-if="$slots.socket" class="footer__container footer__socket">
      <!-- @slot Socket slot shows content below the rest of the footer, such as copyright and policy links. -->
      <slot name="socket"></slot>
    </div>
  </footer>
</template>
