# asbabun-nuzul-sandbox

## Sumber Data & Atribusi

Data teks primer Asbāb al-Nuzūl (*al-Muḥarrar fī Asbāb Nuzūl al-Qurʾān* karya Khālid ibn Sulaymān al-Muzaynī dan *Asbāb Nuzūl al-Qurʾān* karya Abū al-Ḥasan al-Wāḥidī) bersumber dari [Quranpedia.net](https://quranpedia.net) (versi dump 2026-08-10).

## Pengembangan

Situs ini statis (tanpa backend). Jalankan lewat server lokal, mis. `python3 -m http.server 8080`.

CSS dikompilasi dari Tailwind: `npm install && npm run build:css` (hasil: `assets/tailwind.css`). Jalankan ulang bila menambah kelas Tailwind di `index.html`.
