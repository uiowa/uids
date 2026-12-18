# Changelog

Notable changes to UIDS, grouped by release, newest first. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

When a change alters a rendered value, list the old value and the new one. A design
system built from UIDS should be able to catch up using this file alone.

## [5.0.0-alpha.2](https://github.com/uiowa/uids/compare/v5.0.0-alpha.1...v5.0.0-alpha.2)

### Added

- Brand bar `site_name`, `site_url`, and `site_name_element` props. `site_name` renders
  the site name after the logo as `.site-name`; `site_url` wraps the name in a link. Set
  `site_name_element` to `span` when the page has its own `<h1>`; it accepts `h1`
  (default) or `span`. The default slot now follows the site name.
- Brand bar `.iowa-bar__content` wrapper around the default slot, rendered only when the
  slot has content. It is a flex row at the end of the site name's row at every width,
  vertically centered; below md the site name wraps to make room for it.
- Brand bar `.iowa-bar__logo` wrapper around the logo. Below md it fills the row with
  the logo tab's black (`--uiowa-logo-background`); at md and up it is
  `display: contents` and has no effect on layout. Markup copied from the brand bar
  needs this wrapper, or the black stops at the edge of the logo tab below md.
- Brand bar `size` prop, replacing `narrow`. It accepts `large` (default, no class),
  `medium` (`.iowa-bar--medium`), or `small` (`.iowa-bar--small`). Small is the former
  narrow bar. Medium uses the same compact bar as small, with a site name of 1.45rem
  (`typography.font-size.145`) at every width; small's is 1.2rem.
