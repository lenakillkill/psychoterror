# AO 6489 — Cuneiform line comparator

Minimal prototype for the first five lines of the transliteration of AO 6489.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Open Terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Contents

- Five lines transcribed from the supplied AO 6489 transliteration PDF.
- Each line is syllabified by splitting the supplied hyphenated transliteration into visible units.
- Four supplied image witnesses per line: Photograph A, Hand copy A, Photograph B, Hand copy B.
- Checkbox selection, per-line image ordering, and synchronized zoom/pan within each line.

## Editing the data

Edit `app/data.json`. Each line has `number`, `text`, and `witnesses`. Each witness has `id`, `label`, `kind`, and `src`. Add images under `public/images/` and point `src` to `/images/your-file.ext`.

The original supplied transliteration is preserved in `text`; the display splits on hyphens and spaces. No translation field is included.

## Notes

This is a prototype. Synchronized zoom/pan applies the same scale and offset to each selected image; it does not geometrically register differently angled photographs.
