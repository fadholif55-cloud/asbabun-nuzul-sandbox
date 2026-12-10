# asbabun-nuzul-sandbox

## Sumber Data & Atribusi

Data teks primer Asbāb al-Nuzūl (*al-Muḥarrar fī Asbāb Nuzūl al-Qurʾān* karya Khālid ibn Sulaymān al-Muzaynī dan *Asbāb Nuzūl al-Qurʾān* karya Abū al-Ḥasan al-Wāḥidī) bersumber dari [Quranpedia.net](https://quranpedia.net) (versi dump 2026-08-10).

Teks *Lubāb al-Nuqūl fī Asbāb al-Nuzūl* karya Jalāl al-Dīn al-Suyūṭī diambil dari [al-Maktabah al-Shāmilah](https://shamela.ws/book/2247); setiap entri menautkan halaman sumbernya. Pemasangan riwayat ke nomor ayat dilakukan otomatis lalu ditinjau ulang secara manual.

## Pengembangan

Situs ini statis (tanpa backend). Jalankan lewat server lokal, mis. `python3 -m http.server 8080`.

CSS dikompilasi dari Tailwind: `npm install && npm run build:css` (hasil: `assets/tailwind.css`). Jalankan ulang bila menambah kelas Tailwind di `index.html`.
