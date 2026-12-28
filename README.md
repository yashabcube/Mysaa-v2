# MYŚAA v5 — "The Valley"

Static website (no build step). Open `index.html` through any web server, or host it on GitHub Pages.

## Folder map (every folder has fewer than 80 files)
| Folder | What is inside |
|---|---|
| `index.html` | the page |
| `js/` | `app.js` (site + 3D viewer), `bottle.js` (new Radiance Elixir 3D bottle) |
| `fonts/` | Aileron + Newsreader |
| `img/` | hero/section photos, `b-*` backgrounds, `env/` lighting maps |
| `products/` | shop card images |
| `pdp/`, `pdp2/` | product-page photos |
| `ing/` | ingredient photos (glossary, science page) |
| `ingredients/`, `lifestyle/`, `story/`, `bottle/` | section imagery |
| `models/` | 3D bottles (`.txt` = base64 GLB) and `models/labels/` |
| `video/` | **put `dispense.mp4` here** (see below) |

## Upload to GitHub (web upload takes 100 files at a time)
1. Create a new repo, e.g. `mysaa`.
2. Round 1: drag `index.html`, `README.md`, and the folders `js`, `fonts`, `bottle`, `ingredients`, `products` (about 50 files).
3. Round 2: drag `models` (including `labels`) and `story` (about 40 files).
4. Round 3: drag `pdp` (33 files) and `lifestyle` (13 files).
5. Round 4: drag `pdp2` (34 files) and `img` (about 40 files).
6. Round 4b: drag `ing` (26 files).
7. Round 5: create the `video` folder with `dispense.mp4` (7.7 MB).
Commit after each round. Keep the folder names exactly as they are.

## Publish
Repo → Settings → Pages → Deploy from branch → `main` → `/ (root)` → Save. Your site appears at `https://<username>.github.io/<repo>/`.

## Notes
- `video/dispense.mp4` (the dispenser video) could not be included in this zip. Copy it from the artifact's `video/` folder into `video/`.
- Only Radiance Elixir uses the new procedural 3D bottle; other products still use their GLB models.
- Review text and the how-it's-made video are placeholders. Ingredient photos are free-stock previews and may need attribution.
