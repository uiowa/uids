import primitives from '../../tokens/primitives/typography.json';
import semantic from '../../tokens/semantic/typography.json';
import { HIERARCHIES, roleSpec } from './roleStyle';

// How to apply the type roles: the hierarchies and roles, the gaps, the document outline, and the rules for rich text,
// body text and weights. The page itself is set in type-rich-text. Sizes come from the token files, and each
// hierarchy's formats from its body size's description.
const T = semantic.typography;
const SIZE_NAMES = { small: 'Small', medium: 'Medium', large: 'Large' };
const round = (n) => Math.round(n * 100) / 100;
const capitalize = (text) => text[0].toUpperCase() + text.slice(1);
const afterColon = (text) => capitalize(text.split(': ')[1]);
const weightOf = (reference) => primitives.typography['font-weight'][reference.slice(1, -1).split('.').pop()].$value;

const HIERARCHY_ROWS = HIERARCHIES.map((size) => ({
  size,
  name: SIZE_NAMES[size],
  body: `${round(roleSpec('body', size).px)}px`,
  formats: afterColon(T.body[size].$description),
}));

const emphasisWeight = weightOf(T['subhead-2'].fontWeightEmphasis.$value);

// A role's row in one hierarchy: its classes, the tokens it reads beyond the body size, and its face, weight, size and
// leading there. A role's own token group holds its multiple; a hierarchy group inside it holds what differs there.
const roleRow = (name, family, size) => {
  const spec = roleSpec(family, size);
  const tokens = [`typography.${family}`];
  if (family === 'body') tokens.push(`typography.body.${size}.fontSize`);
  else if (T[family][size]?.lineHeight) tokens.push(`typography.${family}.${size}.lineHeight`);
  return { name, classes: [`type-${family}`], tokens, face: `${spec.face} ${spec.weight}`, size: `${spec.by}× · ${round(spec.px)}px / ${spec.leading}` };
};
const labelRow = (size) => {
  const spec = roleSpec('label', size);
  return { name: `Label ${SIZE_NAMES[size]}`, classes: [`type-label--${size}`], tokens: [`typography.label.${size}`], face: `${spec.face} ${spec.weight}`, size: `${round(spec.px)}px / ${spec.leading}` };
};
const roleGroups = (size) => {
  const subhead2 = roleRow('Subhead 2', 'subhead-2', size);
  return [
    {
      name: 'Titles and headings',
      rows: [
        roleRow('Eyebrow', 'eyebrow', size),
        roleRow('Headline', 'headline', size),
        roleRow('Headline 6×', 'headline-6x', size),
        roleRow('Headline 8×', 'headline-8x', size),
        roleRow('Subhead', 'subhead', size),
        subhead2,
        {
          ...subhead2,
          name: 'Subhead 2, emphasis',
          classes: ['type-subhead-2', 'type-subhead-2--emphasis'],
          tokens: ['typography.subhead-2.fontWeightEmphasis'],
          face: `${roleSpec('subhead-2', size).face} ${emphasisWeight}`,
        },
      ],
    },
    {
      name: 'Text',
      rows: [
        roleRow('Body', 'body', size),
        roleRow('Small print', 'small-print', size),
      ],
    },
    { name: 'Labels: one set for every hierarchy', rows: ['large', 'medium', 'small'].map(labelRow) },
  ];
};

// The document outline on Medium: the role each heading level takes, as a row of the Medium table.
const MEDIUM_ROWS = roleGroups('medium').flatMap((group) => group.rows);
const OUTLINE_ROWS = [['h1', 'Headline'], ['h2', 'Subhead'], ['h3 to h6', 'Subhead 2, emphasis']]
  .map(([level, name]) => ({ level, ...MEDIUM_ROWS.find((row) => row.name === name) }));

