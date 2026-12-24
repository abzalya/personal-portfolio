# Plans

Nothing is in progress.

## Next
- Clicking the name on the photography home page should go back to the landing page. On the other photography pages it should keep going to the photography home. The link is in `PhotographyNav`, which all photography pages share, so the home page needs its own behaviour.
- Design something nice for the landing page. It is only white and black now, and not interesting.
- Edit the CV section. Add links to LinkedIn and GitHub, and maybe to the project repos. Two of the three projects have no link yet.

## Unfinished content
- The Instagram links are still `href="#"` in `PhotographyNav`, `Footer` and the contact page.
- The hero image, gallery images 01 to 06 and all images in both projects are grey placeholders.
- Both project descriptions and the label on the contact page still say "WIP".

## Problems found, not fixed
- Text below the frontmatter of a photography project is never shown. `GUIDE.txt` (section 3) says it is.
- Lists in blog posts have no bullets or numbers, and links look like plain text, because `globals.css` removes both.
- An address with an unknown project or post name probably gives a server error, not a 404, because the file read fails. Found by reading the code, not tested.
- `GUIDE.txt` is out of date in three more places: the nav bar description leaves out Blog, the home gallery has 7 images and not 6, and section 9 says the Instagram link is in two places but lists three.

## Open decisions
- Hosting: nothing in the repo says where the site is or will be published.
- `gallery/000092750021.png` is 22 MB. It came in as a test. Keep it, or replace it with a smaller JPEG?
- `.gitignore` lists `.docx` and `.pdf`, which match nothing without a `*`. Should the two spec files be in the repo? The `.docx` is only the empty template.
