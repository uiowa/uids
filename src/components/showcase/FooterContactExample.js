/**
 * Story-only contact information and social links for the brand footer's default slot.
 * Styled by BrandFooter.stories.scss. Not part of UIDS.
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
    <div class="sb-brand-footer-stories__contact">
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
      <nav aria-label="Social media">
        <ul class="sb-brand-footer-stories__social">
          <li v-for="link in socialLinks" :key="link.icon">
            <a href="https://uiowa.edu/">
              <i :class="'fab fa-' + link.icon" aria-hidden="true"></i>
              <span class="sb-brand-footer-stories__link-text">{{ link.text }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  `,
};