// One panel per hierarchy. Each panel's table is HTML, set with v-html.
const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const codes = (list) => list.map((text) => `<code class="at__class">${escapeHtml(text)}</code>`).join('');
const rolesPanel = (size) => {
  const name = SIZE_NAMES[size];
  const hierarchyClass = size === 'medium'
    ? '<code>type-scale--medium</code>, the default, which a design doesn’t need'
    : `<code>type-scale--${size}</code> on the design`;
  const rows = roleGroups(size).map((group) => [
    `<tr class="at__group"><th colspan="5" scope="colgroup">${escapeHtml(group.name)}</th></tr>`,
    ...group.rows.map((row) => `<tr><th scope="row">${escapeHtml(row.name)}</th><td>${codes(row.classes)}</td>`
      + `<td>${codes(row.tokens)}</td><td>${escapeHtml(row.face)}</td><td class="at__size">${escapeHtml(row.size)}</td></tr>`),
  ].join('')).join('');
  return `<div class="type-rich-text"><p>${name}: ${hierarchyClass}, and a body size of ${round(roleSpec('body', size).px)}px, `
    + `<code>typography.body.${size}.fontSize</code>. Each role's size is that body size times its multiple; the Labels are the same `
    + 'in every hierarchy.</p>'
    + `<div class="at__scroll" tabindex="0" role="region" aria-label="Roles on ${name}"><table class="type-small-print">`
    + '<thead><tr><th scope="col">Style</th><th scope="col">Class</th><th scope="col">Tokens</th><th scope="col">Face and weight</th>'
    + '<th scope="col">Size / leading</th></tr></thead>'
    + `<tbody>${rows}</tbody></table></div></div>`;
};
// Medium first and open, the others closed under it.
const ROLE_PANELS = ['medium', ...HIERARCHIES.filter((size) => size !== 'medium')]
  .map((size) => ({ title: SIZE_NAMES[size], open: size === 'medium', content: rolesPanel(size) }));

// The three gaps: each is a multiple of the body size, set by the hierarchy class as a custom property.
const GAP_ROWS = ['compact', 'related', 'break'].map((gap) => ({
  name: capitalize(gap),
  property: `--uiowa-type-space-${gap}`,
  token: `typography.scale.${gap}`,
  multiple: T.scale[gap].$value,
  sizes: HIERARCHIES.map((size) => ({ size, px: round(roleSpec('body', size).px * T.scale[gap].$value) })),
}));
// The gap under each headline on Medium: half the headline's own size.
const UNDER_HEADLINE = ['headline', 'headline-6x', 'headline-8x']
  .map((family) => `${round(roleSpec(family, 'medium').px * T.scale['under-headline'].$value)}px`);

const RICH_TEXT_CODE = `<div class="type-rich-text">
  <h2>Before you arrive</h2>
  <p>Check the venue and parking before you plan your route.</p>
  <h3>Parking</h3>
  <ul>
    <li>Visitor lots open at 9:00.</li>
    <li>Accessible spaces are next to each entrance.</li>
  </ul>
  <h4>By bus</h4>
  <p>Two routes stop outside the main doors.</p>
</div>`;

const HIERARCHY_CODE = `<section class="type-scale--large">
  <h2 class="type-headline">…</h2>
  <p class="type-body">…</p>
</section>`;
const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&family=Special+Gothic:wdth,wght@75,600&family=Zilla+Slab:wght@600&display=swap';

const css = `
  .at { padding: var(--uiowa-space-300); max-width: 76rem; color: var(--uiowa-color-text-default); }
  /* type-rich-text sets the page's type and the gaps between its blocks; these are the boxes inside them. */
  .at :where(table) { margin: 0; }
  .at > p { max-width: 72ch; }
  .at code { font-family: 'SF Mono', Monaco, Consolas, monospace; font-size: 0.85em; }
  .at table { width: 100%; border-collapse: collapse; }
  /* Below the tables' width they scroll in their own box, not the page. */
  .at__scroll { overflow-x: auto; }
  .at__scroll table { min-width: 40rem; }
  .at th, .at td { text-align: left; padding: var(--uiowa-space-50) var(--uiowa-space-100); border-bottom: 1px solid var(--uiowa-color-border-default); vertical-align: top; }
  .at th { font-weight: var(--uiowa-typography-font-weight-medium); }
  .at .at__group th { background: var(--uiowa-color-background-gray); }
  .at__tag { margin-left: 0.5em; color: var(--uiowa-color-neutral-500); }
  .at.at pre.at__code { padding: var(--uiowa-space-100) var(--uiowa-space-200); background: var(--uiowa-color-background-gray); white-space: pre-wrap; overflow-wrap: anywhere; font-family: 'SF Mono', Monaco, Consolas, monospace; font-size: 0.8125rem; line-height: 1.5; }
  .at__sample { padding: var(--uiowa-space-200); border: 1px solid var(--uiowa-color-border-default); }
  .at__roles { display: grid; gap: var(--uiowa-space-100); }
  .at__roles summary { cursor: pointer; font-weight: var(--uiowa-typography-font-weight-medium); }
  .at__roles summary + div { margin-block-start: var(--uiowa-type-space-compact); }
  .at__size { white-space: nowrap; }
  .at__class { display: block; white-space: nowrap; }
`;

