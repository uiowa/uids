This # CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Foundations guidelines

Agents editing `src/foundations/`, including Figma Make in local-codebase mode, follow these.
`rules.md` covers composing pages and using components, and applies to any page work.

@.figma/guidelines/overview.md
@.figma/guidelines/foundations.md
@.figma/guidelines/components.md
@.figma/guidelines/rules.md

## Project Overview

UIDS (University of Iowa Design System) - Vue 3 component library with SCSS and Storybook docs.
- **Main branch**: `5.x` | **Package manager**: Yarn 3.7.0 | **Docs**: https://uids.brand.uiowa.edu

## Essential Commands

- `yarn storybook` - Start Storybook dev server (port 6006). Changing `.storybook/main.mjs` or `manager.js` needs a restart; MDX, stories and `preview.js` hot-reload.
- `yarn dev` - Watch mode for SCSS compilation
- `yarn build` - Compile SCSS to `dist/`
- `yarn lint` - ESLint with auto-fix
- `yarn test:unit` - Vitest tests (use `yarn test:unit ComponentName` to run specific tests)

`dist/` is gitignored. `prepack` and the package workflow build it, so never commit it.

**Requirements**: Node 26 (use `nvm use` to set correct version)

## Component Structure

Each component in `src/components/`:
```
component-name/
├── ComponentName.vue       # Vue 3 with <script setup lang="ts">
├── ComponentName.stories.js # Storybook stories
└── index.ts                # Export for barrel
```

**Key patterns**:
- Import SCSS directly: `import '../../scss/components/component.scss';`
- Props use validators for constrained values
- BEM CSS naming (block--modifier, block__element)
- ARIA attributes required for accessibility

## SCSS Architecture

- `uids.scss` - Main entry (imports all components)
- `uids-core.scss` - Core styles, CSS variables, reset, base HTML
- `abstracts/` - Mixins, variables, utilities
- `components/` - Component-specific styles
- Use `@use` instead of `@import`

**CSS Variables**: generated from `src/tokens/` with canonical `--uiowa-*` names

## Shared Logic

`src/components/shared/` - Reusable prop/argType utilities:
- `borderless.ts` - Borderless styling option
- `background.ts` - Background color variants
- `media.ts` - Media-related props
- Each exports `{ props, argTypes }` - use via spread: `...Borderless.props`

`src/assets/js/` - ES6 classes for interactivity (accordion, tabs, slider, video, click-a11y)

## Creating New Components

1. Create `src/components/component-name/ComponentName.vue` with `<script setup lang="ts">`
2. Create `ComponentName.stories.js` with Storybook config
3. Create `index.ts`: `export { default } from './ComponentName.vue'`
4. Add to `src/components/index.ts` barrel export
5. Create `src/scss/components/_component-name.scss`
6. Import in `src/scss/uids.scss`: `@use 'components/component-name';`
7. If the component has tokens, create `src/tokens/components/component-name.json` with one top-level `component-name` group, and `@use '../abstracts/tokens/component-name';` in its SCSS (see `src/tokens/README.md`)
8. Run `yarn storybook` to test and `yarn build` to check the SCSS compiles

## Git Workflow

- Work on feature branches from `5.x`
- PRs auto-deploy to GitHub Pages for preview at `/branches/{branch-name}`
- `package.json` and the top `CHANGELOG.md` section always name the next release. See "Creating a Release" in `README.md`.

## Code Style

- Vue: Composition API with `<script setup lang="ts">`
- SCSS: Namespaced BEM - modifiers use `--`, elements use `__`, single hyphen for namespace
- Stories: `tags: ['autodocs']`, bind shared argTypes
- Editor: 2 spaces, single quotes, semicolons
