# Situs Kecamatan Selangit

Landing page statis dengan [Astro](https://astro.build), Tailwind CSS, dan CMS Sveltia di `/admin`.

## Menjalankan di komputer

```bash
npm install
npm run dev      # buka http://localhost:4321
npm run build    # hasil di folder dist/
```

Perlu Node.js 22.23 atau lebih baru.

## Struktur

| Lokasi | Isi |
|---|---|
| `src/data/site.json` | Nama, profil, data ringkas, batas wilayah, kontak |
| `src/content/<koleksi>/*.md` | Desa, wisata, potensi, budaya, layanan, berita (satu berkas per entri) |
| `src/content.config.ts` | Daftar kolom yang diizinkan di tiap koleksi |
| `src/pages/index.astro` | Halaman depan dan urutan bagiannya |
| `src/styles/global.css` | Warna, huruf, dan gaya umum |
| `public/admin/` | Halaman admin dan konfigurasinya (`config.yml`) |
| `PANDUAN-STAF.md` | Panduan untuk staf kecamatan |

## Yang perlu diisi sebelum tayang

1. `astro.config.mjs` dan `public/admin/config.yml`: ganti alamat situs `selangit.example.id`.
2. `public/admin/config.yml`: ganti `OWNER/REPO` dengan nama repositori GitHub.
3. `src/data/site.json`: isi bagian `kontak` (camat, alamat, telepon, WhatsApp, email, jam layanan).
4. Tambahkan foto lewat halaman admin, atau letakkan di `public/uploads/`.
5. Periksa kembali data ringkas dengan publikasi BPS terbaru dan catat tahunnya.
6. Karang Anom ada di `src/content/wisata/karang-anom.md` dengan status tersembunyi. Aktifkan setelah desa dan aksesnya terkonfirmasi.

## Penayangan

1. Unggah proyek ke repositori GitHub.
2. Hubungkan ke Cloudflare Pages (atau Netlify). Perintah build `npm run build`, folder keluaran `dist`.
3. Pastikan versi Node di layanan hosting sesuai dengan yang dibutuhkan.

## Login admin

CMS menyimpan perubahan ke repositori GitHub, jadi tiap staf membutuhkan akun GitHub yang diberi akses tulis ke repositori. Sveltia CMS dapat masuk memakai token akses pribadi GitHub, sehingga tidak perlu menyiapkan server OAuth sendiri. Periksa dokumentasi Sveltia CMS terbaru untuk langkah login dan izin token yang dibutuhkan sebelum dibagikan ke staf.

## Catatan

- Peta memakai OpenStreetMap yang dimuat dari internet. Bagian peta kosong saat tidak ada koneksi.
- Logo resmi kecamatan belum dipasang. Tambahkan setelah berkas logo resmi tersedia.
- Berkas `public/admin/sveltia-cms.js` berasal dari paket npm `@sveltia/cms`. Salin ulang dari `node_modules/@sveltia/cms/dist/` bila ingin memperbarui versinya.
