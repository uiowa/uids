# Keeping the Adobe kit up to date

Nothing builds the kit. Each file is changed by hand when its source in UIDS changes. This page says how to tell that a change is due, what to change, and what to check afterward.

[README.md](README.md) lists every swatch with its token, and every group of styles with its body size token. Keep it open while you work.

## When the kit needs a change

| When this changes | Change this in the kit |
| --- | --- |
| A color that README.md lists, in `src/tokens/primitives/colors.json` or `src/tokens/semantic/colors.json` | The Digital swatch file. If the color has a print build, ask for a new one too. |
| A print build from the design team | `print-values.csv`, then the Print swatch file |
| A role, a body size or a gap multiple in `src/tokens/semantic/typography.json`, or a size, weight or line height it points to in `src/tokens/primitives/typography.json`. Or the `.type-intro` rule in `src/scss/base/_type-roles.scss`. | The InDesign script |

To list the commits that changed the sources since the kit was last changed, run this from the top of the repository:

```bash
git log --oneline "$(git log -1 --format=%H -- adobe-kit/)..HEAD" -- \
  src/tokens/primitives/colors.json src/tokens/semantic/colors.json \
  src/tokens/primitives/typography.json src/tokens/semantic/typography.json \
  src/scss/base/_type-roles.scss
```

No output means the sources have not changed. Each line is a commit to read. Many commits to these files won't touch a value the kit holds.

The command measures from the last commit that touched `adobe-kit/`. Run it before you change anything in this folder, even a typo.

## A screen color changed

