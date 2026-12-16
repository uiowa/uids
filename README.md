# UI Design System (UIDS)
A design system for the University of Iowa.

See the documentation at http://uids.brand.uiowa.edu.

## Documentation
The documentation uses Vue.js. You can build and run a local version to aid in development.

### Requirements
[Node Version Manager (NVM)](https://github.com/nvm-sh/nvm) is used to lock the version of Node to the latest LTS.

After installing NVM, run `nvm use`. You may need to install the specified version of Node using `nvm install`.

Node 25 and later don't include Corepack, which provides Yarn. Install and enable it once for each Node version:

```sh
npm install -g corepack
corepack enable
```

The node-gyp package requires a C compiler. If you notice node-gyp errors after installing dependencies, see the instructions for installing a C compiler based on your OS: https://github.com/nodejs/node-gyp#on-macos

## Project Setup

### Install dependencies

```sh
yarn install
```

### Start the local server OR start Storybook
Compile and hot-reload for development.

```sh
yarn dev
```

**OR**

```sh
yarn storybook
```

The command will output the server URL to visit in your browser, ex. http://localhost:3000.

### Type-Check, Compile and Minify for Production

```sh
yarn build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
yarn test:unit
```

### Run End-to-End Tests with [Cypress](https://www.cypress.io/)

```sh
yarn build
yarn test:e2e # or `npm run test:e2e:ci` for headless testing
```

### Lint with [ESLint](https://eslint.org/)

```sh
yarn lint
```

## Qualtrics theme

`yarn build` writes `dist/qualtrics.css`, the University theme for Qualtrics surveys (New
Survey Taking Experience). Its source, `src/scss/qualtrics.scss`, reads the tokens, the
narrow IOWA bar's sizes, and the form and button mixins, so the survey follows the design
system. Only what is specific to Qualtrics is written in that file: its variables and its
selectors.

To update the theme after a design system change:

1. Run `yarn build`.
2. In Qualtrics, replace each theme's custom CSS with the contents of `dist/qualtrics.css`.
3. Check each theme's preview in light and dark, on desktop and on a phone.

Storybook Showcase › Qualtrics survey shows the theme on a stand-in for a survey page. The
stand-in does not carry Qualtrics' own stylesheet, so step 3 is the real check.

The theme draws the narrow IOWA bar, with no site name, and shows the logo uploaded to the
theme as the bar's tab. So the IOWA theme and the Health Care theme share one stylesheet and
differ only in their logo files, which are in `src/assets/images/qualtrics/`:

| Theme | Logo | Dark mode logo |
| --- | --- | --- |
| IOWA | `iowa-light.png` | `iowa-dark.png` |
| Health Care | `health-care-light.png` | `health-care-dark.png` |

Each file is a picture of the whole tab as the narrow brand bar draws it: 119 by 56px for
IOWA and 119 by 70px for Health Care, at eight times that size. The file's shape sets the
height of the tab and of the bar, so a new logo file must keep the tab's shape. Qualtrics
shows the dark mode logo in dark mode, and follows the system setting when a survey sets no
mode.

The theme styles the survey's Header field as its title: a heading, then any paragraphs as
body text.
With Qualtrics' default labels, arrows, the Next and Previous buttons show Qualtrics' arrow
icons alone. When a survey sets its own text, a button shows that text with its icon.

## Contributing
While we have not done a perfect job of applying any of these standards, we recommend the following resources as a starting point for best practices that are observed by this project:
* Writing CSS and HTML: https://codeguide.co/
* Block Element Modifier (BEM) CSS syntax: https://csswizardry.com/2013/01/mindbemding-getting-your-head-round-bem-syntax/

### Creating a PR
Before opening or updating a PR, run:

```bash
yarn build
```

`yarn build` generates and validates token CSS when `src/tokens/**` changes; no generated
token files are committed.

### Creating a Release
Releases use [Semantic Versioning](https://semver.org/). The release workflow builds the
tagged source and attaches an installable package to the GitHub release. Do not run
`npm pack` or upload the tarball manually.

`package.json` and the top section of `CHANGELOG.md` always name the next release. After
each release, the first PR with a changelog entry opens a section for the next version and
bumps `package.json` to match. SemVer prerelease versions such as `5.0.0-alpha.1` are valid.

1. Create a GitHub release from the latest commit on `5.x`. Tag it with the `package.json`
   version prefixed with `v`, so version `5.0.0-alpha.1` gets tag `v5.0.0-alpha.1`.
2. Publish the GitHub release. The `Release` workflow verifies the tag/version match,
   runs `yarn build`, creates `uids-<version>.tgz`, and attaches it to the release.
3. Wait for the workflow to finish and verify that the tarball appears in the release's
   assets before asking a consumer to update. If it fails, rerun the `Release` workflow
   with that tag; do not upload a replacement tarball manually.

Consumers install the release artifact by URL:

```json
"@uiowa/uids": "https://github.com/uiowa/uids/releases/download/v5.0.0/uids-5.0.0.tgz"
```

`uids/uids.css` is the full stylesheet. When loading individual component stylesheets,
load `uids/uids-core.css` once for tokens, fonts, reset, base styles, and layout
foundations:

```js
import 'uids/uids-core.css';
import 'uids/components/button.css';
```

Use `uids/tokens.css` when only the token custom properties are needed.

### Components
Components are Vue 3 components documented with [Storybook](https://storybook.js.org/docs). Each component directory contains its `.vue` file, its `.stories.js` file, and an `index.ts`.

All work on components should be done in the `src/components` directory. Each component is contained in its own directory. Some component directories are grouped together for presentation purposes.

### Continuous Integration
![Publish docs to GitHub Pages](https://github.com/uiowa/uids/workflows/Publish%20docs%20to%20GitHub%20Pages/badge.svg)

GitHub Actions is used to build and deploy the Storybook site to the `gh-pages` branch. This branch is set to host UIDS using GitHub Pages. All pushes to a branches or tags will trigger a build.

Branches can be accessed at http://uids.brand.uiowa.edu/branches/{your-branch-name}.
