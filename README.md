# RENAI GVTL Identity Studio V10.7 — Privacy-First + Print Fix

A GitHub Pages-ready, installable PWA for designing and printing customizable identity cards.

## What's new in V10.7

- Replaced conflicting print rules with one authoritative print stylesheet.
- Removed the obsolete 85.60 × 47.8 mm print override.
- Both front and back now target the standard CR80 size: 85.60 × 53.98 mm, one card per PDF page.
- Isolated print output from the editor layout to prevent editor spacing and responsive widths from affecting print scale.
- Updated the service-worker cache name so installed PWAs fetch the corrected print stylesheet.

## Retained from V10.6

- All personal and company identity fields start blank. No CEO/founder sample name, birth date, phone, email, address, company name, ID number, status, validity dates, signature text, or side-name is prefilled.
- Added editable company identity fields: company/organization name, tagline, footer/department description, card series, and return note.
- Company and identity data on the card preview can be edited from the form or directly on editable text elements where present.
- Changed the local-storage namespace to `renai-gvtl-identity-studio-v106`; V10.6 does not import previous V10.4/V10.5 identity data.
- Legacy V10.4/V10.5 local identity keys and the old V10.4 uploaded-assets database are removed when V10.6 starts.
- Added **HAPUS SEMUA DATA DI PERANGKAT**. It asks for confirmation, clears the V10.6 identity record and uploaded assets in IndexedDB, removes legacy records, then reloads the blank studio.
- Existing card artwork, front/back background upload, unified accent controls, role library, digital signature pad, PDF print flow, and PWA shell are retained.
- Service worker cache name updated for V10.7 so installed PWAs fetch the corrected print stylesheet.

## Deploy to GitHub Pages

1. Extract this ZIP.
2. Upload the contents of this folder to the root of the GitHub repository (so `index.html`, `manifest.webmanifest`, and `sw.js` are at repository root).
3. In GitHub, open **Settings → Pages**, choose the deployment branch and `/ (root)`, then save.
4. Open the HTTPS GitHub Pages URL. Use the browser's **Install app / Add to Home Screen** option when available.

## Privacy notes

- This is a client-side template. Identity form values and uploaded image assets are stored in the visitor's browser on that device; they are not written into the GitHub repository by the application.
- Do not commit completed cards, personal photos, exported PDFs, or real identity data into the public repository.
- The clear-data button removes this application's saved local identity fields and uploaded assets for the current origin/browser profile. It does not erase downloaded PDFs, screenshots, browser backups, or copies a user manually saved elsewhere.
- GitHub Pages is static hosting. There is no central account, server database, or shared user profile in this package.

## Print

The print layout targets 85.60 × 53.98 mm (CR80). Use the browser's print dialog and select **Save as PDF** or a suitable printer. In the print dialog, use the custom/card page size if offered, set margins to None/0, and set scale to 100% (Actual size). Disable browser headers/footers. If Android Chrome offers only a standard sheet size, do not choose A9 as a substitute for the PVC dimensions; export using the custom CSS page size or use desktop Chrome for the most reliable physical-size PDF. Check front/back alignment with a test print before PVC production.

## Important

A drawn or uploaded signature in this app is a visual signature image, not a certificate-backed digital signature or legally certified electronic signature. Confirm identity data and authorization before issuing cards.
