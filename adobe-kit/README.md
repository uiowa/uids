# Iowa Foundations: Adobe Creative Cloud kit

The University of Iowa's colors and type styles as files Adobe apps can load: two swatch files and an InDesign script that makes the paragraph styles.

UIDS is the source of every value here. The kit is a copy kept by hand: nothing builds it and nothing checks it. [UPDATING.md](UPDATING.md) says when it needs a change and how to make one.

## Where the values stand

Last checked: 2026-12-15.

| Part | Matches |
| --- | --- |
| Colors | The color tokens in pull request [#1122](https://github.com/uiowa/uids/pull/1122) |
| Type | `llms/typography.md` in pull request [#1099](https://github.com/uiowa/uids/pull/1099) |

Neither pull request has merged. Until #1122 does, the `next` branch has other values for 10 of the 38 colors: Success, Danger, and Data 04, 05 and 07 to 12.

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
| InDesign script | The tables in `llms/typography.md` |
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

| Styles | Section of `llms/typography.md` |
| --- | --- |
| X-Small · … | `### X-Small` |
| Small · … | `## Small hierarchy` |
| Medium · … | `## Medium hierarchy` |
| Large · … | `## Large hierarchy` |
| X-Large · … | `### X-Large` |
| Label Large, Label Medium, Label Small | `## Label` |

Each mode has ten styles, largest first: Headline 8×, Headline 6×, Headline, Eyebrow, Subhead, Subhead 2, Subhead 2 (emphasis), Intro, Body and Small print. With the three Labels that makes 53. Sizes are print points, the pt values in `llms/typography.md` (1 px = 0.75 pt).

The script sets three things the tables don't list:

- Eyebrow is all caps. Type its text in sentence case.
- Hyphenation is off for the three Headlines, Eyebrow and Subhead, and on for the rest.
- Space before and space after are 0 in every style. The gaps between text are on the "Space between text" line under each table in `llms/typography.md`. Set them by hand.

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
- **Space before and after in the paragraph styles.** Which style carries which gap in print is not decided.
- **Role colors** such as `color.text.default`. An Adobe swatch can't point at another swatch, so the kit holds the colors they point to.
