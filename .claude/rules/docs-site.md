---
paths:
  - "guide/**"
---

# The docs site (guide/)

The pages in `guide/content/pages/` are published at the root of uids.brand.uiowa.edu: `index.md` (Overview), `typography.md` and `components/alert.md`. Storybook is published under `/storybook/`. The frame around each page comes from the AIS docs layer, `@ais-public/ais-nuxt-docs`. `guide/README.md` says how to run, build and add to the site.

## Branches and commits

- Until the guide's pull request merges, branch from `guide_nuxt_content` and open pull requests into it. After it merges, branch from `next`.
- Ask before every commit and every push. Push only your own branch, never `guide_nuxt_content` or `next`.
- `www/`, `guide/.output/` and `guide/app/assets/css/uids-tokens.css` are built files and stay out of git.

## Styles: only what exists on next

- Use only UIDS tokens (`var(--uiowa-…)`) that exist on next. After `yarn guide:tokens`, every one of them is listed in `guide/app/assets/css/uids-tokens.css`. Search it for each new name before you use it.
- The layer ships its own copy of UIDS's tokens, and that copy includes names that are not on next. So a name that is not on next can work in the guide without an error. That is why you search the file above and don't trust the page.
- Not on next yet: the type roles from uiowa/uids#1099 (headline, subhead, eyebrow, label and the `type-*` classes) and the layout roles from uiowa/uids#1121. Use next's `heading-h1` to `heading-h6`, `intro-bold`, `intro-light` and `body` roles, and the `space-*` tokens. The spacing names in #1121 match these: tight is `space-50`, related `space-150`, separated `space-200`, section `space-300`.
- Use UIDS's own classes (`card`, `bttn`, `headline`, `element--bold-intro`, the `grid--` and `list-container` layouts) before writing new CSS. They live in `src/scss/`; search there to confirm a class exists.
- The layer's own tabs, bands, info box (`.callout`) and pager take sizes and spacing from the #1099 and #1121 roles. Don't use them on a page until the layer or next changes that. The pages use UIDS's tabs and cards in their place.
- In `guide/app/assets/css/`, `frame.css` and `guide.css` style the frame of every page. After changing one, check all three pages.
- Write every rule inside the `@scope` wrapper the files already have. A rule outside it loses to the layer's rules without an error.

## Figma drafts

- Figma shows the direction, not exact values. Copy its text exactly and match its layout, but take sizes, colors and spacing from UIDS tokens, not from the frame's numbers.
- The drafts use #1099's type styles, so headings and card text on the page will look a little different from the frame. That's expected: don't add CSS to match the frame.

## Writing

- US spelling: color, center, gray.
- Don't compare UIDS with other design systems or sites.
- Plain language and short sentences.

## Check your work

1. `yarn production` builds everything into `www/`. After that, `yarn guide:build && cp -R guide/.output/public/. www/` rebuilds just the pages.
2. Serve the build with `python3 -m http.server 5050 --directory www` and open the pages you changed.
3. Check each page at desktop width and at 375px wide, with no console errors and no broken links.
4. Decorative images get `alt=""`. Images that carry meaning get alt text that says what they show.
