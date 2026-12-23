# DG-EBF 2027 website

Website of the 3rd Workshop on Domain Generalization: Evolution, Breakthroughs, and Future Horizons, CVPR 2027.

Plain HTML, CSS and a few lines of JavaScript. There is no build step: edit a file, commit, and GitHub Pages serves it. To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Updates to make as details are confirmed

| When | What to change | Where |
| --- | --- | --- |
| Submissions open | Add the OpenReview link | `call-for-papers.html`, "Submission portal" |
| CVPR assigns the slot | Day, time and room | `index.html` (When / Where), `program.html` (schedule and "Day and room") |
| Dates change | Edit the text, `datetime` and `data-date` | "Important dates" in `index.html` **and** `call-for-papers.html`; track table in `call-for-papers.html` |
| Talks are confirmed | Titles and abstracts | `program.html`, `speakers.html` |
| Papers are accepted | Add `accepted-papers.html` and a menu link on every page | all pages |

The header, menu and footer are repeated in every HTML file, so change them in all five.

The "Next up" label and the strike-through on past dates come from `data-date` and need no manual update.

## Images

- `images/hero.svg`: home page illustration. `images/banner.svg`: the same scene cropped for the other pages.
- `images/people/`: square headshots, 520 x 520 px.
- `images/social-card.png`: preview shown when the site is shared (1200 x 630 px).

Page metadata assumes the site is served at https://dg-ebf.github.io/2027/. If the address changes, update the `canonical` and `og:` tags in each page.
