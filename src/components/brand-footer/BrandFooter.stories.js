import UidsIowaFooter from './BrandFooter.vue';
import FooterContactExample from './FooterContactExample.js';
import FooterSocketExample from './FooterSocketExample.js';
import FooterMenusExample from './FooterMenusExample.js';
import BrandFooterDocs from './BrandFooterDocs.mdx';
import './BrandFooter.stories.scss';

// Story-only parent site name, then the contact information, for the default slot.
// The footer styles `.parent-site-name`.
const FooterParentSiteNameExample = {
  name: 'FooterParentSiteNameExample',
  components: { FooterContactExample },
  template: `
    <div class="parent-site-name">Office of Strategic Communication</div>
    <footer-contact-example />
  `,
};

export default {
  title: 'Branding/Brand Footer',
  component: UidsIowaFooter,
  // Story-only wrapper that scopes BrandFooter.stories.scss to these stories.
  decorators: [
    () => ({ template: '<div class="sb-brand-footer-stories"><story /></div>' }),
  ],
  argTypes: {
    site_name: {
      control: { type: 'text' },
      name: 'Site name',
    },
    site_url: {
      control: { type: 'text' },
      name: 'Site URL',
    },
    // Example default slot content: the name of a component the templates register.
    default: {
      name: 'Content',
      options: ['FooterContactExample', 'FooterParentSiteNameExample'],
      control: {
        type: 'select',
        labels: {
          FooterContactExample: 'Contact information',
          FooterParentSiteNameExample: 'Parent site name and contact information',
        },
      },
    },
    // Example socket slot content: the name of a component the templates register.
    socket: {
      name: 'Socket',
      options: ['FooterSocketExample'],
      control: {
        type: 'select',
        labels: {
          FooterSocketExample: 'Copyright and policy links',
        },
      },
    },
    // Example menus slot content: the name of a component the templates register.
    menus: {
      name: 'Menus',
      options: ['FooterMenusExample'],
      control: {
        type: 'select',
        labels: {
          FooterMenusExample: 'Footer menus',
        },
      },
    },
    healthcare: {
      control: { type: 'boolean' },
      name: 'Healthcare',
    },
  },
  parameters: {
    // Keep the story-only wrapper out of the HTML tab.
    html: {
      root: '.sb-brand-footer-stories',
    },
    docs: {
      source: {
        code: null,
      },
      page: BrandFooterDocs,
    },
  },
};

const Template = (args) => ({
  components: {
    UidsIowaFooter, FooterContactExample, FooterParentSiteNameExample, FooterSocketExample,
    FooterMenusExample,
  },
  setup() {
    return { args };
  },
  template: `
    <uids-iowa-footer :site_name="args.site_name" :site_url="args.site_url" :healthcare="args.healthcare">
      <component v-if="args.default" :is="args.default" />
      <template #socket>
        <component v-if="args.socket" :is="args.socket" />
      </template>
      <template #menus>
        <component v-if="args.menus" :is="args.menus" />
      </template>
    </uids-iowa-footer>
  `,
});

export const Default = Template.bind({});
Default.args = {
  site_name: '',
  site_url: '',
  socket: 'FooterSocketExample',
  healthcare: false,
};

export const WithSiteTitle = Template.bind({});
WithSiteTitle.args = {
  ...Default.args,
  site_name: 'Brand Manual',
  site_url: 'https://brand.uiowa.edu',
};

export const ContentExamples = Template.bind({});
ContentExamples.args = {
  ...WithSiteTitle.args,
  default: 'FooterContactExample',
  menus: 'FooterMenusExample',
};
