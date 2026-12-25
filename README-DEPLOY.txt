RENAI GVTL IDENTITY STUDIO — RELEASE V153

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


RELEASE V153 — PROJECT RESTORE & AUTOSAVE REPAIR
- Added automatic restoration of the last active project from the existing IndexedDB project store on startup. Existing V151 project records are retained and remain readable.
- Added serialized, debounced autosave after editor input/change and per-object layout controls. The explicit Save button now uses the same awaited IndexedDB write path.
- Added save flushing on visibilitychange to hidden and pagehide as a best-effort lifecycle fallback. The UI reports saving, saved, and failed states; saved is shown only after the IndexedDB transaction completes.
- Snapshot coverage now includes identified form controls, editable card text, image data, readable background images, canvas content, range values, typography/layout LocalStorage state, and signature canvas.
- Restore waits for image decoding and font readiness, reapplies object transforms and per-object style controls, and rerenders after restoring values. Project switching rebinds the active project ID so autosave does not overwrite another project.
- The Service Worker shell cache and editor URL are advanced together to V153. Only prior caches with this application's cache prefix are removed; IndexedDB and LocalStorage project data are not cleared.
- No rotation feature was added. Existing editor UI, menus, assets, export, and print implementation are retained.

VALIDATION LIMITS
- All inline JavaScript blocks and the new persistence module passed Node.js syntax checks.
- ZIP integrity and required package contents were checked.
- A real Android PWA relaunch/background test, browser IndexedDB interaction test, pixel comparison of PNG/JPG exports, and physical/PDF print validation were not completed in this environment. Perform these on the deployed HTTPS origin before production sign-off.
