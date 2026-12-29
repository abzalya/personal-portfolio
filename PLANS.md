# Plans

Nothing is in progress.

## To finish the new design
- LinkedIn address: put it in `content/site.json`. The CV page and Home then show the link.
- Instagram address: the same file.
- Portrait for the CV, 4 by 5, at least 600px wide.
- Add 10 to 15 photographs. The page is empty now. The tabs appear when a kind has three.
- The links to https://chess.aamirbay.me and https://fpl.aamirbay.me are on. FPL Gaffer is not on a server yet, so its link has no page behind it.
- Update the Now list each month, with its date.

## Hidden until you turn them on
In `content/site.json`, change `false` to `true`. `README.md` has the steps.
- **Photo projects** (`photoProjects`). First replace the grey pictures and the description "WIP" of Bench and Thirteen.
- **Blog** (`blog`). First replace the sample post.

## Later
- Home: add Enigma chat and the keyboard computer to the table of projects when they are ready.
- CV: Abzal edits it by hand. Do not change it. Possible additions: Altium Designer, 3D CAD, embedded systems, the churn project, Airflow.

## Problems found, not fixed
- Text below the frontmatter of a photography project is never shown.

## Open decisions
- Hosting: the address is https://aamirbay.me, but nothing in the repo publishes the site.
- Now, Home and CV: say more about the Triathlon Society, Ironman 70.3 and the chess language model? These are also only on the design board.
- Search on Home: left out until the site has more than ten pages.
- `.gitignore` lists `.docx` and `.pdf`, which match nothing without a `*`. Should the two spec files be in the repo? The `.docx` is only the empty template.
