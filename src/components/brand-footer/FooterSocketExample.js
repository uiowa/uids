/**
 * Story-only copyright and policy links for the brand footer's socket slot.
 * Styled by BrandFooter.stories.scss. Not part of UIDS.
 */
export default {
  name: 'FooterSocketExample',
  setup() {
    return { year: new Date().getFullYear() };
  },
  template: `
    <div class="sb-brand-footer-stories__socket">
      <ul class="sb-brand-footer-stories__socket-menu">
        <li>© {{ year }} The University of Iowa</li>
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
  `,
};
