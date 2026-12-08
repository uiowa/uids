import '../../scss/components/_background.scss';
import '../../scss/components/_border.scss';
import '../../scss/components/_headline.scss';
import '../../scss/components/blockquote.scss';
import '../../scss/components/tables.scss';
import '../../scss/layout/_grid.scss';
import '../../scss/layout/_flexbox.scss';

import BrandBar from '../brand-bar/BrandBar.vue';
import ExampleImage from '../media/ExampleImage.vue';
import UidsBanner from '../banner/Banner.vue';
import UidsBlockquote from '../blockquote/Blockquote.vue';
import UidsIowaFooter from '../brand-footer/BrandFooter.vue';
import FooterSocketExample from '../brand-footer/FooterSocketExample.js';
import '../brand-footer/BrandFooter.stories.scss';
import UidsButton from '../button/Button.vue';
import UidsCard from '../card/Card.vue';
import UidsGrid from '../grid/Grid.vue';
import UidsGridItem from '../grid/GridItem.vue';
import UidsMenu from '../menu/Menu.vue';
import UidsStat from '../stat/Stat.vue';
import UidsTable from '../table/Table.vue';
import Background from '../shared/background';
import BackgroundStories from '../background/Background.stories.js';

const menuItems = [
  { label: 'Areas of Study', url: '#' },
  { label: 'Research', url: '#' },
  { label: 'Student Life', url: '#' },
  { label: 'About the College', url: '#' },
];

const programs = [
  { title: 'Undergraduate majors', body: 'Card body copy. Two or three lines is typical.' },
  { title: 'Graduate study', body: 'Card body copy. Two or three lines is typical.' },
  { title: 'Certificates', body: 'Card body copy. Two or three lines is typical.' },
];

export default {
  title: 'Showcase/Web page',
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: {
        code: null,
      },
    },
  },
  argTypes: {
    intro_background: {
      ...BackgroundStories.argTypes.section_background,
      name: 'Intro section background',
    },
    programs_background: {
      ...BackgroundStories.argTypes.section_background,
      name: 'Program section background',
    },
    card_background: {
      ...Background.argTypes.background,
      name: 'Card background',
    },
    stats_background: {
      ...BackgroundStories.argTypes.section_background,
      name: 'Stats section background',
    },
  },
};

const Template = {
  render: (args) => ({
    components: {
      BrandBar, ExampleImage, UidsBanner, UidsBlockquote, UidsButton, UidsCard,
      UidsGrid, UidsGridItem, UidsIowaFooter, UidsMenu, UidsStat, UidsTable,
      FooterSocketExample,
    },
    setup() {
      return { args, menuItems, programs };
    },
    template: `
      <main>
        <brand-bar site_name="College of Liberal Arts and Sciences"></brand-bar>

        <nav class="menu--container">
          <div class="layout-container">
            <uids-menu variant="horizontal" :items="menuItems" label="Main" top />
          </div>
        </nav>

        <uids-banner
          :headline="{ text: 'Banner headline', level: 'h2', text_style: 'serif', size: 'large', url: '' }"
          :height="'large'"
          :narrow="true"
          :horizontal_alignment="'center'"
          :vertical_alignment="'bottom'"
          :media_overlay_type="''"
          :button_color="'primary'"
          :buttons="[
            { label: 'Primary action', url: '#' },
            { label: 'Second action', url: '#' },
          ]"
        >
          <template #media><example-image /></template>
          <p>Banner body copy sits under the headline.</p>
        </uids-banner>

        <div :class="args.intro_background">
          <div class="page__container element--padding__top">
            <uids-grid :type="'twocol--67-33'">
              <uids-grid-item>
                <h2>Section heading</h2>
                <p class="element--light-intro">
                  Light intro paragraph. Sets up the section in a sentence or two.
                </p>
                <p>
                  Body paragraph with <a href="#">a link</a> in it, long enough to wrap and
                  show the measure of the wider column against the aside beside it.
                </p>
              </uids-grid-item>
              <uids-grid-item>
                <div class="element--margin__top">
                  <h3>Aside heading</h3>
                  <ul>
                    <li><a href="#">List link one</a></li>
                    <li><a href="#">List link two</a></li>
                    <li><a href="#">List link three</a></li>
                  </ul>
                </div>
              </uids-grid-item>
            </uids-grid>
          </div>
        </div>
        <div :class="args.programs_background">
          <div class="page__container element--padding__bottom element--padding__top">
            <h2>Section heading</h2>
            <uids-grid>
              <uids-grid-item v-for="p in programs" :key="p.title">
                <uids-card :url="'#'" :link_text="'Read more'" :background="args.card_background">
                  <template #title>{{ p.title }}</template>
                  <div>{{ p.body }}</div>
                </uids-card>
              </uids-grid-item>
            </uids-grid>

            <uids-blockquote
              :content="'Pull quote, to show the blockquote treatment.'"
              :footer="'Attribution line'"
            />

            <h4>Table heading</h4>
            <uids-table
              summary="Example table showing header, cell and link treatments"
              caption="Table caption"
              :highlight="true"
            >
              <template #thead>
                <tr>
                  <th scope="col">Header</th>
                  <th scope="col">Header</th>
                  <th scope="col">Header</th>
                </tr>
              </template>
              <template #tbody>
                <tr><th scope="row">Row label</th><td>Cell</td><td><a href="#">Cell link</a></td></tr>
                <tr><th scope="row">Row label</th><td>Cell</td><td><a href="#">Cell link</a></td></tr>
              </template>
            </uids-table>
            <p class="is-small">Small text, for notes under a table.</p>

          </div>
        </div>

        <div :class="args.stats_background">
          <div class="page__container element--padding__top element--padding__bottom">
            <uids-grid>
              <uids-grid-item>
                <uids-stat :stat_title="'17,000'" :stat_summary="'Stat summary line'" />
              </uids-grid-item>
              <uids-grid-item>
                <uids-stat :stat_title="'70'" :stat_suffix="'+'" :stat_summary="'Stat summary line'" />
              </uids-grid-item>
              <uids-grid-item>
                <uids-stat :stat_title="'18'" :stat_suffix="':1'" :stat_summary="'Stat summary line'" />
              </uids-grid-item>
            </uids-grid>
          </div>
        </div>

        <!-- Story-only wrapper that scopes BrandFooter.stories.scss to the footer examples. -->
        <div class="sb-brand-footer-stories">
          <uids-iowa-footer :healthcare="false" site_name="College of Liberal Arts and Sciences">
            <div class="sb-brand-footer-stories__contact">
              <p>
                000 Building Name<br>
                Iowa City, Iowa 52242<br>
                <a href="tel:319-000-0000">
                  <span class="fa-phone fas" role="presentation"></span> 319-000-0000
                </a>
              </p>
            </div>
            <template #bottom>
              <footer-socket-example />
            </template>
          </uids-iowa-footer>
        </div>
      </main>
    `,
  }),
};

export const WebPage = {
  ...Template,
  args: {
    intro_background: '',
    programs_background: 'bg--gold',
    card_background: 'gray',
    stats_background: 'bg--black--pattern--particle',
  },
};
