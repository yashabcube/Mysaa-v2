# MYŚAA patch (28 Dec) — upload to GitHub

Upload these files to your repo, keeping the same folder names, and replace the old ones:

- `index.html`            (replace)
- `js/app.js`             (replace)
- `models/labels/*.png`   (replace all 17 files; fixes the stretched / pale bottle labels)

Then:
1. Make sure `video/dispense.mp4` exists in a `video` folder in the repo (copy it from the artifact if not).
2. Hard-refresh the site (Ctrl+Shift+R).

What this patch contains (phone and tablet only, up to 900px; desktop unchanged)
- Product page: photo carousel in the first section, no 3D model there.
- Second section: 3D bottle spins first (smaller), then the content comes in with a gap above it; background pattern at 70%.
- Journey section: smaller globe.
- Hamburger menu: Shop and About accordions with circled "+", Shop sub-links with count and description, link list with one divider, currency selector and footer text pinned at the bottom on a dark background.
- Benefits section: the four points sit in a 2x2 grid with each row starting at the same height.
- Benefits: the image shrinks to fit above the points, so long text never overlaps it.
- Explore more: 2 columns x 3 rows (6 products) on phone and tablet; desktop stays 5 across.
- Science page (#/science).
