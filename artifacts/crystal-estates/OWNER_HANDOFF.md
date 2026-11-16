# Crystal Estates — Owner Handoff

## Brand and imagery assets (all local, in `public/brand/`)
Originals (backups in `generated-artifacts/crystal-originals/`):
- `lockup.png` 1750x500, transparent. Derivative `lockup-trim.png` 1441x420 (lossless transparent-margin trim). Used in header (sm+), menu, footer.
- `crystalline-c.png` 1264x1304, transparent. Derivatives `c-160.png` 155x160 (mobile header, apple-touch-icon) and `/favicon.png` 64x64.
- `oliver.jpg` 626x834. Derivative `oliver-portrait.webp` 626x834 (re-encode only, no crop or edit).
- `yuvraj.webp` 1023x1537. Derivative `yuvraj-portrait.webp` 562x750 (3:4 crop only, eye-line matched to Oliver at ~45% height; no resize, no edit).
- `wall-sign.webp` 1774x887 (+ `wall-sign-1200.webp`). Shown uncropped; remains the single brand-signature image.
- Five user-supplied editorial images are retained as local WebP files in `public/brand/`, each at its supplied 1536x1024 resolution: `home-oak-residence.webp` (492 KB), `live-oak-path.webp` (598 KB), `limestone-pivot-door.webp` (300 KB), `dappled-courtyard-chairs.webp` (438 KB), and `cedar-garden-gate.webp` (557 KB). The former home-oak-residence image also has a 768x512 derivative (141 KB); the corresponding PNG attachments remain the source files.
- The current full-bleed homepage hero is the separately supplied image, retained as `assets-source/crystal-estates-hero-original.png` (1672x941) and served locally as `public/brand/california-fullbleed-hero.webp` (1672x941, about 442 KB). The temporary signed download URL is not used by the site.
- The former pavilion/pool image has been removed from the public asset bundle and all routes.
- `/og-image.jpg` 1200x630: original lockup + wall-sign image on patina.
No assets are missing. The previous generated `public/images/*.jpg`, temporary text wordmark, SVG favicon and monogram placeholders have been removed.

## Publishing-dependent information
- **Canonical / absolute URLs:** After the production domain is known, add `<link rel="canonical">` and make `og:url` / `og:image` absolute in `index.html`.
- Founder order is Yuvraj Agarwala, then Oliver Spina. Yuvraj's visible LinkedIn link points to `https://www.linkedin.com/in/yuvraj-agarwala-b376572a5/`. Founder addresses shown on site: Oliver@crystalestates.us, yuvraj@crystalestates.us. Main inbox: admin@crystalestates.us.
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
- Checked direct route loads, unknown-route handling, reduced-motion hero visibility, supplied hero loading and crops, transparent-to-green header behavior, founder order and ordinals, both founders' email links, and Yuvraj's LinkedIn link on Home and Founders.
- Desktop/mobile first-viewport and full-page captures were inspected, including the uncropped wall-sign composition and real portrait crops.
- Repeatable browser check: `node scripts/src/crystal-review.mjs`. Captures and the detailed report are in the ignored `generated-artifacts/crystal-review/` directory.
- Email delivery itself is not a website service: links open the visitor's email app and the visitor must send the draft. No mail was sent during testing.
- Nothing was published.

## Focused editorial and interaction review
- The approved composition and original supplied assets are preserved. Yuvraj's teaser and main biography now use the owner's supplied real-estate-focused copy; Oliver's biography is unchanged.
- All specified image/drawing captions and their caption containers are removed, without replacement disclaimers. Existing company-stage copy and descriptive image alt text remain.
- The chapter selector now switches between three distinct local images with a brief crossfade; its connecting spine progresses between chapter centres.
- The wall photograph remains uncropped and still. The pointer-following light was removed; a low-opacity leaf shadow moves only at the empty left edge and stops for reduced-motion preferences.
- Menu scroll locking and keyboard handling persist throughout the closing animation; scroll and focus are restored after exit. Detail expansions use coordinated height and text motion.
- The latest focused regression passed all 36 page/width combinations: all six routes at 360, 390, 768, 1024, 1440 and 1920 pixels. It checked image loading and route assignments, no pavilion-image references, no overflow, founder mail links, chapter keyboard/touch behavior, approach and founder details, contact purposes, direct routes, mobile-menu focus/scroll handling, reduced motion and browser errors.
- Dedicated motion checks sampled the image crossfade, chapter-line alignment, static wall-sign photo with limited leaf-shadow motion, intermediate opening/closing heights, and menu presence/scroll lock during exit. No browser errors were recorded.
- TypeScript and production build pass. Desktop and mobile spacing captures were inspected.
- Reproduce with `REVIEW_WIDTHS=360,390,1440 node scripts/src/crystal-review.mjs` and `node scripts/src/crystal-motion-review.mjs`.
- Verification uses Chromium, including mobile/touch emulation; physical devices and Safari were not tested in this pass. No inquiry emails were sent, and the website was not published.

## Final supplied-image pass
- Integrated the five exact editorial image attachments without external photo sourcing or image generation. Original files are 1536x1024 PNG; full-resolution WebP copies and a former 768x512 hero variant are retained locally. The later bespoke full-bleed hero is separately stored and served locally.
- Homepage uses the newly supplied full-bleed hero; the Place / Architecture / Experience selector continues to use separate oak-path, pivot-door and courtyard images. About uses courtyard and oak-path images in separate sections; Approach uses the pivot-door image; Private Access uses the gate image.
- All three selector images are distinct; the five incoming images retain their original pixel dimensions in the full-resolution copies.
- Removed the global grain overlay, pointer-following wall glow and dark wall-image wash. The existing wordmark, wall-sign artwork, elevation drawing, palette, founder portraits, page hierarchy, copy and contact flow remain.
- The responsive review checks all six routes at 360, 390, 768, 1024, 1440 and 1920 widths. The latest route and motion reports passed; desktop and mobile full-page captures were visually inspected. The running review preview is `https://3b872827-5b40-4b9b-95c7-8fa63ec6b1ea-00-2o51y02m7kzuu.janeway.replit.dev/`.

## Enquiries
- Contact, landowner and private-access forms submit to `/api/inquiries` and accepted submissions are stored in the development PostgreSQL database in `public.inquiries`.
- To review submissions, open Replit's **Database** tool, select the development database, open the `inquiries` table, and inspect its rows. The API response never returns saved inquiry details.
- The table stores the inquiry type, contact details, optional land details/message, creation time, source page path and user agent. The schema was pushed to development only; production was not changed.
- Optional email notifications use Nodemailer and remain off until `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` are added through Replit Secrets. `NOTIFY_TO` is optional and defaults to `admin@crystalestates.us`. Without SMTP settings, submissions are still stored and the API logs that notification was skipped. Failed email notifications do not undo a saved inquiry.
- Contact purpose options and their context/prompts live in `src/lib/site.ts` (`PURPOSES`). The public contact route accepts `/contact/?purpose=land|investment|architecture|construction|broker|residences|other`.
- The inbox link and founder email links remain available as fallbacks. No SMTP secrets were requested or added, and no inquiry emails were sent during development verification.
