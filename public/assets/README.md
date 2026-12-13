# Assets

Letakkan file berikut di folder **`public/assets`**:

- `what-if-i-call.mp3` — lagu latar (loop otomatis).
- `foto-01.jpg` sampai `foto-12.jpg` — foto galeri.

Saat build, folder ini disalin ke `dist/assets`, sehingga path di `src/config.js` tetap ditulis `assets/what-if-i-call.mp3` dan seterusnya.

Jika file belum ada, web tetap berjalan: galeri menampilkan kotak kenangan pengganti, dan musik tidak diputar.

## Kompresi foto

Target: **di bawah 300 KB per foto**, sisi terpanjang sekitar 1400–1600 px.

Contoh dengan ImageMagick:

```powershell
magick "foto-asli.jpg" -auto-orient -resize "1600x1600>" -strip -interlace Plane -quality 82 "public/assets/foto-01.jpg"
```

Ulangi untuk `foto-02.jpg` sampai `foto-12.jpg`. Foto berorientasi potret akan otomatis dipotong rapi oleh `object-fit: cover` di galeri.

## Lagu

Gunakan file MP3 bernama tepat `what-if-i-call.mp3`. Usahakan ukurannya di bawah 5 MB agar halaman tetap ringan di jaringan seluler.