- `.border--bottom` utility: a bottom border in the same color as `.border`
  (`--uiowa-color-border`). SiteNow's `uids_base` defines a class with the same name in
  `rgba(0, 0, 0, 0.25)` ([#714](https://github.com/uiowa/uids/issues/714)).

#### Design tokens

| Group | Tokens |
| --- | --- |
| Breakpoints | `breakpoint.xxsm` (400), `xsm` (600), `sm` (768), `md` (980), `lg` (1200), `standard` (1350), written to Sass as `$uiowa-breakpoint-xxsm` and so on |
| Brand bar | `brand-bar.background`; `brand-bar.site-name.color`, `font-family`, `font-weight`, `font-size`, `line-height` |
| Logo | `logo.text.color`, `logo.subtext.color`, `logo.background` |
| Line height | `typography.line-height.100` (1), used by `brand-bar.site-name.line-height` so the site name keeps its line height of 1 |
| Type scale | `typography.scale.compact` (1), `related` (1.5) and `break` (2): in each hierarchy, a gap is the body size times one of these; `typography.scale.under-headline` (0.5): the gap under a headline, half the headline's own size |
| Highlight | `typography.highlight.headline.padding` (0.1) and `.leading` (0.05); `typography.highlight.subhead.above` (0.32), `.below` (0.16) and `.bleed` (0.08): multiples of the role's own font size |
| Typography roles | `typography.headline`, `headline-6x`, `headline-8x`, `eyebrow`, `subhead`, `subhead-2` and `small-print`, each once: a `multiple` of the body size with `fontFamily`, `fontWeight`, `lineHeight` and `letterSpacing`, and a hierarchy group only where a value differs (Subhead's `lineHeight` in `small`, Subhead 2's in `large`); `typography.body`, the Body role's values and the three body sizes `small`, `medium` and `large`; `typography.label` `large`, `medium` and `small`, each with its own `fontSize` from Body Medium. Subhead 2 also carries `fontWeightEmphasis`, Medium; faces through `typography.typeface.display`, `slab` and `sans` |
| Typography primitives | `typography.font-family.special-gothic-condensed`; `typography.font-size.74`, `.89`, `.104`, `.119`, `.150`; `typography.line-height.090`, `.110`, `.120`, `.150` |

- Token extensions for component authors: `edu.uiowa.variant` re-points a token under a
  variant's selector, `edu.uiowa.variants` maps a variant to a selector other than
  `.{component}--{variant}`, and `edu.uiowa.responsive` re-points a token at a
  breakpoint. `edu.uiowa.fluid` also applies to a standalone `font-size` token and takes
  token references for its viewports. See `src/tokens/README.md`.
- Component tokens ship with their component, not with the core tokens. Each file in
  `src/tokens/components/` compiles to its own Sass partial,
  `src/scss/abstracts/tokens/_{component}.scss`, which the component's SCSS uses. The
  `brand-bar.*` and `logo.*` tokens are in `dist/components/brand-bar.css` (which also
  uses the logo's) and `dist/components/logo.css`, and once in `dist/uids.css`. They are
  not in `dist/tokens.css` or `dist/uids-core.css`. To use a component's tokens, load
  its CSS alongside `uids-core.css`.

The typography roles are Headline, Eyebrow, Subhead, Subhead 2, Body and Small Print in three hierarchies,
Small, Medium and Large, with the Headline also at 6× and 8× (`headline-6x`, `headline-8x`,
leading 0.9), and Label in Large, Medium and Small: 27 styles. Eyebrow, the label above a title, is Special Gothic
Condensed in uppercase, which `.type-eyebrow` sets. They sit beside today's heading, intro and size tokens, and
`typography.body` is now the Body role. No component uses them yet, and of today's classes only the two intro
classes take them: see Changed for both. UIDS's CSS does not load Special Gothic
Condensed: it is Google's Special Gothic at width 75, weight 600, which Storybook loads with
`https://fonts.googleapis.com/css2?family=Special+Gothic:wdth,wght@75,600&display=swap`. Body Small, Medium and Large are the three body sizes, 16px, 19px and 24px (12,
14.25 and 18pt), and each names a hierarchy that every design chooses from:
the Small, Medium or Large of every other family is a multiple of the body size
of the same name, so a hierarchy's styles are used together and the math is done. Small is
for dense application screens and data tools, and letters, forms and covers in print, Medium for web
pages and applications, video, the letter-size flyer and poster, and Large for the digital ad, web banner,
digital signs and 11 × 17 poster. Print and slides also use X-Small (a 9.5pt body) and X-Large (27pt),
which have no tokens or classes: `llms/typography.md` lists their sizes. Headline 4×, Eyebrow 1.5×, Subhead 2×, Subhead 2 1.5× and Small Print 0.75×; the Labels are
one set for every hierarchy, 0.875×, 0.75× and 0.625× of Body Medium. Headline is Special Gothic
Condensed, Subhead Zilla Slab, and Subhead 2, Body, Small Print and Label Roboto. Each role is held once, as base + multiples: its own tokens and a multiple of the body size
(`typography.headline.multiple` is 4), with a hierarchy group only where a value differs, so the 27 styles take
60 tokens, Labels included. The Labels' sizes
are written as plain sizes. Body text gets bigger or smaller only by picking
another hierarchy. Text is spaced with the hierarchy's three gaps, its body size times `typography.scale.compact`, `.related` and `.break`, measured from baseline to cap height: Related between things that belong together, Break between groups, and Compact between a heading and its own text where a component sets them tight, and between a paragraph and the list it introduces. The gap
under a title is half the title (`typography.scale.under-headline`); a heading is a Related step above its own text, or a Compact step where a
component sets it tight, such as the title of an item in a list, card or schedule; and repeating
sections are a Break apart. Subhead 2 is Regular by default (`fontWeight`); its
`fontWeightEmphasis`, Medium, is an option for a line the designer wants to stand out, such as the date
that leads a details group. A highlight on chosen headline words is a box from cap height to baseline plus 0.1× the headline size on all four sides, with 0.05× more leading per line; the subhead's band runs from 0.32× the subhead size above the baseline to 0.16× below it, 0.08× past the text.

- The typography roles as classes. A hierarchy class, `.type-scale--small`, `--medium` or `--large`, on a
  design, a section or a component sets the body size, the gaps (`--uiowa-type-space-compact`,
  `--uiowa-type-space-related` and `--uiowa-type-space-break`) and the values that hierarchy overrides;
  Medium's also sit on `:root`, so Medium is the default and needs no class, and the nearest hierarchy class
  wins. A role class, `.type-headline` through `.type-small-print`, is its role's family, weight, size, line
  height and letter spacing, the size being the body size times the role's multiple. The Labels are
  `.type-label--large`, `--medium` and `--small`. No role class sets a margin. The eyebrow class adds
  uppercase. `.type-subhead-2--emphasis` sets Subhead 2's emphasis weight, and a `strong` or `b` inside
  `.type-subhead-2` takes it too. The classes are written in `src/scss/base/_type-roles.scss`. Headings keep
  their own styles, except inside `.type-rich-text`, the container for rich text: there, with no classes, the
  h1 is the Headline, the h2 the Subhead, and h3 to h6 Subhead 2 at its emphasis weight, all in the hierarchy
  the rich text sits in, Medium by default; paragraphs and lists are Body; and the gaps between blocks are
  Related, with Compact between a paragraph and the list it introduces, half the h1 below the h1, and Break
  above a heading that starts a section. The role classes, the Labels aside, and rich text's headings,
  paragraphs and lists trim their text to the cap height and the baseline (`text-box: trim-both cap
  alphabetic`), so a gap measures from one line's baseline to the next line's cap height.
- `.element--intro`, the intro under a page's title: Subhead 2 at its regular weight at the Subhead's size, in the
  hierarchy it sits in, Roboto 400 at 38px (2.375rem) / 1.3 on Medium, the h2's size. It replaces
  `.element--light-intro` and `.element--bold-intro`, which set the same style: see Deprecated.
- `llms.txt` and `typography.md`, UIDS's typography as plain text for readers that can't run the docs
  site, such as a web chat: the hierarchy each format takes, each hierarchy's styles in px and pt with
  their classes, its gaps, and one Google Fonts link for the faces. They're kept by hand in `llms/`, and
  Storybook serves them at its root.
- A Storybook Tokens (typography) page, Applying typography: each hierarchy's formats, body size and roles with
  their classes and tokens, the gaps and where each goes, the document outline with a sample, and the rules for
  rich text, body text and weights.

### Changed

- The brand bar's own background (`brand-bar.background`,
  `--uiowa-brand-bar-background`) is gold at every width; below md it was black. The
  bar looks the same: below md the black now comes from `.iowa-bar__logo`, and the site
  name and slot content sit on the bar's gold with no background of their own.
- The logo tab (`.logo--tab`) centers its logo with flexbox, and `.logo-icon` is
  `display: block`. All tab padding is removed (was `25px 1.25rem`, `25px` at md, and
  `23px 20px` at the page container; Health Care `20px 1.25rem`, then `23px 22px` at
  md). Tab sizes are unchanged. The Health Care logo moves: below md, 1px up; at md,
  3.7px right and, outside the brand bar, 3.5px down. Other logos move by half a pixel
  or less. Styles that set padding on `.logo--tab` now shrink the area the logo centers
  in.
- The brand bar no longer sets padding on the logo tab, except `padding-top: 7px` at the
  page container on the default bar (was `27px 20px 20px`), which keeps the logo 27px
  from the top of the hanging tab. Removed: `padding-top: 27px` at md on the Health Care
  bar and `padding: 15px` at md on the narrow (now small) bar.
- The logo links only when given the new `url` prop; without it, the logo renders no
  `<a>`. The brand bar and footer pass `https://uiowa.edu`, or `https://uihealthcare.org`
  with `healthcare`, so they still link. The logo dims to 0.7 opacity on hover and focus
  only when linked; focus was 0.5. The SVG takes its accessible name from `aria-label`
  in place of `aria-labelledby`, a `<title>`, and a visually hidden div.
- Typography composite members reference the tokens they are built from instead of
  repeating their values. For example, `--uiowa-typography-body-font-family` is
  `var(--uiowa-typography-typeface-sans)` (was `Roboto, sans-serif`), and each
  `letter-spacing` member is `var(--uiowa-typography-letter-spacing-normal)` (was `0px`).
  Fluid font sizes keep their `clamp()` values. Computed values are unchanged.
- The brand bar site name (`.site-name`) takes its sizes from the font-size scale
  (`brand-bar.site-name.font-size`): 1.65rem below md (was 1.8rem), 1.95rem at md (was
  2rem), and 2.2rem at the page container (unchanged).
- On the small (formerly narrow) brand bar, the site name is 1.2rem at every width (was
  1rem).
- On the small (formerly narrow) Health Care brand bar, the logo below md is 32px tall
  (was 33px). The narrow bar's own height is removed, so the logo takes the Health Care
  logo's height.
- The brand bar's site-name styles, and the `brand-bar.site-name.*` tokens, apply only
  to `.iowa-bar .site-name`. Before, `brand-bar.css` styled every `.site-name` on the
  page. A `.site-name` outside the brand bar no longer gets its flex layout, margins,
  font family, size, weight, line height, or link color.
- The footer site name (`.footer .site-name`) sets its own line height of 1. It looks
  the same whether or not `brand-bar.css` is loaded. Without `brand-bar.css` its line
  height was the body's 1.15.
- The Storybook Tokens page lists the semantic breakpoints `breakpoint.xxsm` to
  `breakpoint.standard` in place of `layout.breakpoint.standard`.
- Node 26 is the minimum supported version.
- The `vue` dependency requires 3.5.42 or later, which fixes an XSS in server-side
  rendering.
- `.element--light-intro` and `.element--bold-intro`, the intro under a page's title, both set Subhead 2 at its
  regular weight at the Subhead's size, in the hierarchy they sit in: on Medium, Roboto 400 at 38px (2.375rem) / 1.3,
  the h2's size. `.element--light-intro` was Roboto 300 at 25.6px to 33.6px / 1.4, and `.element--bold-intro` Zilla
  Slab 600 at 25.6px to 35.2px / 1.3, each growing between 600 and 1310px wide. The `typography.intro-light` and
  `intro-bold` tokens are unchanged, and the classes no longer read them.

#### Typography tokens

`typography.body` is now the Body role: its family, weight, line height and letter spacing, and the three body
sizes. The paragraph style it held, once a composite, is now five tokens under `typography.paragraph`, and UIDS's
`p` and `$content-font-size` read them there, so paragraphs render as before. Code outside UIDS that reads the
old names changes:

| Custom property | Was | Now |
| --- | --- | --- |
| `--uiowa-typography-body-font-size` | 1.2rem | Gone: the paragraph's is `--uiowa-typography-paragraph-font-size`; the body sizes are `--uiowa-typography-body-small-font-size`, `-medium-font-size` and `-large-font-size` |
| `--uiowa-typography-body-line-height` | 1.7 | 1.5, the Body role's; the paragraph's 1.7 is `--uiowa-typography-paragraph-line-height` |
| `--uiowa-typography-body-font-family`, `-font-weight`, `-letter-spacing` | Roboto, normal, normal | The same values, now the Body role's |

### Deprecated

- `.element--light-intro` and `.element--bold-intro`. Use `.element--intro`, which sets the same style. Both still
  work, and will be removed in a future major release.

### Removed

- The brand bar's second row: the `second_row_content` slot and `.iowa-bar__below`
  styles. Filling the slot no longer applies `.iowa-bar--narrow`; pass `size="small"`
  instead. Pass the site name with `site_name`. No replacement for a second row.
- The brand bar's `narrow` prop and `.iowa-bar--narrow` class. Use `size="small"` and
  `.iowa-bar--small`.
- The logo's `id` prop, used only to label the SVG. No replacement.
- The brand bar's `.parent-site-name` styles (light weight; a gold row below md;
  inline after the logo at md and up). The footer keeps its own `.parent-site-name`
  styles. No replacement in the brand bar.
- `layout.breakpoint.standard` and its Sass variable `$uiowa-layout-breakpoint-standard`.
  Use `breakpoint.standard` (`$uiowa-breakpoint-standard`), also 1350px.
- The `logo.minWidth` token (`--uiowa-logo-min-width`, 85px) and its section on the
  Storybook Tokens page. No UIDS style used it. No replacement.

## [5.0.0-alpha.1](https://github.com/uiowa/uids/compare/v5.0.0-alpha.0...v5.0.0-alpha.1)


### Added

#### Design tokens

| Group | Tokens |
| --- | --- |
| Stroke widths | `stroke.width.1`, `.2`, `.4`, `.5`, `.6`, `.8`; `stroke.width.default` (1px) and `stroke.width.focused` (2px) |
| Radius | `radius.3`, `radius.full` |
| Shadows | `shadow.inset` (form fields), `shadow.raised` (the toggle knob) |
| Motion | `duration.150`, `.250`, `.400`; `motion.duration.fast`, `medium`, `slow`; `easing.standard`, `overshoot` |
| Breakpoints | `breakpoint.400`, `.600`, `.768`, `.930`, `.980`, `.1200`, `.1350`; `layout.breakpoint.standard` (1350) |
| Form heights | `form.height.medium` (48px), `form.height.large` (64px) |
| Colors | `color.border.strong`, `color.border.strong-inverse`; `color.alpha.black-150`, `black-200`, `black-425`, `white-425`; `color.accent.blue` |
| Data visualization | `color.data-visualization.categorical.1` to `.12`, assigned in numerical order, each pointing at a palette color; the palette gains `color.green-light`, `purple`, `cyan`, `olive`, `rose`, `gray-warm`, and `gray-cool` for them |
| Logo | `logo.minWidth` (85px) |

Breakpoints have no custom properties, because a media query can't read one. The build
writes them to Sass, in rem.

- Storybook Tokens pages for Borders and shapes, Shadows, and Motion. Space and layout
  gains form heights, the logo minimum, and the breakpoints.

### Changed

- Stat text inherits the nearest background’s text color. Titles on black change from
  gold to white; supporting text changes from gray to white on black and black on white.
  Nested stats follow the nearest background instead of matching an outer black ancestor.
- Tables establish their own default link token. Links in white cells stay blue
  regardless of the surrounding background.
- `.button--small` and `.button--full-width` use the small and full-width button
  styles. Inside `.form`, they keep `font-size: 1.05rem` and `width: 100%`, respectively.
  With the button stylesheet loaded, `.bttn.button--small` horizontal padding changes
  from `2rem` to `1rem`. Existing `.bttn--small` and `.bttn--full` modifiers remain supported.
- Component documentation now describes Vue 3 and Storybook in place of Fractal and Twig.

#### Links

| Surface | Was | Now |
| --- | --- | --- |
| White and gray | `#00558C` | `#2C6ECA` |
| Black | `#FFCD00` (gold) | `#588DD6` |

Links on gold stay black. Footer links and table caption links stay gold: they set gold
directly rather than through `--uiowa-color-link`.

`--uiowa-color-blue-dark` changes to `#2C6ECA`, and `--uiowa-color-link-inverse` now
points at `--uiowa-color-blue`.

#### Status colors

| Role | Was | Now |
| --- | --- | --- |
| Info | `#3375D1` | `#2C6ECA` |
| Info surface | `#EAF1FB` | `#EDF4FE` |
| Success surface | `#E6F4EE` | `#E8F6F0` |
| Danger surface | `#FBEAEA` | `#FFEFF1` |

Info now points at `--uiowa-color-blue-dark`, the same blue as links on light surfaces.
Affects `.badge--blue` and the `.alert--info` icon.

The info, success, and danger surfaces are a shade lighter, so links clear 4.5:1 on them.
Affects alert backgrounds, form fields and toggles with an error, and `mark.deletion`.

#### Grays

Grays that were typed as hex values now use the neutral ramp, so tables, form fields, and
the brand footer share one set of grays. Each moves to the nearest neutral step.

| Where | Was | Now |
| --- | --- | --- |
| Disabled form field background | `#E1E1E1` | `--uiowa-color-neutral-175` |
| Form field focus outline | `#8A8A8A` | `--uiowa-color-neutral-300` |
| Table borders, attribute rows | `#EEE` | `--uiowa-color-neutral-150` |
| Table borders, light | `#DDD` | `--uiowa-color-neutral-175` |
| Table borders, dark | `#7C7C7C` | `--uiowa-color-neutral-400` |
| Table caption background | `#333` | `--uiowa-color-neutral-700` |
| Footer icon links | `#999` | `--uiowa-color-neutral-300` |
| Footer separator | `#5D5656` | `--uiowa-color-neutral-500` |

The form field background stays `#FAFAFB`. The ramp has no step between white and `#F3F3F3`.

Text still clears 4.5:1: footer icon links are 6.55:1 on black.

#### Accent colors

No component uses an accent color yet.

| Token | Was | Now |
| --- | --- | --- |
| `--uiowa-color-blue` | `#3375D1` | `#588DD6` |
| `--uiowa-color-orange` | `#CC6D17` | `#E16822` |
| `--uiowa-color-magenta` | `#AA4981` | `#CE68AC` |
| `--uiowa-color-ochre` | `#C08C00` | `#B98100` |

`--uiowa-color-teal` is unchanged. `--uiowa-color-accent-blue` is new.

#### Sizes

| Element | Was | Now |
| --- | --- | --- |
| Form field | 46.4px | 48px |
| Large form field | 56px | 64px |
| Default button | 65.2px | 64px |
| Small button | 47.9px | 48px |
| Lowercase button | 59.6px | 64px |

Large, light-font, and circle buttons are unchanged.

#### Borders and corners

| Element | Was | Now |
| --- | --- | --- |
| Circle button focus ring | 3px | 2px |
| Blockquote rule | 10px | 8px |
| Alert corners | 2px | 3px |

#### Shadows

| Element | Was | Now |
| --- | --- | --- |
| Form field inset shadow | `rgba(10, 10, 10, 0.15)` | `rgba(0, 0, 0, 0.15)` |

Black at 15% instead of near-black, about 1.5 units darker on a white field.

#### Motion

Transitions use the motion tokens. The largest visible timing change is the form field
shadow, 500ms to 150ms. Other visible timings move by 150ms or less.

Eight transitions that never ran are removed instead of tokenized. They sat on elements
whose properties do not change: the stat grid, the tab background, the blockquote bars,
the banner overlay, and the circle button's ring.

#### Breakpoints

Sass breakpoints are written from the breakpoint tokens, in rem. Nothing moves at a
16px browser default font size. Five breakpoints were in px; their media queries now
move with the browser's default font size, while container queries use the fixed 16px
`:root` size. `$break-page-container` was in em and behaves as before.

### Removed

- `.tabs-collection [role="tabpanel"].is-hidden`. Use the native `hidden` attribute
  to hide a tab panel, as the tabs JavaScript already does.
- `.footer-cta__wrapper`, `.footer-cta__container`, and `.socket__container` styles for
  obsolete brand-footer wrappers, including `.footer-cta__wrapper .bttn--outline`
  and descendant menu styles. No replacement classes.
- `.grid--3-2 .stat__description`, an unused stat-layout override. Default stat
  descriptions inside `.grid--3-2` now use `width: 85%` instead of `60%` at the
  medium breakpoint and above.
- `$break-xlg` (106em) and the `xlg` option of the `breakpoint()` mixin. Nothing in UIDS
  or SiteNow used them. Write `@media (min-width: 106em)` where that width is needed.

#### Legacy class names

Replace the removed classes with the names below. Exceptions to a direct rename follow
the table.

| Removed | Replacement |
| --- | --- |
| `.bold-headline` | `.headline` |
| `.bold-headline--negative` | `.headline--negative` |
| `.bold-headline--caps` | `.headline--uppercase` |
| `.bold-headline--serif` | `.headline--serif` |
| `.bold-headline--highlight` | `.headline--highlight` |
| `.bold-headline--underline` | `.headline--underline` |
| `.block-padding__top`, `__right`, `__bottom`, `__left` and their `--minimal` modifiers | the same suffix on `.element--padding` |
| `.block-padding__all`, `__all--extra`, `__all--minimal` | the same suffix on `.element--padding` |
| `.block-margin__top`, `__right`, `__bottom`, `__left` | the same suffix on `.element--margin` |
| `.block-margin__top--extra`, `.block-margin__bottom--extra` | `.element--margin__top--extra`, `.element--margin__bottom--extra` |
| `.uids-component--circle-list` | `.element--circle-list` |
| `.uids-component--bold-intro` | `.element--bold-intro` |
| `.uids-component--light-intro` | `.element--light-intro` |
| `.uids-component--gray` ancestor of `.element--circle-list` | `.bg--gray` |
| `.visually-hidden` | `.element-invisible` |
| `.flex--center` | `.element--flex-center` |
| `.flex--left` | `.element--flex-left` |
| `.blockquote-center` | `.blockquote--center` |
| `.blockquote-right` | `.blockquote--right` |
| `.bg-pattern--brain` | `.bg--white--pattern--brain` |
| `.bg-pattern--brain-black` | `.bg--black--pattern--brain` |
| `.bg-pattern--brain-reversed` | `.bg--gold--pattern--brain` |

- Move `.blockquote-center` and `.blockquote-right` from the wrapper to the blockquote
  element, using `.blockquote--center` and `.blockquote--right`.
  Plain alignment rules match. The 4.x Vue blockquote component already uses the
  replacement classes, including for image layouts.
- Replace `.bg-pattern--brain*` ancestors with the matching `.bg--*--pattern--brain`
  classes. The replacements preserve the removed descendant declarations and also apply
  the background images and each surface's background, text, link, and border colors.
  The removed selectors only applied descendant styles.
- `.cta__wrapper.element--left .bold-headline` sizing and margin overrides are removed.
  Replacing `.bold-headline` with `.headline` changes `font-size` from `2.5rem` to
  `2.8rem` and `margin-bottom` from `var(--uiowa-space-50)` (`0.5rem`) to `0`.
- Replacing `.bold-headline--highlight.bold-headline--serif` with
  `.headline--highlight.headline--serif` changes span padding from `0.85rem 1rem` to
  `0.2rem 1rem 0.5rem` through an existing canonical rule.
- Uppercase highlights inside `.headline__heading` retain their styling after the rename.
  `.headline--uppercase` also styles spans inside `.headline__text`; the old
  `.bold-headline--caps` class only styled spans inside `.headline__heading`.
  The additional spans gain highlight colors, `display: inline-block`, top and bottom
  margins of `0.8rem`, and padding of `0.4rem 1.2rem 0.8rem`.
- Replacing `.bold-headline` with `.headline` can activate existing banner and card
  headline rules that did not apply to the legacy class.
- Replacing a circle-list ancestor's `.uids-component--gray` with `.bg--gray`
  preserves the circle's inset shadow. With background styles loaded, `.bg--gray`
  also applies `background-color: var(--uiowa-color-background-gray)` and the gray
  surface's text, link, and border colors.
- Replacing `.flex--center` or `.flex--left` preserves the utility declarations,
  but can activate existing stat component rules. `.element--flex-center` also
  excludes horizontal stats from the `.stat--horizontal:not(.element--flex-center)`
  layout rules.
- `.element-invisible` preserves UIDS's visually hidden declarations. It does not
  provide focus-reveal rules for `.visually-hidden.focusable`; preserve any such
  behavior supplied by other stylesheets when migrating focusable elements.
- The unused `.bold-headline--caps .headline__headline span` selector is removed.

### Fixed

- Horizontal stats on a gold background, 980 to 1350px wide: the rule above the content
  was gold on gold. It now shows in black.
- Background patterns in the compiled CSS (`dist/uids.css`) pointed at
  `../../assets/images/`, which does not exist relative to `dist/`, so every pattern
  404ed. The build now copies the pattern images to `dist/images/`, and `$imgpath`
  defaults to `images`. Sass builds that set `$imgpath` are unaffected; Sass builds that
  relied on the old default must now set it or copy the images next to their CSS.

## [5.0.0-alpha.0](https://github.com/uiowa/uids/releases/tag/v5.0.0-alpha.0)

First release of the 5.x line. 5.x starts as a copy of 4.x, so every value below is
stated against 4.0.1. The major version reflects rendered changes to spacing, heading
sizes, status colors, and grays.

### Added

- `--uiowa-color-text`, `--uiowa-color-link`, and `--uiowa-color-border` resolve against
  the nearest `bg--*` ancestor.
- `font-family` is now declared on `h2` through `h6`, `p`, `.uids-component--light-intro`,
  and `.element--light-intro`; `font-weight` on `h3` and `p`. The values match what those
  elements already inherited.
- A Storybook `Tokens` section with Colors, Typography, and Space and layout pages, each
  reading the custom properties out of the loaded stylesheets and rendering every token
  through itself.
- A Storybook `Showcase/Web page` story that builds a full page out of existing
  components.
- Package subpath exports, so a JS build system can reach the CSS and the token source
  by specifier rather than by relative path:

  | Specifier | File |
  | --- | --- |
  | `uids/uids.css` | the full stylesheet |
  | `uids/uids-core.css` | reset, base HTML, and custom properties |
  | `uids/tokens.css` | custom properties alone |
  | `uids/components/<name>.css` | one component |
  | `uids/scss/<path>` | Sass source |
  | `uids/tokens/<tier>/<group>.json` | DTCG token source |

  The `.css` specifiers need `dist/`, which is gitignored, so they do not resolve from a
  git-URL install. Publishing a release now attaches an installable tarball carrying both
  `dist/` and `src/`, and depending on that asset resolves everything:

  ```json
  "@uiowa/uids": "https://github.com/uiowa/uids/releases/download/v5.0.0/uids-5.0.0.tgz"
  ```

#### Design tokens

`src/tokens/` is the source of truth for color, typography, space, and layout values.
The build compiles them to generated Sass source and publishes the resulting custom
properties as `dist/tokens.css`.

### Changed

- Token generation now uses Style Dictionary on Node 22. Token source and generated
  custom-property names use their full token paths; Node 22 is the minimum supported
  version.
- Release packages now contain the compiled CSS, Sass and token source, and the assets
  required by the Sass source.
- Serif headings take the sans size. `.headline--serif` and `.bold-headline--serif` still
  set Zilla Slab, but no longer carry their own `font-size` at `h2` through `h6`. They
  now render slightly larger at narrow viewports and slightly smaller at wide ones.
- Sass variables such as `$success` and `$container-width` hold `var()` references rather
  than literals, so Sass color and math functions cannot operate on them. A calculation
  needs the raw token value.
- Component and shared CSS now references the existing color tokens for white, black,
  gold, and gray where their roles are clear. These replacements preserve the current colors.

#### Spacing scale

Sass spacing variables now point at steps on a 4px grid, affecting padding and margin on
cards, alerts, tables, buttons, forms, and menus.

| Variable | Was | Now |
| --- | --- | --- |
| `$xsm` | `0.325rem` (5.2px) | `0.25rem` (4px) |
| `$sm` | `0.625rem` (10px) | `0.5rem` (8px) |
| `$md` | `1.05rem` (16.8px) | `1rem` (16px) |
| `$lg` | `1.875rem` (30px) | `2rem` (32px) |

#### Heading sizes

Every heading is fluid and every minimum is unchanged. The maximum moves at each level,
and `h6` becomes fluid rather than fixed.

| Level | Was | Now |
| --- | --- | --- |
| `h1` | `clamp(2.3rem, 2.3662vw + 1.4127rem, 3.35rem)` | `clamp(2.3rem, calc(1.6967vw + 1.6637rem), 3.0529rem)` |
| `h2` | `clamp(1.95rem, 0.7887vw + 1.6542rem, 2.3rem)` | `clamp(1.95rem, calc(1.1202vw + 1.5299rem), 2.4471rem)` |
| `h3` | `clamp(1.65rem, 0.5915vw + 1.4282rem, 1.9125rem)` | `clamp(1.65rem, calc(0.6903vw + 1.3911rem), 1.9563rem)` |
| `h4` | `clamp(1.45rem, 0.338vw + 1.3232rem, 1.6rem)` | `clamp(1.45rem, calc(0.4401vw + 1.285rem), 1.6453rem)` |
| `h5` | `clamp(1.3rem, 0.2254vw + 1.2155rem, 1.4rem)` | `clamp(1.3rem, calc(0.2734vw + 1.1975rem), 1.4213rem)` |
| `h6` | `1.2rem` | `clamp(1.2rem, calc(0.1728vw + 1.1352rem), 1.2767rem)` |

`h1` also gains `line-height: 1.15`, which was `unset`.

#### Status colors

| Role | Was | Now |
| --- | --- | --- |
| Info | `#00558C` | `#3375D1` |
| Info surface | `#ECF7FF` | `#EAF1FB` |
| Success | `#00664F` | `#0E6B4D` |
| Success surface | `#EAFFFA` | `#E6F4EE` |
| Warning | `#BD472A` | `#8B6B13` |
| Warning surface | `#FFF7D8` | `#FBF3DC` |
| Danger | `#BD472A` | `#C0392B` |
| Danger surface | `#F7E2DC` | `#FBEAEA` |

Warning previously rendered in the same red as danger. It is now an ochre that reaches
4.5:1 on its own surface.

Affects `.alert--info`, `.alert--success`, `.alert--warning`, `.alert--danger` and their
`.fa-circle` icons, `.badge--blue`, `.badge--green`, `.badge--orange`, `mark.deletion`,
and the form error states.

#### Grays

Neutral steps moved to the values in the brand Foundations palette. Components now use
the canonical neutral tokens.

| Role | Property | Was | Now |
| --- | --- | --- | --- |
| Light | `--uiowa-color-neutral-200` | `#CACACA` | `#BCBEC0` |
| Mid | `--uiowa-color-neutral-300` | `#9A9A9A` | `#8D9094` |
| Default | `--uiowa-color-neutral-400` | `#737373` | `#777A7F` |

Affects `.form-item--toggle input`, `.menu li a:after`, `.form select[multiple]`, and the
form focus shadow.

#### Background contexts

Every `bg--*` class still exists and still takes the same fill. What changed is how
content inside one gets its color. Each surface re-points `--uiowa-color-text`,
`--uiowa-color-link` and `--uiowa-color-border`, and inheritance carries the choice down.

An element now takes its colors from the nearest background ancestor at any nesting depth.
Before, the stylesheet handled only explicit nesting levels, and deeper nesting fell back
to the outermost background.

Selector text changed from `.bg--black` to `[class*="bg--black"]`, which also matches the
pattern variants such as `.bg--black--pattern--brain`. No class was added or removed.

### Removed

- Root-level compatibility aliases. Use the canonical token properties instead:

  | Removed | Replacement |
  | --- | --- |
  | `--uiowa-gold` | `--uiowa-color-brand-gold` |
  | `--uiowa-black` | `--uiowa-color-brand-black` |
  | `--brand-primary` | `--uiowa-color-brand-gold` |
  | `--brand-secondary` | `--uiowa-color-brand-black` |
  | `--uids-gray-cool` | `--uiowa-color-neutral-500` |
  | `--link-color` | `--uiowa-color-link-default` |
  | `--uids-light` | `--uiowa-color-neutral-100` |
  | `--uids-gray-mid` | `--uiowa-color-neutral-300` |
  | `--uids-gray` | `--uiowa-color-neutral-400` |
  | `--uids-gray-light` | `--uiowa-color-neutral-200` |
  | `--transparent-border` | `--uiowa-color-border-default` |
  | `--space-lg-width-gutter` | `--uiowa-space-300` |
  | `--space-md-width-gutter` | `--uiowa-space-200` |
  | `--space-sm-width-gutter` | `--uiowa-space-125` |
- Serif `font-size` overrides in `_headings.scss`, at `h2` through `h6`.
- The blanket `[class*="bg--"] *` border rule and its `:before` / `:after` counterpart.
  Nothing in UIDS had a visible border that depended on it.
- `[class*="bg--black"]` border-color overrides on `.alert`, `.border`, and `.card`,
  replaced by `--uiowa-color-border`.
- `$orange` (`#BD472A`). It was a workaround for a warning icon that was illegible in
  gold. The new warning color is legible on its own surface.
- `src/scss/abstracts/_background-mixins.scss` and `src/scss/abstracts/_placeholders.scss`.
  The `uids-dynamic-extend` and `bg-fg-colors` mixins are gone with them.
- `main`, `module`, and the `.` export. All three pointed at `dist/uids.es.js` and
  `dist/uids.umd.js`, which no script has ever built, so `import 'uids'` failed to
  resolve. It now fails with `ERR_PACKAGE_PATH_NOT_EXPORTED` instead of a missing file.
