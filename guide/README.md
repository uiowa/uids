# The UIDS guide

The guide is the design system's documentation site. It is published at the site root, beside
Storybook at `/storybook/`.

Pages are Markdown. The frame around them (header, menu, outline, Display menu, footer) comes
from the AIS docs layer, the package `@ais-public/ais-nuxt-docs`, on
[Nuxt Content](https://content.nuxt.com). The layer's README covers what a page can use. After
an install it is at `guide/node_modules/@ais-public/ais-nuxt-docs/README.md`.

## Run it

From the repository root, on Node 26:

```bash
yarn guide
```

This builds UIDS's tokens and CSS, installs the guide's packages and starts a dev server at
<http://localhost:5051>. The guide uses Yarn like the rest of the repository, but it is its own
Yarn project, with its own packages and `yarn.lock`. `.yarnrc.yml` says where the AIS layer's
package comes from.

The CSS goes to `www/dist/css/`, and the dev server serves it from there. It is built once, at
the start. After a change to UIDS's SCSS, run `yarn guide:css` and reload the page.

Storybook embeds need the root build's Storybook. Run `yarn production` once to make it in
`www/storybook/`. Until then, an embed shows a note in place of its story.

## Build it

```bash
yarn production
```

This builds Storybook into `www/storybook/`, UIDS's CSS into `www/dist/css/`, and the guide into
`www/`. To look at the result:

```bash
python3 -m http.server 5050 --directory www
```

`BASE_URL` sets the path the site is served under. A pull request's preview is built with
`BASE_URL=/branches/<branch>/`.

## Add or change a page

- A page is a Markdown file in `content/pages/`. Its path is its address:
  `content/pages/components/alert.md` is `/components/alert`.
- The menu is `content/navigation.yml`. A page that is not in the menu is still published.
- `content/drafts/` holds pages that are not published.
- A block that Markdown cannot write is a component in `app/components/content/`. A page uses
  it by name: `::font-section` is `FontSection.vue`. Each component's first comment says what
  it takes.
- A component can use UIDS's own Vue components from `src/components/`, as `FontRoles.vue`
  does with Card and Grid. Import them in the component, not in Markdown: text that Markdown
  passes to a component is wrapped in a paragraph. Their styles are compiled with the root's
  Sass, so the root's packages must be installed (`yarn`).
- Images go in `public/images/`.

## Styles

`app/assets/css/docs.css` lists the stylesheets in the order they apply.

| File | What it holds |
| --- | --- |
| `frame.css` | The frame's type and spacing, set from UIDS tokens |
| `pages.css` | What pages add: Storybook embeds and the Fonts page |
| `guide.css` | What this guide changes in the layer, with the reason for each change |
| `uids-tokens.css` | UIDS's tokens. Built by `yarn guide:tokens`; not in git |

Use only UIDS tokens that are on the `next` branch, and UIDS's own classes before new CSS.
Every rule goes inside the `@scope` wrapper the files already have. The layer's rules are in the
same wrapper, and a rule outside it loses to them.

The layer ships its own copy of UIDS's tokens. That copy has 123 names that are not on `next`:
the type roles from uiowa/uids#1099 and the layout roles from uiowa/uids#1121. The three pages
use none of them. A new page could by accident, because such a name works here without an
error. Check each new token name in `uids-tokens.css` first. The layer's own tabs, bands, info
box and pager take sizes and spacing from those roles, so the pages use UIDS's components in
their place.

A page that uses UIDS components (cards, buttons, grids, tabs) ends with `::uids-css`, which
loads UIDS's stylesheet on that page.

## Update the layer

1. Change the version of `@ais-public/ais-nuxt-docs` in `package.json`.
2. Run `yarn install` in this folder and commit the new `yarn.lock`.
3. Read `guide.css`. Each block names something the layer did not do yet. Remove a block when
   the layer does it.
4. Run `yarn production` and check each page at desktop width and at 375px.
