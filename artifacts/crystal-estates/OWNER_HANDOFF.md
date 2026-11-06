# Crystal Estates — Owner Handoff

## Temporary items to replace
- **Logo:** Original logo assets were not accessible during the build. The site uses a temporary text wordmark (CRYSTAL / ESTATES) in `src/components/site.tsx` (`Wordmark`). No crystalline "C" was recreated.
- **Imagery:** `public/images/*.jpg` are generated architectural studies, captioned "Architectural study · An expression of our vision." They do not depict any Crystal Estates development. Replace with commissioned imagery when available (keep similar sizes, ~200–250 KB).
- **Founder portraits:** Deferred. Monogram panels (OS / YA) are used in `src/pages/founders.tsx` and `src/pages/home.tsx`.
- **Favicon / OG graphic:** `public/favicon.svg` and `public/og-image.png` are temporary typographic placeholders. Replace with originals.
- **Canonical / absolute URLs:** After the production domain is known, add `<link rel="canonical">` and make `og:url` / `og:image` absolute in `index.html`.

## Enquiries
- All enquiries open a pre-filled draft in the visitor's own email app (mailto to admin@crystalestates.us). The site does not send, store, or receive anything.
- Purpose options, context copy and email draft text live in `src/lib/site.ts` (`PURPOSES`, `buildInquiry`). A future delivery integration (form service or CRM) can reuse `buildInquiry` as the single source of subject/body.
- Contact supports `/contact?purpose=land|investment|architecture|construction|broker|residences|other`.
