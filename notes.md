# Notes

## 2026-12-29
- Decisions: the photo projects and the blog are hidden behind a switch in `content/site.json`. The contact page, the photograph `000092750021` and the unused images are gone. They are in git history.
- Nomad stays at "about 1900 Elo" on the pages, as in the CV bank. Its last match says about 1840.
- `README.md` is the short guide. `GUIDE.txt` has the details.

## 2026-12-26
- Changed the whole site to the design of the skill `abzal-identity`. The commit before this work is `bf88e93e3288b621bae10b2946205ec3975bbc64`.
- `/coding` is now `/cv`, and `/photography` is now `/photographs`. The old addresses redirect.
- The CV facts now come from the CV bank in Notion, not from the old `cv.json`.
- The chess position on Home is game 71 of `v0.10-vs-stockfish-1700-100g.pgn` in the Nomad repo.
- The open points are in `PLANS.md`.

## 2026-12-24
- Moved the project notes into `CLAUDE.md`, `PLANS.md` and `notes.md`. The open items from the old to-do list are now in `PLANS.md`.
- Updated the folder name in `GUIDE.txt` after the repo moved to a new folder.

## 2026-02-27
- Tested adding a real photo: put a large PNG in `public/images/photography/gallery/` and added it to the gallery list as image 7.

## 2026-02-13
- First version of the site: split landing page, photography section (home, projects, blog, contact) and CV page. Built from the spec in `Personal Website.pdf`, with placeholder images, two sample projects and one sample post.
- Filled in the CV data in `content/coding/cv.json`.
- Added the Blog button to the photography navigation.
