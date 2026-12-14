# Ruang Nalar

Ruang Nalar adalah web belajar matematika dan fisika yang ringan, ramah HP, dan tidak perlu akun. Materi memakai contoh sehari-hari, kuis singkat, petunjuk, dan penjelasan jawaban. Progres tersimpan di browser perangkat.

## Menjalankan versi web

Buka `web/index.html` di browser, atau jalankan server lokal dari folder `web`:

```sh
python3 -m http.server 8000 --directory web
```

Lalu buka `http://localhost:8000`.

## Hosting gratis

Web ini statis, jadi bisa di-host tanpa backend dan tanpa membeli domain. Upload isi folder `web` ke layanan hosting statis seperti GitHub Pages atau Netlify; layanan tersebut memberikan alamat gratis. Untuk GitHub Pages, buat repository, unggah `index.html`, `style.css`, dan `app.js`, lalu aktifkan Pages di pengaturan repository.

## Versi terminal Rust

Kuis terminal awal tetap tersedia:

```sh
cargo run
```
