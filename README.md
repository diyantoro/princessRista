# Untuk Princess — Web Ulang Tahun

Web kado ulang tahun statis berbasis **React 19 + Vite 8**. Seluruh alur enam layar, desain, musik, galeri, surat, dan kupon tetap sama seperti versi sebelumnya. Tidak ada backend dan hasil build dapat diunggah ke hosting statis apa pun.

## Menjalankan di lokal

Dibutuhkan Node.js **20.19+** atau **22.12+** (disarankan Node 24).

```powershell
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (biasanya `http://localhost:5173`) dan tambahkan `?preview=1`:

```text
http://localhost:5173/?preview=1
```

Jangan membuka `index.html` langsung dari filesystem (`file://`), karena JSX perlu diproses Vite.

`?preview=1` melewati kunci hitung mundur. Tanpa parameter itu, web hanya terbuka pada **14 Desember 2026, 00.00 WIB** atau setelahnya — selama `event.lockUntilEvent` bernilai `true`.

### Mematikan sementara kunci tanggal

Saat ini kunci tanggal **dimatikan** agar web bisa langsung dibuka untuk pengecekan. Pengaturannya ada di `src/config.js`:

```js
event: {
  lockUntilEvent: false, // false = bisa dibuka kapan saja
}
```

**Sebelum membagikan tautan, ubah kembali menjadi `true`** supaya kejutan tetap terkunci sampai 14 Desember 2026, 00.00 WIB. Setelah mengubah config, jalankan `npm run build` lagi untuk memperbarui folder `dist`.

Untuk menguji layar tertentu tanpa mengklik dari awal, tambahkan `screen` (hanya berlaku bersama `?preview=1`):

```text
?preview=1&screen=intro
?preview=1&screen=greeting
?preview=1&screen=candles
?preview=1&screen=gallery
?preview=1&screen=letter
?preview=1&screen=finale
```

Untuk menguji hasil produksi:

```powershell
npm run build
npm run preview
```

`npm run preview` menyajikan folder `dist` (biasanya di `http://localhost:4173`). Jangan lupa menambahkan `?preview=1` saat menguji sebelum tanggal acara.

### Membuka lewat Laragon

`index.html` di root proyek adalah entry Vite, bukan halaman statis siap pakai. Jangan membuka `http://localhost/princessRista/` atau `http://princessRista.test/` secara langsung, karena Apache tidak dapat memproses JSX dari `src/main.jsx`.

Setelah `npm run build`, buka hasil build:

```text
http://localhost/princessRista/dist/?preview=1
```

Atau gunakan dev server Vite di `http://localhost:5173/?preview=1`. Jika `src/config.js` diubah, jalankan `npm run build` lagi agar isi folder `dist` ikut diperbarui.

## Struktur proyek

```text
index.html               # Titik masuk Vite
src/
  main.jsx               # Render React
  App.jsx                # Alur layar, musik, kunci, konfeti, restart
  config.js              # SEMUA teks, tanggal, surat, dan path aset
  style.css              # Desain lengkap (dipakai ulang dari versi lama)
  components/            # Satu komponen per layar + lightbox/topbar
  hooks/                 # Fokus heading & prefers-reduced-motion
  lib/                   # Template teks, daftar layar, konfeti
public/
  assets/                # Foto dan lagu (disalin apa adanya ke dist)
```

## Mengisi data

Semua teks, nama, tanggal, isi surat, dan path file ada di **`src/config.js`**.

Sebelum membagikan tautan:

1. Taruh lagu di `public/assets/what-if-i-call.mp3`.
2. Taruh foto di `public/assets/foto-01.jpg` sampai `public/assets/foto-12.jpg`.
3. Ganti `letter.body` dengan surat yang sudah ditulis.
4. Cek `event.iso` dan `event.displayDate`.
5. Pastikan `event.lockUntilEvent` sudah kembali `true`.
6. Kompres setiap foto sampai di bawah 300 KB (panduan ada di `public/assets/README.md`).

Path di konfigurasi tetap ditulis `assets/...` karena isi folder `public/assets` disalin ke `dist/assets` saat build.

Jika foto atau lagu belum tersedia, web tetap berjalan: foto diganti kotak kenangan, dan lagu diganti pemberitahuan kecil tanpa error JavaScript.

## Deploy

Hasil deploy adalah isi folder `dist` setelah `npm run build`.

### Netlify

1. Jalankan `npm run build`.
2. Buka [app.netlify.com/drop](https://app.netlify.com/drop).
3. Seret **folder `dist`** (bukan folder proyek).
4. Salin URL yang diberikan Netlify.

### GitHub Pages

1. Jalankan `npm run build`.
2. Buat repository baru, lalu unggah **isi folder `dist`** ke branch `main`.
3. Buka **Settings → Pages**.
4. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Tunggu URL GitHub Pages muncul.

`base: "./"` di `vite.config.js` membuat semua path relatif, sehingga aman untuk GitHub Pages, Netlify, maupun subfolder.

## Catatan

- Halaman memakai `noindex, nofollow, noarchive`.
- Animasi menghormati pengaturan `prefers-reduced-motion`.
- Musik baru diputar setelah tombol **Buka** ditekan, sesuai kebijakan autoplay browser.
- Siapa pun yang memiliki tautan tetap dapat membuka halaman. Hindari menaruh alamat rumah atau data pribadi yang sensitif di dalam surat/foto.
