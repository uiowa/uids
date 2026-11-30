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
    contact_info: {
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
    const getYear = new Date().getFullYear();

    const getClasses = computed(() => {
      let classes = ['footer'];
      return classes;
    });

    return {
      getClasses,
      getYear,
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
          <slot name="contact_info"></slot>
        <div class="socket">
          <ul class="socket__menu">
            <li>© {{ getYear }} The University of Iowa</li>
            <li>
              <a href="https://uiowa.edu/privacy">Privacy Notice</a>
            </li>
            <li>
              <a href="https://policy.uiowa.edu/community-policies/nondiscrimination-statement">UI Nondiscrimination Statement</a>
            </li>
            <li>
              <a href="https://accessibility.uiowa.edu/">Accessibility</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>
