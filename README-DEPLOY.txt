RENAI GVTL IDENTITY STUDIO — RELEASE V150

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