export default {
  title: 'Tokens (typography)',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen', docs: { source: { code: null } } },
};

export const ApplyingTypography = {
  name: 'Applying typography',
  render: () => ({
    setup() {
      return {
        css, hierarchies: HIERARCHY_ROWS, rolePanels: ROLE_PANELS, gapRows: GAP_ROWS, underHeadline: UNDER_HEADLINE,
        outlineRows: OUTLINE_ROWS, richTextCode: RICH_TEXT_CODE, hierarchyCode: HIERARCHY_CODE, fontsLink: FONTS_LINK,
      };
    },
    template: `
      <component is="style">{{ css }}</component>
      <div class="at type-rich-text">
        <div class="type-eyebrow">Typography</div>
        <h1>Applying typography</h1>
        <p>
          Pick a hierarchy for the design, then a role for each kind of text. This page covers the roles, how to set
          them in code, the document outline, and the rules for rich text, body text and weights.
        </p>

        <h2>Hierarchies and roles</h2>
        <p>
          A design's format picks its hierarchy, and the hierarchy sets the body size. Every other role is a multiple of
          the body, so use one hierarchy's roles together. In code, the hierarchy is a class on the design and each role
          is a class on its text. Medium, for web pages and applications, is the default and needs no class.
        </p>
        <div class="at__scroll" tabindex="0" role="region" aria-label="Hierarchies">
        <table class="type-small-print">
          <thead><tr><th scope="col">Hierarchy</th><th scope="col">Class</th><th scope="col">Body</th><th scope="col">Formats</th></tr></thead>
          <tbody>
            <tr v-for="h in hierarchies" :key="h.size">
              <th scope="row">{{ h.name }}</th>
              <td><code>type-scale--{{ h.size }}</code><span v-if="h.size === 'medium'" class="at__tag">default</span></td>
              <td>{{ h.body }}</td>
              <td>{{ h.formats }}</td>
            </tr>
          </tbody>
        </table>
        </div>
        <p>The roles in each hierarchy, with their classes and tokens:</p>
        <div class="at__roles">
          <details v-for="panel in rolePanels" :key="panel.title" :open="panel.open">
            <summary>{{ panel.title }}</summary>
            <div v-html="panel.content"></div>
          </details>
        </div>
        <p>A section or a component can take its own hierarchy. The nearest hierarchy class wins:</p>
        <pre class="at__code"><code>{{ hierarchyCode }}</code></pre>
        <p>
          UIDS's stylesheets, uids.css and uids-core.css, have the classes but don't load the typefaces. Load Roboto,
          Special Gothic Condensed and Zilla Slab from Google Fonts with this link, which has every weight the styles use:
        </p>
        <pre class="at__code"><code>{{ fontsLink }}</code></pre>

        <h2>Space</h2>
        <p>
          The hierarchy class also sets three gaps, each a multiple of its body size. The role classes and rich text
          trim their text to the cap height and the baseline, so a gap runs from one line's baseline to the next line's
          cap height:
        </p>
        <div class="at__scroll" tabindex="0" role="region" aria-label="Gaps">
        <table class="type-small-print">
          <thead>
            <tr>
              <th scope="col">Gap</th><th scope="col">Custom property</th><th scope="col">Token</th><th scope="col" class="at__size">Body ×</th>
              <th v-for="h in hierarchies" :key="h.size" scope="col" class="at__size">{{ h.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="g in gapRows" :key="g.token">
              <th scope="row">{{ g.name }}</th>
              <td><code class="at__class">{{ g.property }}</code></td>
              <td><code class="at__class">{{ g.token }}</code></td>
              <td>{{ g.multiple }}×</td>
              <td v-for="s in g.sizes" :key="s.size" class="at__size">{{ s.px }}px</td>
            </tr>
          </tbody>
        </table>
        </div>
        <p>Which gap goes where:</p>
        <ul>
          <li>Related between text that belongs together, such as related paragraphs or supporting details.</li>
          <li>Break between sections or groups of content.</li>
          <li>
            Under a headline, half its own size, <code>typography.scale.under-headline</code>, so the gap grows with the
            headline: on Medium, {{ underHeadline[0] }} under the Headline, the same as Break, {{ underHeadline[1] }}
            under Headline 6× and {{ underHeadline[2] }} under 8×.
          </li>
          <li>
            Related under a subhead. In a dense layout with several groups, Compact under each subhead keeps the groups
            distinct.
          </li>
          <li>Compact between a paragraph and the list it introduces.</li>
        </ul>

        <h2>Document outline</h2>
        <p>Where an author picks only a heading level, as in rich text, each level takes a role by default. On Medium:</p>
        <div class="at__scroll" tabindex="0" role="region" aria-label="Document outline">
        <table class="type-small-print">
          <thead>
            <tr>
              <th scope="col">Level</th><th scope="col">Role</th><th scope="col">Class</th><th scope="col">Face and weight</th>
              <th scope="col">Size / leading</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="o in outlineRows" :key="o.level">
              <th scope="row">{{ o.level }}</th>
              <td>{{ o.name }}</td>
              <td><code v-for="c in o.classes" :key="c" class="at__class">{{ c }}</code></td>
              <td>{{ o.face }}</td>
              <td class="at__size">{{ o.size }}</td>
            </tr>
          </tbody>
        </table>
        </div>
        <p>
          h3 to h6 share Subhead 2 at its emphasis weight, so they read as headings. The outline is only the default: a
          design picks a role first, and components keep their own heading styles.
        </p>
        <p>
          In rich text, <code>type-rich-text</code> adds the outline, so the headings need no classes. This sample is set
          that way, on Medium:
        </p>
        <div class="at__sample type-rich-text" role="img" aria-label="Sample: h1 to h4 set in type-rich-text, each naming its level and role">
          <h1>h1 · Headline</h1>
          <p>The gap under the h1 is half its size.</p>
          <h2>h2 · Subhead</h2>
          <p>Break above the h2 starts a section, and Related sits under it.</p>
          <h3>h3 · Subhead 2, emphasis</h3>
          <p>h3 to h6 take Subhead 2 at its emphasis weight.</p>
          <h4>h4 · Subhead 2, emphasis</h4>
          <p>The h4 looks the same as the h3.</p>
        </div>
        <p>Elsewhere, put each level's class on it, such as <code>&lt;h2 class="type-subhead"&gt;</code>.</p>

        <h2>Rich text</h2>
        <p>
          Put rich text, such as a WYSIWYG editor's, inside <code>type-rich-text</code>. Its headings then take the
          document outline, and its paragraphs and lists Body, with no classes. This page is set that way.
        </p>
        <pre class="at__code"><code>{{ richTextCode }}</code></pre>
        <p>
          Rich text takes the hierarchy it sits in: Medium, unless a hierarchy class on it or around it sets another. The
          class styles only its own children: components inside rich text keep their own styles, and a role class on a heading, such as
          <code>type-headline</code>, still wins. Between blocks the gap is Related, and Compact between a paragraph and
          the list it introduces; below the h1 it's half the h1, and above a heading that starts a section, Break.
        </p>

        <h2>Body text</h2>
        <p>
          Body sets paragraphs and running text at the hierarchy's body size. Small print, three quarters of the body,
          sets credits, dates and fine print under it.
        </p>
        <p>
          Controls and captions take a Label: buttons, form labels, badges and bylines. The three Labels are one set for
          every hierarchy.
        </p>

        <h2>Weights and emphasis</h2>
        <p>
          Each role carries its weight, so use the classes rather than setting weights: 600 for the Eyebrow, the
          Headlines and the Subhead; 400 for Body, Small print and Subhead 2; 500 for the Labels.
        </p>
        <p>
          Subhead 2 has one emphasis, 500: a heading set in Subhead 2, and the line that leads a details group, such as
          the date. Set it with <code>type-subhead-2--emphasis</code>, on the element or on a span for part of a line. A
          style is a class, not a tag: keep <code>strong</code> and <code>b</code> for real emphasis.
        </p>

        <h2>Visual hierarchy</h2>
        <p>
          Hierarchy comes from the steps between roles, each a multiple of the body: Headline 4×, Subhead 2×, Subhead 2
          and Eyebrow 1.5×, Body 1×, Small print 0.75×. The faces add to it: Special Gothic Condensed for the Headline and
          Eyebrow, Zilla Slab for the Subhead, Roboto for the rest. Within a design the body size stays put. For a bigger
          statement, step the Headline to 6× or 8×; for density, drop roles rather than shrink the text.
        </p>
      </div>
    `,
  }),
};
