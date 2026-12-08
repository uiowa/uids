import UidsIowaFooter from './BrandFooter.vue';
import FooterContactExample from '../showcase/FooterContactExample.js';
import FooterSocketExample from '../showcase/FooterSocketExample.js';
import FooterMenusExample from '../showcase/FooterMenusExample.js';
import BrandFooterDocs from './BrandFooterDocs.mdx';
import brandFooterTokens from '../../tokens/components/brand-footer.json';
import { componentTokensStory } from '../tokens/componentTokens.js';
import './BrandFooter.stories.scss';

// Story-only parent site name, then the contact information, for the default slot.
// Styled by BrandFooter.stories.scss.
const FooterParentSiteNameExample = {
  name: 'FooterParentSiteNameExample',
  components: { FooterContactExample },
  template: `
    <div class="sb-brand-footer-stories__parent-site-name">Office of Strategic Communication</div>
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
      name: 'Content slot example',
      options: ['FooterContactExample', 'FooterParentSiteNameExample'],
      control: {
        type: 'select',
        labels: {
          FooterContactExample: 'Contact information',
          FooterParentSiteNameExample: 'Parent site name and contact information',
        },
      },
    },
    // Example bottom slot content: the name of a component the templates register.
    bottom: {
      name: 'Bottom slot example',
      options: ['FooterSocketExample'],
      control: {
        type: 'select',
        labels: {
          FooterSocketExample: 'Copyright and policy links',
        },
      },
    },
    // Example right slot content: the name of a component the templates register.
    right: {
      name: 'Right slot example',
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

// First, so it sits right under Docs.
export const Tokens = {
  ...componentTokensStory(brandFooterTokens),
  tags: ['!autodocs', 'noAddonsDrawer'],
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
      <template v-if="args.bottom" #bottom>
        <component :is="args.bottom" />
      </template>
      <template #right>
        <component v-if="args.right" :is="args.right" />
      </template>
    </uids-iowa-footer>
  `,
});

export const Default = Template.bind({});
Default.args = {
  site_name: '',
  site_url: '',
  bottom: 'FooterSocketExample',
  healthcare: false,
};

export const WithSiteTitle = Template.bind({});
WithSiteTitle.args = {
  ...Default.args,
  site_name: 'Brand Manual',
  site_url: '#',
};

export const ContentExamples = Template.bind({});
ContentExamples.args = {
  ...WithSiteTitle.args,
  default: 'FooterContactExample',
  right: 'FooterMenusExample',
};

// TEMPORARY: a bare paragraph in the contact section, for checking the
// footer's default text styles. Remove before merging.
export const TemporaryParagraph = (args) => ({
  components: { UidsIowaFooter },
  setup() {
    return { args };
  },
  template: `
    <uids-iowa-footer :site_name="args.site_name" :site_url="args.site_url" :healthcare="args.healthcare">
      <p>example text Lorem <a href="https://example.com">Ipsum</a> sit dolor amet</p>
      <a href="https://example.com">Visit Example</a>
    </uids-iowa-footer>
  `,
});
TemporaryParagraph.args = {
  ...WithSiteTitle.args,
};
