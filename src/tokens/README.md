# Design tokens

`src/tokens/` defines UIDS global color, typography, spacing, and layout tokens.

```
src/tokens/primitives/   context-free values named by measurement or appearance
src/tokens/semantic/     purpose-named roles that may reference primitives or carry direct values
src/tokens/components/   one file per component; decisions that belong to that component
```

Token files follow [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/).

## Breakpoints

Breakpoint values are stored in px and generated as Sass rem values. Media-query rem
units use the browser's default font size; container-query rem units use the document
root font size, which UIDS fixes at 16px. At a 16px browser default the thresholds
match. A different browser default can make media and container queries switch at
different CSS-pixel widths.

## Generate

Style Dictionary compiles the primitive and semantic tokens into
`src/scss/abstracts/_tokens-generated.scss`, which `uids-core.scss` and `tokens.scss`
use. Each file in `components/` compiles to its own partial,
`src/scss/abstracts/tokens/_{component}.scss`, which only that component's SCSS uses
(see [Component tokens](#component-tokens)). Do not edit these generated files. When
changing `src/tokens/**`, run:

```
yarn build:tokens
```

`yarn build` runs this step automatically, and CI validates it. No token command is
needed for a CSS-only change. Generated token files are not committed; `prepack` runs the
build so release artifacts include the generated Sass and CSS.

## Component tokens

`src/tokens/components/` holds one file per component. A component token names a
decision that belongs to that component and that a theme or variant could change. It
always references another token; it never carries its own value.

Each file holds a single top-level group named after the file: `brand-bar.json`
defines `brand-bar`. Its tokens, with their breakpoint and variant overrides, compile
to `src/scss/abstracts/tokens/_brand-bar.scss`, not to the core tokens file. The
component's SCSS uses that partial, plus the partial of any other component whose
tokens it uses:

```scss
@use '../abstracts/tokens/brand-bar';
@use '../abstracts/tokens/logo';
```

So `dist/components/brand-bar.css` carries the brand bar's tokens, and `dist/tokens.css`
and `dist/uids-core.css` carry none. A component token may reference core tokens only,
not another component's tokens.

Which tier a component token references depends on what a mode or theme would change:

- **Color** references semantic tokens. A mode or theme re-points these, so a
  component must inherit the change. If no semantic token fits, add the role to the
  semantic tier instead of reaching for a primitive.
- **Typography** (font family, size, weight, line height) may reference primitives
  directly. Use a semantic token where one already names the role.

Give a component a token for:

- **Color.** Backgrounds, text, borders, and fills.
- **Typography.** Font family, weight, size, and line height, as separate tokens.

Leave in SCSS:

- **Sizes** that follow from the component's geometry, such as fixed heights and
  widths.
- **Alignment corrections**: nudges, negative margins, and any value derived from
  another element's size.
- **Layout switches** at a breakpoint, such as `display` or `flex-direction`.

A token is public: each one becomes a `--uiowa-*` custom property that a consumer can
set. Add one only when the SCSS uses it.

Variants and breakpoints re-point an existing token through `edu.uiowa.variant` and
`edu.uiowa.responsive`; they do not add token names. Interactive states are the
exception: hover, focus, and disabled values are named tokens.

## UIDS extensions

UIDS defines these namespaced extensions using DTCG's `$extensions` property.

### `edu.uiowa.fluid`

Adds responsive scaling to a font size. Declare it on a typography token, where it
applies to the `fontSize` member, or on a standalone dimension token whose key is
`font-size`. The generator emits the font size as a CSS `clamp()` value instead of a
reference. The extension declares `minViewport` and `maxViewport` as px or rem
dimensions, then either a `max` size in rem or `strategy: "exponential"` with a
numeric `exponent`.

### `edu.uiowa.responsive`

Re-points a token at a breakpoint. Keys are breakpoint token names and values are
token references. The generator emits each override in a `min-width` media block, so
breakpoints stay out of token names.

### `edu.uiowa.variant`

Re-points a token for a component variant. Keys are variant names and values are
token references. The generator emits each override under the variant's selector, so
variants stay out of token names:

```json
"button": {
  "$extensions": { "edu.uiowa.variants": { "black": ".bttn--black" } },
  "background": {
    "$type": "color",
    "$value": "{color.background.gold}",
    "$extensions": { "edu.uiowa.variant": { "black": "{color.background.black}" } }
  }
}
```

```css
.bttn--black {
  --uiowa-button-background: var(--uiowa-color-background-black);
}
```

The selector defaults to the BEM modifier `.{component}--{variant}`, where the
component is the token's top-level group. A group can declare `edu.uiowa.variants`
to map a variant name to a different selector, as above.

A typography token keys each override by member, so only that member is re-pointed.
The same applies to `edu.uiowa.responsive`:

```json
"$extensions": { "edu.uiowa.variant": { "narrow": { "fontSize": "{typography.font-size.100}" } } }
```

Setting the token on an ancestor does not reach a variant, because the variant
selector sets it on the element itself.

## Typography roles

The roles are base + multiples. Body Small, Medium and Large
(`typography.body.small`, `.medium`, `.large`) are body sizes, and each names a hierarchy with a class. X-Small and
X-Large (`.x-small`, `.x-large`), 9.5pt and 27pt, are for print and slides only and have no class: X-Small's line
heights are references to Small's, and X-Large's to Large's.
The other roles, the Labels aside, are each held once: their own family, weight, line height and letter
spacing, and a `multiple`, so a role's size in a hierarchy is that hierarchy's body size times the multiple. A
hierarchy group inside a role holds only what differs in that hierarchy. The gaps are the body size times
`typography.scale.compact`, `.related` and `.break`; under a headline, the gap is half the headline's own size,
`typography.scale.under-headline`. Use one hierarchy's styles together. Each body size's description lists
its formats. `typography.headline-6x` and `headline-8x` are bigger steps of the Headline, at its line height. A
headline in all caps, with any modifier, takes `typography.headline.uppercase.lineHeight`, 0.9: capitals have no
descenders. No class sets it yet. The Labels are one set for every hierarchy, `large`, `medium` and `small`,
measured from Body Medium and written as plain sizes, so they don't follow it if it changes.

The classes that apply the roles are in `src/scss/base/_type-roles.scss`. A hierarchy class on a design, a section or a
component sets the body size every role inside it multiplies. Medium is the default, so a web page needs none:

```html
<section class="type-scale--large">
  <h2 class="type-headline">…</h2>
  <p class="type-body">…</p>
</section>
```

The nearest hierarchy class wins, so a section or a component can take its own. The hierarchy classes also
set the gaps as `--uiowa-type-space-compact`, `--uiowa-type-space-related` and `--uiowa-type-space-break`. The role
classes and rich text trim their text to the cap height and the baseline (`text-box: trim-both cap alphabetic`), so
a gap measures from one line's baseline to the next line's cap height. The Labels, which aren't trimmed, are
`.type-label--large`, `--medium` and `--small`. Subhead 2's emphasis weight is `.type-subhead-2--emphasis`, on the
element or on a span for part of a line; a `strong` or `b` inside `.type-subhead-2` takes it too. The intro under a
page's title is `.type-intro`: Subhead 2 at its regular weight, at the Subhead's size, so the intro is the h2's
size in every hierarchy. It replaces `.element--light-intro` and `.element--bold-intro`, which are deprecated and keep
their own styles. A banner's or poster's lead-in is the Subhead. Rich text, where an author picks only a heading level, goes inside `.type-rich-text`: see Document outline.

`typography.paragraph` is the style UIDS's base styles set on paragraphs.

The highlight tokens are multiples of the role's own font size: em in CSS, or a line height. A highlight on chosen
headline words is a box from cap height to baseline plus `typography.highlight.headline.padding` on all four
sides. A line that carries it takes `typography.highlight.headline.lineHeight`, 1.2, or `.uppercase.lineHeight`,
1, in all caps; the headline's other lines keep their own. The subhead's band runs from
`typography.highlight.subhead.above` above the baseline to `.below` below it, and `.bleed` past the text at each
end.

## Document outline

Where an author picks only a heading level, as in rich text, each level takes a role by default, all in one
hierarchy. On Medium, the web's:

| Level | Role | Face, weight, size / leading |
| --- | --- | --- |
| h1 | Headline Medium | Special Gothic Condensed 600, 76px / 1 |
| h2 | Subhead Medium | Zilla Slab 600, 38px / 1.1 |
| h3 to h6 | Subhead 2 Medium, emphasis weight | Roboto 500, 28.5px / 1.3 |

h3 to h6 share Subhead 2 at its emphasis weight, so they read as headings. The text under them is Body Medium, 19px.
A design picks a role first and a level second, so the outline is only the default, and components keep their own
heading styles.

Put rich text inside `.type-rich-text`. Its headings then take the outline, and its paragraphs and lists Body, with no
classes:

```html
<div class="type-rich-text">
  <h2>…</h2>
  <p>…</p>
</div>
```

`.type-rich-text` styles only its own children, so components inside it keep their own styles, and a role class on a
heading still wins. A heading with a component class, such as `.headline--serif`, still takes its level's role, with
the class's styles on top: it keeps its serif face at the level's size. The old heading classes are the exception: on
a heading inside it, `.h2` to `.h6` keep their 32px top margin, and `.h1.headline--serif` keeps the old h1, so leave
them off. Between blocks the gap is Related, and Compact
between a paragraph and the list it introduces; below the h1 it is half the h1, and above a heading that starts a
section, Break. Rich text takes the hierarchy it sits in: Medium, unless a hierarchy class on it or around it sets
another. Keep `.type-rich-text` out of UIDS components for now: their padding allows for untrimmed text, so trimmed
text sits tight against their edges.

Outside rich text, put each level's role class on it: `type-headline` on the h1, `type-subhead` on the h2, and
`type-subhead-2 type-subhead-2--emphasis` on h3 to h6. The role classes set no margins, so an h2 to h6 that isn't
the first child keeps the old heading styles' 32px top margin. A component that sets its own gaps has to outrank
`h2:not(:first-child)`, as `.card` does.
