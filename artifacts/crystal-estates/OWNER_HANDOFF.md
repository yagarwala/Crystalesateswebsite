# Crystal Estates — Owner Handoff

## Brand and imagery assets (all local, in `public/brand/`)
Originals (backups in `generated-artifacts/crystal-originals/`):
- `lockup.png` 1750x500, transparent. Derivative `lockup-trim.png` 1441x420 (lossless transparent-margin trim). Used in header (sm+), menu, footer.
- `crystalline-c.png` 1264x1304, transparent. Derivatives `c-160.png` 155x160 (mobile header, apple-touch-icon) and `/favicon.png` 64x64.
- `oliver.jpg` 626x834. Derivative `oliver-portrait.webp` 626x834 (re-encode only, no crop or edit).
- `yuvraj.webp` 1023x1537. Derivative `yuvraj-portrait.webp` 562x750 (3:4 crop only, eye-line matched to Oliver at ~45% height; no resize, no edit).
- `pavilion.webp` 1774x887 (+ `pavilion-1200.webp`). Concept study, captioned "Architectural study · An expression of our vision."
- `wall-sign.webp` 1774x887 (+ `wall-sign-1200.webp`). Shown uncropped; captioned as a brand concept, not an existing office or development.
- `/og-image.jpg` 1200x630: original lockup + wall-sign image on patina.
No assets are missing. The previous generated `public/images/*.jpg`, temporary text wordmark, SVG favicon and monogram placeholders have been removed.

## Publishing-dependent information
- **Canonical / absolute URLs:** After the production domain is known, add `<link rel="canonical">` and make `og:url` / `og:image` absolute in `index.html`.
- Founder addresses shown on site: Oliver@crystalestates.us, yuvraj@crystalestates.us (in `src/lib/site.ts`, `FOUNDERS`). Main inbox: admin@crystalestates.us.
- Publishing status was checked: this project is not published and has no assigned production URL yet. No production URL has been invented or taken from the development domain.

## Source transfers
All six supplied transfers returned HTTP 200. Original source dimensions:
| Source | Format | Pixels |
| --- | --- | --- |
| Oliver portrait | JPEG | 626 × 834 |
| Yuvraj portrait | PNG | 1023 × 1537 |
| Separate crystalline C | Transparent PNG | 1264 × 1304 |
| Horizontal lockup | Transparent PNG | 1750 × 500 |
| Architectural wall sign | PNG | 1774 × 887 |
| Pavilion / pool study | PNG | 1774 × 887 |
Website references are exclusively local copies and derivatives; temporary transfer URLs are not present in the application or public assets. The source files have not been interpolated or described as 4K.

## Completed review
- Production Vite build and application TypeScript check pass.
- Browser automation passed 36 page/width combinations: all six pages at 360, 390, 768, 1024, 1440 and 1920 pixels.
- No horizontal page overflow, failed content images or recorded browser console/runtime errors in that run.
- Hero actions remain in the first viewport at the tested widths. A separate 1024 × 650 screenshot confirmed short-laptop visibility.
- Checked chapter selection by click, arrows and End; all five approach expansions; both founder biography expansions; all seven contact purposes and their email drafts.
- Checked mobile menu Escape, keyboard focus containment/restoration, navigation and scroll unlocking; touch chapter selection and menu open/close.
- Checked direct route loads, unknown-route handling, reduced-motion hero visibility and both founders' email links on Home and Founders.
- Desktop/mobile first-viewport and full-page captures were inspected, including the uncropped wall-sign composition and real portrait crops.
- Repeatable browser check: `node scripts/src/crystal-review.mjs`. Captures and the detailed report are in the ignored `generated-artifacts/crystal-review/` directory.
- Email delivery itself is not a website service: links open the visitor's email app and the visitor must send the draft. No mail was sent during testing.
- Nothing was published.

## Focused editorial and interaction review
- The approved composition and original supplied assets are preserved. Yuvraj's teaser and main biography now use the owner's supplied real-estate-focused copy; Oliver's biography is unchanged.
- All specified image/drawing captions and their caption containers are removed, without replacement disclaimers. Existing company-stage copy and descriptive image alt text remain.
- The chapter image is now a single persistent photograph with an animated crop; its connecting spine progresses between chapter centres. Endpoint alignment was measured within two pixels at 390 and 1440 widths.
- The wall photograph has a small dimensional arrival and a non-looping, fine-pointer light response without transforming the photograph. Touch and reduced motion retain a static treatment.
- Menu scroll locking and keyboard handling persist throughout the closing animation; scroll and focus are restored after exit. Detail expansions use coordinated height and text motion.
- Current focused regression passed 18 route/width combinations (all six pages at 360, 390 and 1440), exact new/retired copy assertions, image loads, founder mail links, chapter keyboard/touch controls, five approach expansions, two biography expansions, contact contexts, direct routes, menu behaviour, reduced motion and overflow checks.
- Dedicated motion checks sampled intermediate crop/line states, wall pointer tracking, intermediate opening/closing heights, and menu presence/scroll lock during exit. No errors were recorded in these fresh browser runs.
- TypeScript and production build pass. Desktop and mobile spacing captures were inspected.
- Reproduce with `REVIEW_WIDTHS=360,390,1440 node scripts/src/crystal-review.mjs` and `node scripts/src/crystal-motion-review.mjs`.
- Verification uses Chromium, including mobile/touch emulation; physical devices and Safari were not tested in this pass. No inquiry emails were sent, and the website was not published.

## Enquiries
- All enquiries open a pre-filled draft in the visitor's own email app (mailto to admin@crystalestates.us). The site does not send, store, or receive anything.
- Purpose options, context copy and email draft text live in `src/lib/site.ts` (`PURPOSES`, `buildInquiry`). A future delivery integration (form service or CRM) can reuse `buildInquiry` as the single source of subject/body.
- Contact supports `/contact?purpose=land|investment|architecture|construction|broker|residences|other`.
