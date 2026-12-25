RENAI GVTL IDENTITY STUDIO V14.0 — PROFESSIONAL EDITION

DEPLOYMENT
Upload/replace these files in the root of the GitHub Pages repository:
- index.html
- upgrade-v14.js
- sw.js
- manifest.webmanifest
- icons/icon-192.png
- icons/icon-512.png
Keep the icons folder structure exactly as shown.

V14.0.2 FEATURES
- V14 object property studio: click individual text, image, and card elements to select; edit font size, weight, family, color, letter spacing, line height, opacity, brightness, shadow, rotation, scale and position.
- Direct drag positioning, per-object lock, duplicate, delete and reset style.
- Save to device, Undo and Redo history, and restore the last saved V14 project.
- High-resolution PNG/JPEG export: 300 DPI, 600 DPI, 3K and 4K-class 4044 x 2550 px for horizontal PVC cards.
- Batch print studio: one employee per line in the form Name | Role | Phone | ID; arrange multiple cards on A4 and choose front, back or both sides.
- PWA shell cache upgraded to V140 with offline-first local app shell. The V14 editor script is cached with the app.

IMPORTANT NOTES
- Existing V13 localStorage namespace renai-gvtl-identity-studio-v106 and IndexedDB database renai-gvtl-studio-assets-v106 are preserved. The service worker does not clear user identity data or uploaded assets.
- V14 project snapshots are stored separately under renai-gvtl-identity-studio-v14.
- The V13 app previously loaded html2canvas and QRCode from a CDN. V14 high-resolution export uses html2canvas when available and a browser-native SVG renderer fallback when offline. QR creation may still need a first online load depending on the original app logic.
- For best offline reliability, open the deployed app once while online and wait for the new service worker to activate before going offline.
- 4K-class export uses 4044 x 2550 px for horizontal PVC. It may require substantial Android memory. If a device runs out of memory, select 600 DPI or 300 DPI.
- Print Studio is intended for A4 sheets. The 2-column layout keeps physical PVC dimensions close to 85.60 x 53.98 mm; check printer scaling is set to 100% / Actual Size and disable Fit to Page. Duplex alignment varies by printer.
- Export sharpness depends on source assets. A low-resolution portrait or logo cannot be made genuinely sharp by increasing output pixels.
- Make a backup of the previous deployment before replacing files.

DATA SAFETY
- Do not delete browser data or uninstall the existing PWA during this update.
- Existing localStorage namespace renai-gvtl-identity-studio-v106 is unchanged.
- Existing IndexedDB database renai-gvtl-studio-assets-v106 is unchanged.


V14.0.2 NAVIGATION / WORKFLOW
- Save Design and Lock Design are located only in Tampilan.
- Undo, Redo, object properties, high-resolution export, and batch Print Studio are located in Cetak & ekspor.
- Object property panel supports individually selected text and visual elements on the front and back cards.
- Undo/Redo rebinds interaction handlers after restoring card snapshots.
