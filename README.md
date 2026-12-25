# RENAI GVTL Executive Identity Studio V10.5

Web-based editor for CEO, CTO and custom executive identity cards.

## Features
- Preserves the V10.3 front/back card layout and built-in visual template.
- Existing front and back background upload/replace/reset controls retained.
- Edit text directly on the card preview (tap/click a text item).
- Editable side-name label and signature text.
- Draw a digital signature using touch or mouse; PNG signature upload remains available.
- CEO / CTO role presets and custom role input.
- Global CSS accent color picker and preset colors.
- Print both sides at nominal PVC dimensions 85.60 × 53.98 mm; choose “Save as PDF” in the browser print dialog.
- PWA manifest, install prompt and service-worker offline shell for GitHub Pages.
- Form values and directly edited card text are saved locally in the browser.

## GitHub Pages deployment
1. Upload `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`, and `assets/` to the repository root (or keep their relative paths unchanged in a project subfolder).
2. Enable GitHub Pages for the intended branch/folder.
3. Open the HTTPS GitHub Pages URL. Use the browser menu / Install app to install the PWA.
4. For PDF, choose **CETAK / SIMPAN PDF**, enable background graphics in the print dialog, and save as PDF.

## Notes
- PWA installation and service workers require HTTPS (GitHub Pages provides HTTPS).
- The QR library is loaded from its existing CDN. Open the app online once so the browser can cache the script before using QR generation offline.
- Text and form data are saved in local browser storage. Uploaded design images/backgrounds are stored in the app’s IndexedDB store when the browser permits it; clearing site data will remove locally stored assets, so keep source image files available.
- A generated/drawn signature is a visual signature mark, not a cryptographic digital certificate or identity verification.
- Before mass production, test print alignment, bleed/safe area, QR readability and actual PVC output.


## V10.5 — Unified Accent & Full Company Roles
- Added a broad company-wide role library: board, executive, director, management, specialist, technical, administration, operations, and support positions. Custom roles remain available.
- Role selection updates the card title, ID prefix, and small role stamp.
- Unified the selected accent across CSS-based text, profile frames, seals, signature text/underline, borders, card details, and decorative map lines. Background artwork that is baked into uploaded images remains unchanged.
- Kept the digital signature writing baseline visible at all times; the pen stroke follows the selected accent color.
- Migrates saved form/text state from V10.4 where available.
