import UidsIowaBar from './BrandBar.vue';
import UserMenuExample from '../showcase/UserMenuExample.js';
import BrandBarDocs from './BrandBarDocs.mdx';
import brandBarTokens from '../../tokens/components/brand-bar.json';
import { componentTokensStory } from '../tokens/componentTokens.js';

export default {
  title: 'Components/Branding/Brand Bar',
  component: UidsIowaBar,
  tags: ['autodocs'],
  argTypes: {
    site_name: {
      control: { type: 'text' },
      name: 'Site name',
    },
    site_url: {
      control: { type: 'text' },
      name: 'Site URL',
    },
    site_name_element: {
      control: { type: 'select' },
      options: ['h1', 'span'],
      name: 'Site name element',
    },
    // Example default slot content: the name of a component the templates register.
    default: {
      name: 'Content',
    },
    size: {
      options: ['small', 'medium', 'large'],
      control: {
        type: 'select',
        labels: { small: 'Small', medium: 'Medium', large: 'Large' },
      },
      name: 'Size',
    },
    healthcare: {
      control: { type: 'boolean' },
      name: 'Healthcare',
    },
  },
  parameters: {
    docs: {
      source: {
        code: null,
      },
      page: BrandBarDocs,
    },
  },
};

// First, so it sits right under Docs.
export const Tokens = {
  ...componentTokensStory(brandBarTokens),
  tags: ['!autodocs', 'noAddonsDrawer'],
};

const Template = {
  render: (args) => ({
    components: { UidsIowaBar, UserMenuExample },
    setup() {
      return { args };
    },
    template: `
      <uids-iowa-bar
        :healthcare="args.healthcare"
        :size="args.size"
        :site_name="args.site_name"
        :site_url="args.site_url"
        :site_name_element="args.site_name_element"
      >${args.default}
      </uids-iowa-bar>
    `,
  }),
};

export const Default = {
  ...Template,
  args: {
    site_name: '',
    site_url: '#',
    site_name_element: 'h1',
    size: 'large',
    healthcare: false,
    default: '',
  },
};

export const Small = {
  ...Template,
  args: {
    ...Default.args,
    site_name: 'Brand',
    size: 'small',
  },
};

export const Medium = {
  ...Template,
  args: {
    ...Small.args,
    size: 'medium',
  },
};

export const Large = {
  ...Template,
  args: {
    ...Small.args,
    size: 'large',
  },
};

// This story demonstrates a SiteNow convention where the site title
// is displayed on a second row instead of in the brand bar. This can
// happen when there is a parent site title or the title of the site
// is too long to fit.
const ContentTemplate = {
  render: (args) => ({
    components: { UidsIowaBar, UserMenuExample },
    setup() {
      return { args };
    },
    template: `
      <uids-iowa-bar
        :healthcare="args.healthcare"
        :size="args.size"
        :site_name="args.site_name"
        :site_url="args.site_url"
        :site_name_element="args.site_name_element"
      >${args.default}
      </uids-iowa-bar>
      <div class="bg--white border--bottom">
        <div class="page__container padding--block--md">
          <h2 class="element--light-intro">Icon Browser</h2>
        </div>
      </div>
    `,
  }),
};

export const WithParentSiteTitle = {
  ...ContentTemplate,
  args: {
    ...Small.args,
  },
};

export const UserMenu = {
  ...ContentTemplate,
  args: {
    ...Small.args,
    default: `<user-menu-example />`,
  },
};
