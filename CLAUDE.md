# Proyek: Asbabun Nuzul Geohistorical Sandbox
- Stack: HTML5, Tailwind CSS (CDN), Vanilla JS, Leaflet.js (CDN).
- Aturan Hemat Token: Gunakan tool Edit untuk mengubah bagian kode secara parsial. Jangan menulis ulang seluruh file besar.

## Dataset Kitab Asbāb al-Nuzūl (Quranpedia): `asbab-book-460.json` & `asbab-book-2919.json`
- Sumber: quranpedia.net, dump versi 2026-08-10. Lokasi saat ini `~/Downloads/`; salinan kerja ada di `data/raw/`; hasil migrasi di `data/asbab_books.json` (skrip `migrate_asbab.py`).
- Struktur: `{license, book, schema, ayahs:[{surah, ayah, content:[{text, part, page, ayahs}]}]}`. Field `text` berisi HTML Arab (padanan `arabic_html` di skema internal).
- **Teks Arab asli (`arabic_html`/`text`) dari kedua kitab TIDAK BOLEH diubah, diringkas, atau diparafrasekan.** Render utuh dalam elemen `dir="rtl" lang="ar"`. Terjemahan atau ringkasan Indonesia disimpan di field terpisah dan diberi label sebagai terjemahan.
- Sitasi wajib mengikuti **Chicago Manual of Style 16th Edition** (catatan kaki + bibliografi), dengan metadata:
  - ID 460: Khālid ibn Sulaymān al-Muzaynī, *al-Muḥarrar fī Asbāb Nuzūl al-Qurʾān min Khilāl al-Kutub al-Tisʿah*, 2 jil. (al-Dammām: Dār Ibn al-Jawzī, 1427 H/2006 M), cetakan pertama.
  - ID 2919: Abū al-Ḥasan ʿAlī ibn Aḥmad al-Wāḥidī al-Naysābūrī, *Asbāb Nuzūl al-Qurʾān*, ed. Kamāl Basyūnī Zaghlūl (Beirut: Dār al-Kutub al-ʿIlmiyyah, 1411 H/1991 M). Metadata ini dari pengguna (dataset sendiri kosong: `author`, `edition`, `nasher`).
  - Catatan wajib pada sitasi: penomoran juz (`part`) dan halaman (`page`) mengikuti edisi digital Quranpedia.net (dump 2026-08-10), bukan tentu sama dengan edisi cetak.
- Lisensi: bebas dipakai di aplikasi/situs/riset tanpa kewajiban atribusi, tetapi jika data dipublikasikan ulang sebagai dataset yang bisa diunduh, wajib mencantumkan "Quranpedia.net" + tautan + tanggal versi dump (2026-08-10).
- Proses dan migrasikan isi JSON dengan skrip Python. Jangan memuat seluruh isi JSON ke chat; inspeksi struktur lewat skrip (`keys`, hitungan, sampel dipotong).
- Jangan ubah UI sebelum rencana skema/mapping data disetujui.

## Dataset Lubāb al-Nuqūl (al-Suyūṭī) dari Maktabah Syamilah: book_id 2247
- Sumber: shamela.ws/book/2247 (ed. Aḥmad ʿAbd al-Shāfī, Beirut: Dār al-Kutub al-ʿIlmiyyah, t.t.; nomor halaman = edisi cetak). Cache HTML di `data/raw/shamela-2247/`.
- Skrip `lubab_syamilah.py`: `fetch` (unduh halaman), `build` (potong per "قوله تعالى", cocokkan ayat, gabung ke `data/asbab_books.json`). Field tambahan: `shamela_url`, `page_end`, `match` (cara pencocokan ayat; hasil otomatis, perlu verifikasi).
- Koreksi manual pemasangan ayat ada di `OVERRIDES` / `EXTRA_PAIRS` dalam `lubab_syamilah.py` (kunci: halaman cetak + awal teks). Tambahkan koreksi di sana, jangan edit JSON langsung.
- `migrate_asbab.py` menulis ulang `data/asbab_books.json` tanpa Lubāb: setelah menjalankannya, jalankan lagi `python3 lubab_syamilah.py build`.
- Teks Arab sama aturannya: utuh, hanya tombol/jangkar situs dan tag `<p>` yang dibuang.
