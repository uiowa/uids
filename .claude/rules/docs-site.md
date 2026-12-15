---
paths:
  - "docs/site/**"
---

# The docs site (docs/site/)

The pages in `docs/site/` are published at the root of uids.brand.uiowa.edu: `index.html` (Overview), `typography.html` and `alert.html`. Storybook is published under `/storybook/`.

## Branches and commits

- While uiowa/uids#1120 is open, branch from `docs_guide` and open pull requests into it. After it merges, branch from `next`.
- Ask before every commit and every push. Push only your own branch, never `docs_guide` or `next`.
- `www/` and `docs/site/styles/uids-tokens.css` are built files and stay out of git.

## Styles: only what exists on next

- Use only UIDS tokens (`var(--uiowa-…)`) that exist on next. After `yarn docs`, every one of them is listed in `docs/site/styles/uids-tokens.css`. Search it for each new name before you use it. A name that doesn't exist fails without an error: in a `font:` rule it drops the whole font back to plain body text.
- Not on next yet: the type roles from uiowa/uids#1099 (headline, subhead, eyebrow, label and the `type-*` classes) and the layout roles from uiowa/uids#1121. Use next's `heading-h1` to `heading-h6`, `intro-bold`, `intro-light` and `body` roles, and the `space-*` tokens. The spacing names in #1121 match these: tight is `space-50`, related `space-150`, separated `space-200`, section `space-300`.
- Use UIDS's own classes (`card`, `bttn`, `headline`, `element--bold-intro`, the `grid--` and `list-container` layouts) before writing new CSS. They live in `src/scss/`; search there to confirm a class exists.
- `docs/site/styles/tokens.css` is a copy of the docs frame's own tokens, not UIDS tokens. Don't edit it, and don't use its variables on page content.
- In `docs/site/styles/`, `site.css`, `docs-shell.js` and `uids-bridge.css` style the frame of every page. After changing one, check all three pages.
- Don't edit inside `<!-- generated:… -->` blocks. `yarn docs` fills them from `package.json` and the tokens.

## Figma drafts

- Figma shows the direction, not exact values. Copy its text exactly and match its layout, but take sizes, colors and spacing from UIDS tokens, not from the frame's numbers.
- The drafts use #1099's type styles, so headings and card text on the page will look a little different from the frame. That's expected: don't add CSS to match the frame.

## Writing

- US spelling: color, center, gray.
- Don't compare UIDS with other design systems or sites.
- Plain language and short sentences.

## Check your work

1. `yarn production` builds everything into `www/`. After that, `yarn docs && cp -R docs/site/. www/` rebuilds just the pages.
2. Serve the build with `yarn vite preview --outDir www --port 5050` and open the pages you changed.
3. Check each page at desktop width and at 375px wide, with no console errors and no broken links.
4. Decorative images get `alt=""`. Images that carry meaning get alt text that says what they show.