1. Find the swatch in README.md by its token. A color that is both an Accent and a Data color is two swatches.
2. Change the swatch in the Digital file. See [Change a swatch file](#change-a-swatch-file).
3. Look at the swatch's row in `print-values.csv`. Its `hex` column is the screen color the print build was made for. If that is no longer the token's color, the print build is out of date:
   - Ask the design team for the new build. Don't convert the color yourself. A converted value is not an official build.
   - Leave the row and the Print swatch as they are until the new build arrives. The old `hex` in the row shows that the build is waiting.
   - When it arrives, follow the next section.

## A print build changed or was added

1. In `print-values.csv`, change the row or add one. There is one row for each color:

   | Column | Holds |
   | --- | --- |
   | `token` | The color's name: its token without `color.`, with hyphens for the dots. `color.neutral.900` is `neutral-900`. A swatch that points to another color uses that color's row: `color.accent.blue` points to `color.blue`, so its row is `blue`. |
   | `hex` | The screen color this build was made for, copied from the token |
   | `c`, `m`, `y`, `k` | Whole numbers from 0 to 100 |
   | `source` | Where the build came from |
   | `pms` | A Pantone name, when the color is also a spot color. Only Iowa Gold has one. |

   Iowa Black is the one exception to the naming. It points to Neutral 900 but has a row under its own name, `brand-black`, because its print build is different.
2. Change the swatch in the Print file, or add it. See [Change a swatch file](#change-a-swatch-file). Name a new swatch like the others: its name from README.md, then CMYK. Put it in the Print group for its palette, such as `Print · Status`.
3. Update README.md: the swatch's row in the tables, and the swatch count if you added one.

## Reading the type tokens

The type values are in two files, and each style's numbers take a few steps to work out. Keep both open.

- `src/tokens/semantic/typography.json` holds the roles: Headline, Subhead and the rest. Each has a face, a weight, a line height, a letter spacing and, apart from Body and the Labels, a `multiple`. The five body sizes are under `typography.body`.
- `src/tokens/primitives/typography.json` holds the faces, weights, sizes and line heights the roles point to.
- A value in braces, such as `"{typography.font-size.119}"`, is a pointer. Look it up in whichever of the two files has those names in turn: `typography`, then `font-size`, then `119`. A pointer can point to another pointer. Follow it to a plain value.
- Sizes are in rem. 1 rem is 16 px, and 1 px is 0.75 pt, so points are rem × 12.
- A style's size is its mode's body size times its role's `multiple`. Its line height is that size times the role's `lineHeight`.
- A role can hold a group named for a mode: `x-small`, `small`, `medium`, `large` or `x-large`. The group holds only what is different in that mode, so use its value in place of the role's own. Body's groups hold the five body sizes. Besides Body, only Subhead and Subhead 2 have groups today, and each holds a `lineHeight`. X-Small's and X-Large's groups are pointers to Small's and Large's. The Labels' `large`, `medium` and `small` are the three Labels, not modes. Headline's `uppercase` and `typography.highlight` are not modes either: they hold line heights for all-caps and highlighted headlines, and the kit has no style for either.
- Round to two decimals once, at the end, and work the line height out from the unrounded size. Medium Small print is 10.6875 pt, which rounds to 10.69. Its line height is 10.6875 × 1.5 = 16.03125, which rounds to 16.03. Starting from the rounded 10.69 would give 16.04.

Medium Subhead as an example:

- `typography.body.medium.fontSize` points to `typography.font-size.119`, which is 1.1875 rem, or 14.25 pt.
- Subhead's `multiple` is 2, so `size` is 28.5.
- Subhead has no `medium` group, so its line height is its own: `typography.line-height.110`, which is 1.1. `lead` is 28.5 × 1.1 = 31.35.
- Its `fontFamily` points to `typography.typeface.slab`, which points to Zilla Slab. Its `fontWeight` points to 600, which is `SemiBold`.

## A type value changed

1. Find the style's line in the `DATA` table at the top of `Iowa-Foundations-Paragraph-Styles.jsx`. The lines are grouped by mode. A line looks like this:

   ```js
   {n:"Medium · Body",role:"Body",font:"Roboto",style:"Regular",size:14.25,lead:21.38,track:0,caps:false,hyph:true,after:28.5,same:21.38,note:""},
   ```

2. Find the style's role in `semantic/typography.json`:

   | Style | Role |
   | --- | --- |
   | Headline 8×, Headline 6×, Headline | `typography.headline-8x`, `typography.headline-6x`, `typography.headline` |
   | Eyebrow | `typography.eyebrow` |
   | Subhead | `typography.subhead` |
   | Subhead 2 | `typography.subhead-2` |
   | Subhead 2 (emphasis) | `typography.subhead-2`, with `fontWeightEmphasis` as its weight |
   | Intro | No role of its own: see step 4 |
   | Body | `typography.body`, whose size is `typography.body.<mode>.fontSize` |
   | Small print | `typography.small-print` |
   | Label Large, Label Medium, Label Small | `typography.label.large`, `.medium` and `.small` |

3. Copy the new values from the role. [Reading the type tokens](#reading-the-type-tokens) says how to work them out:

   | In the script | From the role |
   | --- | --- |
   | `font` | `fontFamily`, followed to the first name in its face: `typography.typeface.display` is Special Gothic Condensed, `.slab` is Zilla Slab and `.sans` is Roboto |
   | `style` | `fontWeight`: 400 is `Regular`, 500 is `Medium`, 600 is `SemiBold` |
   | `size` | The mode's body size times `multiple`, in pt. A Label has no multiple. Its `fontSize` is the size, the same in every mode. |
   | `lead` | `size` times `lineHeight`. If the role has a group for the mode, take its `lineHeight` instead. |
   | `track` | `letterSpacing`. It is 0 in every style today. InDesign counts tracking in thousandths of an em. |

   Leave `n`, `role`, `caps`, `hyph` and `note` as they are. `after` and `same` are the gaps: see [A gap changed](#a-gap-changed). `·` is the dot in a style's name, and `×` is the × in Headline 6× and Headline 8×.
4. Intro has no role of its own. `.type-intro` in `src/scss/base/_type-roles.scss` sets it as Subhead 2 at its regular weight, at the Subhead's size. So its `font`, `style` and `lead` come from Subhead 2, at its regular `fontWeight`, and its `size` is the body size times Subhead's `multiple`.
5. Subhead 2 has two lines in each mode: Subhead 2 and Subhead 2 (emphasis). They differ only in `style`. Change both.
6. If a body size changed, also change it in the comment on line 3 of the script.
7. If a body size or a headline size changed, its gaps changed too. Follow [A gap changed](#a-gap-changed).
8. Run the script in InDesign with no document open. It makes a new document. Read the specimen page for the mode you changed.

## A gap changed

README.md's "Space between paragraphs" says which gap each style takes. Two fields in a style's line hold it, in points:

| In the script | Holds | Its value |
| --- | --- | --- |
| `after` | Space after | Headline, Headline 6× and Headline 8×: half of `size`. Eyebrow, Subhead, both Subhead 2 lines and Intro: `related`. Body: `break`. Small print and the Labels: 0. |
| `same` | The gap between two paragraphs of the style in a row. Only Body has it. | `related` |

`related` and `break` are the mode's body size, in pt, times `typography.scale.related` and `typography.scale.break` in `semantic/typography.json`: 1.5 and 2. The "half" in "half of `size`" is `typography.scale.under-headline`, 0.5. `typography.scale.compact` is 1, the body size itself, and no style uses it.

1. Change the fields in every line the change reaches. A new body size changes every gap in its mode. A new headline size changes only that headline's `after`.
2. Update the points table under "Space between paragraphs" in README.md.
3. Run the script in InDesign with no document open. Look at the gaps on the specimen page for the mode you changed.

If the rule changed, meaning which style takes which gap, also change the first table under "Space between paragraphs" in README.md.

## A style or a swatch was added, removed or renamed

- **A style:** add, remove or rename its line in `DATA`, in every mode that has it. Within a mode the lines run largest first. `n` is the name InDesign shows, mode first. `role` is the name on the specimen page. A new line needs an `after`: see [A gap changed](#a-gap-changed).
- **A swatch:** add, remove or rename it in each swatch file that has it. See [Change a swatch file](#change-a-swatch-file).
- **Then update README.md:** its tables and its counts (38 and 30 swatches, 53 styles).

## Change a swatch file

A swatch file can't be edited as text. Change it in Illustrator and save it again.

> These steps follow Adobe's help pages. As of 2026-12-15 nobody has run them on the kit's files. The first person who does should take care with the check in step 8, and correct this page if a step is off.

1. In Illustrator, make a new document. Under Advanced Options, set Color Mode to **RGB Color** for the Digital file or **CMYK Color** for the Print file. Using the file's own color mode gives Illustrator no reason to convert the numbers.
2. Open Window > Swatches. Empty the panel: from the panel menu choose **Select All Unused**, then select **Delete Swatch**. The saved file takes its swatches from this panel, so the panel should hold only the kit's.
3. From the panel menu choose **Open Swatch Library > Other Library…** and pick the kit's file. It opens in a panel of its own.
4. In that panel, select every group. Then choose **Add to Swatches** from that panel's menu.
5. In the Swatches panel, double-click the swatch to open Swatch Options. Type the new values. Keep its name, its Color Type and its Global setting as they are.
6. From the Swatches panel menu choose **Save Swatch Library as ASE**. Save over the kit's file.
7. Close the document without saving it.
8. Check the saved file. Make another new document in the same color mode, open the file as in step 3, and compare it with README.md. Look for the same groups and names, no extra swatches, and the new values. In the Print file, `PANTONE 116 C` should still be a spot color.

## After any change

1. Check each file you changed: step 8 above for a swatch file, a run in InDesign for the script.
2. In README.md, update "Where the values stand": the date of each part you checked, and what the kit now matches.
3. Commit the kit's files together, in one commit.
4. Tell the people who own the shared Creative Cloud library. The library is a copy of this kit. It changes only when someone loads the new swatches and styles into it.
5. A document that already has the paragraph styles gets the new values when the script is run in it again.
