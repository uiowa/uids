/**
 * Story-only footer menus for the brand footer's right slot, modelled on the
 * SiteNow footer primary, secondary, and tertiary menus. The footer's
 * `.footer__column` styles lay out each menu as a column; everything else is
 * styled by BrandFooter.stories.scss. Not part of UIDS.
 */
const menus = [
  {
    label: 'Footer primary',
    items: ['CURRENT STUDENTS', 'Academic support', 'Advising', 'Research opportunities', 'Scholarships', 'Study abroad'],
  },
  {
    label: 'Footer secondary',
    items: ['FACULTY AND STAFF', 'College space requests', 'Human resources', 'Faculty and staff directory'],
  },
  {
    label: 'Footer tertiary',
    items: ['CAMPUS SAFETY', 'Emergency info', 'File a Clery report'],
  },
];

export default {
  name: 'FooterMenusExample',
  setup() {
    return { menus };
  },
  template: `
    <nav
      v-for="menu in menus"
      :key="menu.label"
      class="footer__column sb-brand-footer-stories__nav"
      :aria-label="menu.label"
    >
      <ul class="sb-brand-footer-stories__menu">
        <li v-for="item in menu.items" :key="item">
          <a href="#">{{ item }}</a>
        </li>
      </ul>
    </nav>
  `,
};
