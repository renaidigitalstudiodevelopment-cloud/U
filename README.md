# RENAI GVTL Identity Studio V159

Paket aplikasi modular multi-halaman.

## Struktur
- HTML root: halaman aplikasi dan workspace.
- `css/`: stylesheet aktif.
- `js/`: modul JavaScript yang dipakai workspace.
- `assets/backgrounds/`: background kartu bawaan.
- `icons/`: ikon PWA.
- `pwa/`: Service Worker core dan halaman offline.

## Deployment
1. Backup folder hosting saat ini.
2. Upload seluruh isi paket ini dengan struktur folder tetap.
3. Jangan menghapus data situs/browser, IndexedDB, atau LocalStorage.
4. Buka aplikasi secara online agar Service Worker V159 dapat diperbarui.

File kompatibilitas `editor.html` tetap dipertahankan agar tautan lama tidak langsung rusak.
