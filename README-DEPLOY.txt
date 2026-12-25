RENAI GVTL IDENTITY STUDIO — RELEASE V154

ISI PAKET
- index.html
- upgrade-v14.js
- sw.js
- manifest.webmanifest
- icons/icon-192.png
- icons/icon-512.png

PEMBARUAN V150
- Menyelaraskan versi HTML, editor JavaScript, dan Service Worker ke V150.
- Service Worker memakai network-first untuk halaman aplikasi dan upgrade-v14.js, serta cache key baru agar file editor lama tidak tertahan saat perangkat online.
- Membersihkan keterangan yang tidak diperlukan tepat di bawah tombol RESET TATA LETAK pada halaman Tampilan.
- Menghapus kontrol unggah foto globe dan Reset Latar & Globe dari halaman Desain. Artwork globe bawaan kartu tetap dipertahankan.
- Mempertahankan unggah latar depan/belakang dan aset desain lainnya.
- Menggunakan satu jalur unggah tanda tangan: PNG transparan didukung, gambar langsung diterapkan ke kartu, dan aset disimpan di IndexedDB agar dapat dipulihkan setelah aplikasi dibuka kembali. Batas ukuran file tanda tangan 8 MB.
- Menampilkan kembali tombol CETAK / SIMPAN PDF dengan handler cetak asli, ukuran halaman PVC/A4, dan pilihan sisi cetak.
- Mempertahankan ekspor PNG depan/belakang dengan pilihan resolusi 1080p dan 4K.
- Tidak menghapus localStorage, IndexedDB, desain, foto, logo, atau aset pengguna.

CARA MEMASANG
1. Cadangkan ZIP lama sebelum mengganti file hosting.
2. Ekstrak seluruh isi ZIP ini ke root hosting dan timpa file lama: index.html, upgrade-v14.js, sw.js, README-DEPLOY.txt, manifest.webmanifest, dan folder icons.
3. Pastikan file-file tersebut berada pada folder/root yang sama, bukan di dalam folder tambahan.
4. Buka situs melalui Chrome saat online. Muat ulang sekali, lalu tutup aplikasi/PWA sepenuhnya dan buka kembali.
5. Jika tampilan masih lama, buka URL situs langsung di Chrome (bukan ikon PWA), lakukan refresh, kemudian buka PWA kembali. Jangan hapus data situs atau penyimpanan aplikasi.

CETAK PDF
Tekan CETAK / SIMPAN PDF. Pada dialog cetak browser, pilih tujuan “Simpan sebagai PDF”. Ukuran PVC/A4 dan pilihan sisi mengikuti pengaturan di aplikasi.

- Menambahkan kontrol objek untuk tanggal lahir dan status perusahaan pada kedua sisi kartu.
- Memperluas rentang geser horizontal/vertikal dan mereset seluruh skala, tipografi, serta kecerahan melalui Reset Semua Tata Letak.


RELEASE V151 — PROJECT WORKSPACE & EXPORT REPAIR
- Added a Projects workspace with create, save/update, open, rename, and delete actions. Project snapshots are stored in IndexedDB on this device and include form values, editable text, object transforms, range controls, accent, signature canvas, image assets, and element background images where readable.
- Expanded per-object controls: width, height, opacity, letter spacing, font weight, text color, text alignment, show/hide, and lock. Rotation is intentionally omitted.
- Expanded horizontal/vertical slider travel.
- Added JPG export for front and back. PNG/JPG export copies computed styles and canvas pixels to reduce preview/export differences.
- Print clones now preserve computed styling; print CSS enforces zero-margin page layout and exact card dimensions, with A4 centered option.

DEPLOY: Replace the complete previous release with all files in this ZIP. Open once online so Service Worker V151 installs. Projects are device/browser-local; they do not sync between devices or browsers.


PEMBARUAN DIAGNOSTIK V152
- Menyamakan referensi editor pada index.html dengan upgrade-v14.js?v=152 dan cache Service Worker V152.
- Service Worker menggunakan cache shell bernama baru, updateViaCache none pada registrasi, network-first untuk halaman/editor, dan fallback cache yang juga mengenali URL editor versi V152.
- Saat pemasangan, unggah semua file pada paket ke root hosting HTTPS. Jangan membuka index.html langsung dari folder Download untuk menjalankan PWA.
- Jika ikon layar utama masih membuka versi lama setelah deploy: buka alamat HTTPS situs di Chrome, tunggu pemuatan selesai, tutup semua jendela Chrome, lalu buka ikon aplikasi lagi. Jangan hapus data situs atau penyimpanan aplikasi karena dapat menghapus proyek lokal.
CATATAN
- V152 memperbaiki ketidaksesuaian versi dan jalur cache yang ditemukan pada V151. Ini belum dapat membuktikan penyebab renderer crash di perangkat tanpa log Android/Chrome. Uji setelah deploy tetap diperlukan.


RELEASE V154 — PROJECT PERSISTENCE & RESTORE REPAIR
- Project restore now runs at startup after IndexedDB artwork restoration; it reopens the last active project, or the most recently updated project when the active pointer is missing.
- Project snapshots now include complete front/back card DOM markup and root classes/styles in addition to inputs, control values, editable text, object layout, image/background data URLs, ranges, accent, and signature pixels. This preserves V14 per-element styles, dragged positions, decorative elements, and visibility state.
- Project-specific snapshots are written to the existing renai-gvtl-projects-v151 IndexedDB database. Existing project records and the legacy asset database are not deleted or migrated destructively.
- Debounced autosave is connected to editor inputs, contenteditable text, direct card DOM/style changes, object controls, signature drawing, and page lifecycle events (visibilitychange/pagehide). Explicit Save waits for the IndexedDB transaction to complete before showing Tersimpan.
- Opening a different project flushes pending edits to the previous project first. Starting a new project saves the previous active project and restores the editor's pristine card structure; it does not delete prior projects.
- The V14 global saved design may still load during legacy initialization, but the active project's complete snapshot is applied afterward and takes precedence.
- Removed the V14 element-rotation control and rotation editing behavior. Existing intentional CSS decorative rotations in the card artwork remain unchanged.
- Export cleanup releases temporary canvas memory and object URLs; PNG/JPG project exports wait for project restore, assets, fonts, and pending saves.
- Service Worker shell cache is V154 and references upgrade-v14.js?v=154. Old app-shell caches are selectively removed; IndexedDB and LocalStorage project data are not cleared.

VALIDATION SCOPE
- JavaScript syntax checks: run against all inline scripts and upgrade-v14.js.
- Package integrity, required files, project persistence code paths, version references, and absence of a V14 rotation control: statically checked.
- Full Android PWA lifecycle, physical-device memory/crash behavior, visual pixel-parity of PNG/JPG, and A4/PVC PDF print output still require deployment and testing in Chrome Android / desktop print preview. Do not treat static checks as proof of those end-to-end results.

DEPLOY
Replace the complete prior release with every file in this ZIP. Open the HTTPS site online once so Service Worker V154 installs, then close and reopen the PWA. Do not clear site data, IndexedDB, or browser storage during deployment.
