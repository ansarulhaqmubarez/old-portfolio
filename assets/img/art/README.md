# Brand art (own drawings, no stock, no external files)

Pure SVG, no text (so no font issues), palette from `brand2.css` v201:
blue `#3E6BE8`, ink `#1E2A4A`, rose `#E8799F`, apricot `#F59E6B`, mint `#5CBF9A`.
Checked by rendering in Chromium on a preview sheet. Not yet placed in any page.

| File | Size | Use |
|---|---|---|
| `course-film.svg` | 640x400 | course/work card cover for film and editing (apricot) |
| `course-design.svg` | 640x400 | cover for graphic design and branding (rose) |
| `course-code.svg` | 640x400 | cover for programming and CS (mint) |
| `course-generic.svg` | 640x400 | cover for anything else (dawn gradient) |
| `art-404.svg` | 480x360 | 404 page |
| `art-empty.svg` | 360x260 | empty states (no courses yet, no results, no certificates) |
| `art-auth.svg` | 520x600 | side picture on sign-in / register (hide on phones) |
| `dawn-bg.svg` | 1600x900 | soft page or hero background (`background:url(...) center/cover`) |

Use as normal images: `<img src="assets/img/art/course-film.svg" alt="" width="640" height="400" loading="lazy">`.
They work with the CSP (`img-src 'self'`). Decorative use: empty `alt`. Meaningful use: describe it.
If the palette changes, search and replace the hex values in these files.
