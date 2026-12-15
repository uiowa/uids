# Keeping the Adobe kit up to date

Nothing builds the kit. Each file is changed by hand when its source in UIDS changes. This page says how to tell that a change is due, what to change, and what to check afterward.

[README.md](README.md) lists every swatch with its token, and every group of styles with its section of `llms/typography.md`. Keep it open while you work.

## When the kit needs a change

| When this changes | Change this in the kit |
| --- | --- |
| A color that README.md lists, in `src/tokens/primitives/colors.json` or `src/tokens/semantic/colors.json` | The Digital swatch file. If the color has a print build, ask for a new one too. |
| A print build from the design team | `print-values.csv`, then the Print swatch file |
| A table in `llms/typography.md` | The InDesign script |

To list the commits that changed the sources since the kit was last changed, run this from the top of the repository:

```bash
git log --oneline "$(git log -1 --format=%H -- adobe-kit/)..HEAD" -- src/tokens/primitives/colors.json src/tokens/semantic/colors.json llms/typography.md
```

No output means the sources have not changed. Each line is a commit to read. Many commits to the color files won't touch a color the kit holds.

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

## A type value changed

1. Find the style's line in the `DATA` table at the top of `Iowa-Foundations-Paragraph-Styles.jsx`. The lines are grouped by mode. A line looks like this:

   ```js
   {n:"Medium · Body",role:"Body",font:"Roboto",style:"Regular",size:14.25,lead:21.38,track:0,caps:false,hyph:true,note:""},
   ```

2. Copy the new values from the style's row in `llms/typography.md`:

   | In the script | From the table |
   | --- | --- |
   | `font` | Font |
   | `style` | Weight: 400 is `Regular`, 500 is `Medium`, 600 is `SemiBold` |
   | `size` | Size, the pt value |
   | `lead` | Line height, the pt value in the parentheses |
   | `track` | Letter spacing. It is 0 in every style today. InDesign counts tracking in thousandths of an em. |

   Leave `n`, `role`, `caps`, `hyph` and `note` as they are. `·` is the dot in a style's name, and `×` is the × in Headline 6× and Headline 8×.
3. Subhead 2 has two lines in each mode: Subhead 2 and Subhead 2 (emphasis). They differ only in `style`. Change both.
4. If a body size changed, also change it in the comment on line 3 of the script.
5. Run the script in InDesign with no document open. It makes a new document. Read the specimen page for the mode you changed.

## A style or a swatch was added, removed or renamed

- **A style:** add, remove or rename its line in `DATA`, in every mode that has it. Within a mode the lines run largest first. `n` is the name InDesign shows, mode first. `role` is the name on the specimen page.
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
2. In README.md, update "Where the values stand": the date, and what the kit now matches.
3. Commit the kit's files together, in one commit.
4. Tell the people who own the shared Creative Cloud library. The library is a copy of this kit. It changes only when someone loads the new swatches and styles into it.
5. A document that already has the paragraph styles gets the new values when the script is run in it again.
