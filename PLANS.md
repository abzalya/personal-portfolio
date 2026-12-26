# Plans

Nothing is in progress.

## To finish the new design
- LinkedIn address: put it in `content/site.json`. The CV page and Home then show the link.
- Instagram address: the same file.
- Portrait for the CV, 4 by 5, at least 600px wide.
- The public addresses of the chess site and FPL Gaffer (`CHESS_URL`, `FPL_URL`). Without them, a production build shows the names without links.
- Photograph `000092750021`: write its name, place, year, camera, film or digital, and subject.
- Add 10 to 15 photographs. The tabs appear when a kind has three.
- The photo projects Bench and Thirteen have only grey placeholders and the description "WIP".
- Update the Now list each month, with its date.

## Problems found, not fixed
- Text below the frontmatter of a photography project is never shown.
- An address with an unknown photo project or blog post gives a server error (500), not a 404, because the file read fails.

## Open decisions
- Hosting: nothing in the repo says where the site is or will be published.
- Keep the photo projects, the blog and the contact page? The specs do not name them. They are in the line below the panel on Photographs.
- Home: add rows for Enigma chat and Keyboard computer? They are on the design board, not in the CV bank.
- Now, Home and CV: say more about the Triathlon Society, Ironman 70.3 and the chess language model? These are also only on the design board.
- CV: the bank gives Airflow, but FPL Gaffer does not use it, so the page leaves it out.
- CV: the skills Altium Designer, 3D CAD and embedded systems, and the churn project, were in the old `cv.json`. The bank does not have the hardware skills or the project.
- Nomad's strength: the CV bank says about 1900 Elo, its last match about 1840.
- Search on Home: left out until the site has more than ten pages.
- `gallery/000092750021.png` is 22 MB, and the site now uses two small copies of it. Remove the original from the repo?
- `hero.jpg` and `gallery/01.jpg` to `06.jpg` in `public/images/photography`, and `InstagramIcon`, are not used now. Delete them?
- `.gitignore` lists `.docx` and `.pdf`, which match nothing without a `*`. Should the two spec files be in the repo? The `.docx` is only the empty template.
