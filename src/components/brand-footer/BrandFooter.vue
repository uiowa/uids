<script lang="ts">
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
    /**
     * Determines whether to use the healthcare version of the IOWA Logo.
     */
    healthcare: {
      type: Boolean,
      default: false,
    },
  },
  setup() {
    return {
      logoUrl,
    };
  },
};
</script>

<template>
  <footer class="footer">
    <div class="footer__container footer__container--flex">
      <div class="footer__column footer__column--main">
        <uids-logo :healthcare="healthcare" :url="logoUrl(healthcare)" context="footer"></uids-logo>
        <div v-if="site_name" class="site-name">
          <a v-if="site_url" :href="site_url">{{ site_name }}</a>
          <template v-else>{{ site_name }}</template>
        </div>
        <!-- @slot Default slot shows content below the site name. -->
        <slot></slot>
      </div>
      <!-- @slot Right slot shows content beside the contact section, such as footer menus. -->
      <slot name="right"></slot>
    </div>
    <div v-if="$slots.bottom" class="footer__container footer__bottom">
      <!-- @slot Bottom slot shows content below the rest of the footer, such as copyright and policy links. -->
      <slot name="bottom"></slot>
    </div>
  </footer>
</template>
