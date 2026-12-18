# Iowa Foundations: Adobe Creative Cloud kit

The University of Iowa's colors and type styles as files Adobe apps can load: two swatch files and an InDesign script that makes the paragraph styles.

UIDS is the source of every value here. The kit is a copy kept by hand: nothing builds it and nothing checks it. [UPDATING.md](UPDATING.md) says when it needs a change and how to make one.

## Where the values stand

Last checked: colors 2026-12-16; type and the gap sizes 2026-12-18.

| Part | Matches |
| --- | --- |
| Colors | The color tokens in pull request [#1122](https://github.com/uiowa/uids/pull/1122) |
| Type | `src/tokens/semantic/typography.json` and `src/tokens/primitives/typography.json` in pull request [#1099](https://github.com/uiowa/uids/pull/1099), as of commit `edf5fec9cf` |
| Space between paragraphs | The Spacing section of the Type hierarchy page in Foundations, with the gap sizes worked out from `typography.scale` in the same two files |

Neither pull request has merged. Until #1122 does, the `next` branch has other values for 10 of the 38 colors: Success, Danger, and Data 04, 05 and 07 to 12.

The space settings were added to the script on 2026-12-16 and have not been run in InDesign yet. The first person who runs it should check the gaps on a specimen page.

## What's here

| File | Use it in | Holds |
| --- | --- | --- |
| `IOWA-DesignSystem-Colors-Digital.ase` | Illustrator, InDesign, Photoshop, a Creative Cloud library | 38 RGB swatches for screens |
| `IOWA-DesignSystem-Colors-Print.ase` | The same | 30 CMYK swatches for press, with PANTONE 116 C as a spot color |
| `Iowa-Foundations-Paragraph-Styles.jsx` | InDesign | A script that makes 53 paragraph styles |
| `print-values.csv` | Reference | The print build of each color, and where it came from |
| `UPDATING.md` | Reference | How to keep the kit current |

## What each file pulls from

| File | Its values come from |
| --- | --- |
| Digital swatch file | `src/tokens/primitives/colors.json` and `src/tokens/semantic/colors.json` |
| Print swatch file | `print-values.csv` |
| InDesign script | The type tokens in `src/tokens/semantic/typography.json` and `src/tokens/primitives/typography.json`. Intro has no token: it follows `.type-intro` in `src/scss/base/_type-roles.scss`. |
| `print-values.csv` | The design team's print builds. Each row names its source. |

Paths are from the top of the repository.

### Colors

Each swatch is one color token. A swatch file can't be read as text, so the tables below are the record of what is in the two files. The values themselves are in the token files and in `print-values.csv`.

In the Digital file a swatch's name ends in RGB and its group starts with Digital: `Iowa Gold RGB` in `Digital · Primary`. In the Print file it is `Iowa Gold CMYK` in `Print · Primary`. The two files share no names, so both can sit in one document or library.

**Primary**

| Swatch | Token | Row in `print-values.csv` |
| --- | --- | --- |
| Iowa Gold | `color.brand.gold` | `gold` |
| Iowa Black | `color.brand.black` | `brand-black` |

The Print file also has the group `Print · Pantone`, with Iowa Gold as the spot color `PANTONE 116 C`. It comes from the `pms` column of the `gold` row.

**Neutrals**

| Swatch | Token | Row in `print-values.csv` |
| --- | --- | --- |
| Neutral 0 White | `color.neutral.0` | None: white is unprinted paper, so it is not in the Print file |
| Neutral 100 | `color.neutral.100` | `neutral-100` |
| Neutral 150 | `color.neutral.150` | `neutral-150` |
| Neutral 175 | `color.neutral.175` | `neutral-175` |
| Neutral 200 | `color.neutral.200` | `neutral-200` |
| Neutral 300 | `color.neutral.300` | `neutral-300` |
| Neutral 400 | `color.neutral.400` | `neutral-400` |
| Neutral 500 | `color.neutral.500` | `neutral-500` |
| Neutral 700 | `color.neutral.700` | `neutral-700` |
| Neutral 800 | `color.neutral.800` | `neutral-800` |
| Neutral 900 Black | `color.neutral.900` | `neutral-900` |

Iowa Black and Neutral 900 Black are the same color on screen. In print, Iowa Black is plain black and Neutral 900 Black is a rich black, so each has a row of its own.

**Accent**

| Swatch | Token | Row in `print-values.csv` |
| --- | --- | --- |
| Accent Blue | `color.accent.blue` | `blue` |
| Accent Teal | `color.accent.teal` | `teal` |
| Accent Orange | `color.accent.orange` | `orange` |
| Accent Magenta | `color.accent.magenta` | `magenta` |
| Accent Ochre | `color.accent.ochre` | `ochre` |

**Data Visualization**

| Swatch | Token | Row in `print-values.csv` |
| --- | --- | --- |
| Data 01 Blue | `color.data-visualization.categorical.1` | `blue` |
| Data 02 Orange | `color.data-visualization.categorical.2` | `orange` |
| Data 03 Magenta | `color.data-visualization.categorical.3` | `magenta` |
| Data 04 Light Green | `color.data-visualization.categorical.4` | `green-light` |
| Data 05 Purple | `color.data-visualization.categorical.5` | `purple` |
| Data 06 Ochre | `color.data-visualization.categorical.6` | `ochre` |
| Data 07 Cool Gray | `color.data-visualization.categorical.7` | `gray-cool` |
| Data 08 Olive | `color.data-visualization.categorical.8` | `olive` |
| Data 09 Cyan | `color.data-visualization.categorical.9` | `cyan` |
| Data 10 Warm Gray | `color.data-visualization.categorical.10` | `gray-warm` |
| Data 11 Teal | `color.data-visualization.categorical.11` | `teal` |
| Data 12 Rose | `color.data-visualization.categorical.12` | `rose` |

Five colors are both an Accent and a Data color: Blue, Orange, Magenta, Ochre and Teal. Each pair shares one row, so a change to that row changes two Print swatches.

**Status**

| Swatch | Token | Row in `print-values.csv` |
| --- | --- | --- |
| Info | `color.info` | None yet |
| Success | `color.success` | None yet |
| Warning | `color.warning` | None yet |
| Danger | `color.danger` | None yet |
| Info Surface | `color.info-surface` | None yet |
| Success Surface | `color.success-surface` | None yet |
| Warning Surface | `color.warning-surface` | None yet |
| Danger Surface | `color.danger-surface` | None yet |

The Status colors have no official print builds, so they are in the Digital file only.

### Type

The script holds one line for each style, in the `DATA` table at its top. X-Small, Small, Medium, Large and X-Large are UIDS's five hierarchies. The kit and the Figma library call them modes.

| Styles | Body size token |
| --- | --- |
| X-Small · … | `typography.body.x-small` |
| Small · … | `typography.body.small` |
| Medium · … | `typography.body.medium` |
| Large · … | `typography.body.large` |
| X-Large · … | `typography.body.x-large` |
| Label Large, Label Medium, Label Small | None: `typography.label.large`, `.medium` and `.small` are plain sizes, one set for every mode |

Each mode has ten styles, largest first: Headline 8×, Headline 6×, Headline, Eyebrow, Subhead, Subhead 2, Subhead 2 (emphasis), Intro, Body and Small print. With the three Labels that makes 53. A style's size is its mode's body size times its role's multiple. Sizes are print points: the tokens are in rem, and 1 rem is 16 px, or 12 pt. [UPDATING.md](UPDATING.md#reading-the-type-tokens) has the steps.

The script sets three things the tokens don't list:

- Eyebrow is all caps. Type its text in sentence case.
- Hyphenation is off for the three Headlines, Eyebrow and Subhead, and on for the rest.
- Each style has a space after, the gap under it. See [Space between paragraphs](#space-between-paragraphs), below.

#### Space between paragraphs

Each style carries the gap under it as its space after. Space before is 0 in every style, so two gaps never add together.

| Style | Space after |
| --- | --- |
| Headline, Headline 6×, Headline 8× | Half the headline's size |
| Eyebrow, Subhead, Subhead 2, Subhead 2 (emphasis), Intro | Related: 1.5 × the body size |
| Body, before another Body paragraph | Related |
| Body, before any other style | Break: 2 × the body size |
| Small print, Labels | 0 |

In points:

| Mode | Compact | Related | Break | Under Headline | Under Headline 6× | Under Headline 8× |
| --- | --- | --- | --- | --- | --- | --- |
| X-Small | 9.5 | 14.25 | 19 | 19 | 28.5 | 38 |
| Small | 12 | 18 | 24 | 24 | 36 | 48 |
| Medium | 14.25 | 21.38 | 28.5 | 28.5 | 42.75 | 57 |
| Large | 18 | 27 | 36 | 36 | 54 | 72 |
| X-Large | 27 | 40.5 | 54 | 54 | 81 | 108 |

Where the gaps come from:

- Compact, Related and Break are the mode's body size times `typography.scale.compact`, `.related` and `.break`: 1, 1.5 and 2.
- The gap under a headline is half the headline's size, worked out from the sizes in the script: `typography.scale.under-headline` is 0.5. The rule is also in the Spacing section of the Type hierarchy page in Foundations.
- That page gives no gap for Intro, Small print or Labels. The kit gives Intro the Related gap and the other two none.

Body's two gaps use InDesign's Space Between Paragraphs Using Same Style, which arrived in InDesign CC 2019. In an older version every Body paragraph gets the Break gap, and the script says so when it finishes.

A paragraph style can't hold a gap that depends on the layout. No style uses Compact, so set these by hand:

- **Compact under a Subhead or Subhead 2.** For a layout with several short groups of text.
- **Compact between a paragraph and the list it introduces.** The kit has no list style.
- **Break between two groups of Body text.** InDesign sees one run of the same style.

InDesign adds a gap to the line height, the way the web's margins do. The figure on the Type hierarchy page measures from one line's baseline to the next line's cap height, so its gaps look smaller than the same number in InDesign.

## Load the swatches

Load only the file the job needs: Digital for screens, Print for anything going to press.

- **Illustrator:** Swatches panel menu > Open Swatch Library > Other Library…, then choose the file.
- **InDesign:** Swatches panel menu > Load Swatches…, then choose the file.
- **Photoshop:** Swatches panel menu > Import Swatches…, then choose the file.

## Make the paragraph styles

1. Install the fonts: Special Gothic Condensed SemiBold, Zilla Slab SemiBold, and Roboto Regular and Medium. On a university computer they are in Self-Service under "University Brand Fonts".
2. In InDesign, open Window > Utilities > Scripts. Right-click **User**, choose **Reveal in Finder**, and copy `Iowa-Foundations-Paragraph-Styles.jsx` into that folder.
3. Double-click the script in the Scripts panel.
4. It asks whether to add the styles to the open document. Choose **No** for a new document with a specimen page for each mode.

The styles sit in a folder for each mode and are named mode first: `Medium · Headline`, `Medium · Body`. Running the script again in a document that has the styles updates them. If a font is not installed, the script lists it when it finishes.

## Not in the kit

- **Print builds for the Status colors.** They need official builds from the design team.
- **Gaps that depend on the layout.** Compact spacing, a break between two groups of body text, and the gap before a list are set by hand. See [Space between paragraphs](#space-between-paragraphs).
- **Highlighted and all-caps headlines.** The tokens give a headline in all caps its own line height, and a line that carries a highlight another (`typography.headline.uppercase` and `typography.highlight.headline`). The kit has no style for either. A headline set in all caps with the kit's styles keeps the Headline's line height.
- **Role colors** such as `color.text.default`. An Adobe swatch can't point at another swatch, so the kit holds the colors they point to.
