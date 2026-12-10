/**
 * Story-only contact information and social links for the brand footer's default slot.
 * Built from UIDS and Font Awesome classes. Not part of UIDS.
 */
const socialLinks = [
  { icon: 'facebook-square', text: 'Facebook' },
  { icon: 'twitter-square', text: 'Twitter' },
  { icon: 'instagram', text: 'Instagram' },
  { icon: 'snapchat', text: 'Snapchat' },
  { icon: 'youtube', text: 'Youtube' },
  { icon: 'linkedin', text: 'LinkedIn' },
  { icon: 'pinterest', text: 'Pinterest' },
];

export default {
  name: 'FooterContactExample',
  setup() {
    return { socialLinks };
  },
  template: `
    <div>
      <p>
        300 Plaza Centre One<br>
        Iowa City, Iowa 52242<br>
        <a href="tel:319-384-0019">
          <span class="fa-phone fas fa-sm fa-fw" aria-hidden="true"></span> 319-384-0019
        </a><br>
        <a href="mailto:osc-brand@uiowa.edu?subject=OSC Contact Email:">
          <span class="fa-envelope fas fa-sm fa-fw" aria-hidden="true"></span> osc-brand@uiowa.edu
        </a>
      </p>
      <nav aria-label="Social media">
        <ul class="element--list-none flex flex--wrap">
          <li v-for="link in socialLinks" :key="link.icon" class="element--margin__right">
            <a href="https://uiowa.edu/">
              <i :class="'fab fa-lg fa-' + link.icon" aria-hidden="true"></i>
              <span class="element-invisible">{{ link.text }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  `,
};
