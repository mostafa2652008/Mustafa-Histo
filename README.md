# HistoSpot v1.6 — GitHub Pages package

A student-built histology practical trainer. This is an independent study project, not an official Cairo University product.

## Image bank

- **50 Microscope** specimen views extracted from the source PDF.
- **50 paired Monitor** display images for those specimens.
- **9 additional Monitor** images found elsewhere in the PDF.
- **19 electron-micrograph Monitor** images covering cell ultrastructure.
- **128 total exam-bank images** (50 Microscope + 78 Monitor).

The image/page associations are listed in `SOURCE_IMAGE_AUDIT.json`.

## Practical simulation

Every mock exam contains 20 stations: 10 Microscope and 10 Monitor. Three distinct Monitor stations are selected from the electron-micrograph bank and each receives one Label question. The five fixed forms A–E each contain 10 Microscope stations and 10 Monitor stations. The additional annotated teaching images remain in the separate Label Lab.

## Publish on GitHub Pages

All website files and image assets are flat in the repository root (no nested `assets` folder). GitHub's browser upload accepts up to 100 files per batch, so use the two companion ZIP files: `Part1` (89 files) and `Part2` (64 files). Extract Part1 and upload all its contents to the repository root, commit, then extract Part2 and upload all its contents to the same repository root, and commit again. The two sets contain unique filenames and together make the complete 153-file project.

Then open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and save. Keep `index.html`, `data.js`, `app.js`, `sw.js`, `asset-manifest.json`, and every image file together in the repository root. See GitHub's [official browser upload limit](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).
