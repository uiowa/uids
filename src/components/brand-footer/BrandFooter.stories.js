import UidsIowaFooter from './BrandFooter.vue'
import BrandFooterDocs from './BrandFooterDocs.mdx';
import BrandBarDocs from '../brand-bar/BrandBarDocs.mdx';

const socialLinks = [
  { icon: 'facebook-square', text: 'Facebook' },
  { icon: 'twitter-square', text: 'Twitter' },
  { icon: 'instagram', text: 'Instagram' },
  { icon: 'snapchat', text: 'Snapchat' },
  { icon: 'youtube', text: 'Youtube' },
  { icon: 'linkedin', text: 'LinkedIn' },
  { icon: 'pinterest', text: 'Pinterest' }
];

const contactInfo = `
  <p>
    300 Plaza Centre One<br>
    Iowa City, Iowa 52242<br>
    <a href="tel:319-384-0019">
      <span class="fa-phone fas" role="presentation"></span> 319-384-0019
    </a><br>
    <a href="mailto:osc-brand@uiowa.edu?subject=OSC Contact Email:">
      <span class="fa-envelope fas" role="presentation"></span> osc-brand@uiowa.edu
    </a>
  </p>
`;

const socialNav = `
  <nav role="navigation">
    <ul class="menu">
      ${socialLinks.map(link => `
        <li>
          <a href="https://uiowa.edu/">
            <i class="fab fa-${link.icon}"></i>
            <span class="link-text">${link.text}</span>
          </a>
        </li>
      `).join('')}
    </ul>
  </nav>
`;

// Define default args that will be shared across all stories
const defaultArgs = {
  site_name: '',
  site_url: '',
  healthcare: false,
  contact_info: contactInfo + socialNav
};

export default {
  title: 'Components/Branding/Brand Footer',
  component: UidsIowaFooter,
  args: defaultArgs, // Set default args at the component level
  argTypes: {
    site_name: {
      control: { type: 'text' },
      name: 'Site name'
    },
    site_url: {
      control: { type: 'text' },
      name: 'Site URL'
    },
    healthcare: {
      control: { type: 'boolean' },
      name: 'Healthcare'
    },
    contact_info: {
      control: { type: 'text' },
      name: 'Contact information'
    },
  },
parameters: {
  docs: {
    source: {
      code: null,
    },
    page: BrandFooterDocs,
  },
},
};

const Template = (args) => ({
  components: { UidsIowaFooter },
  setup() {
    return { args }
  },
  template: `
    <uids-iowa-footer :site_name="args.site_name" :site_url="args.site_url" :healthcare="args.healthcare">
      <div class="footer__links footer__links--icon" v-html="args.contact_info"></div>
    </uids-iowa-footer>
  `,
})

export const Default = Template.bind({});
Default.args = {};

export const WithSiteTitle = Template.bind({});
WithSiteTitle.args = {
  site_name: 'Brand Manual',
  site_url: 'https://brand.uiowa.edu',
};

const ParentSiteTitleTemplate = (args) => ({
  components: { UidsIowaFooter },
  setup() {
    return { args }
  },
  template: `
    <uids-iowa-footer :site_name="args.site_name" :site_url="args.site_url" :healthcare="args.healthcare">
      <div class="parent-site-name">{{ args.parent_site_title }}</div>
      <div class="footer__links footer__links--icon" v-html="args.contact_info"></div>
    </uids-iowa-footer>
  `
})

export const WithParentSiteTitle = ParentSiteTitleTemplate.bind({});
WithParentSiteTitle.args = {
  ...WithSiteTitle.args,
  parent_site_title: 'Office of Strategic Communication',
};
WithParentSiteTitle.argTypes = {
  parent_site_title: {
    control: { type: 'text' },
    name: 'Parent site name (slot content)'
  },
};
