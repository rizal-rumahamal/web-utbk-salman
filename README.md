# Learning Camp Salman

Web belajar UTBK SNBT: materi per subtes, latihan soal HOTS, Try Out dengan pilihan 3 prodi dan cek passing grade, serta psikotes minat bakat untuk rekomendasi jurusan. Sistemnya mengikuti web SKD (SPA tanpa build, bisa jalan di GitHub Pages, mode demo tanpa server, siap dihubungkan ke Supabase). Tema biru laut dan putih.

## Fitur

**Materi & latihan (7 subtes)**
- Penalaran Umum (PU), Pengetahuan dan Pemahaman Umum (PPU), Pemahaman Bacaan dan Menulis (PBM), Pengetahuan Kuantitatif (PK), Literasi Bahasa Indonesia (LBI), Literasi Bahasa Inggris (LBE), Penalaran Matematika (PM)
- Setiap topik: ringkasan materi, contoh soal berpembahasan, dan latihan soal yang langsung dinilai
- Latihan campuran per subtes

**Try Out UTBK (5 paket)**
- 160 soal per paket, susunan dan waktu seperti UTBK SNBT 2026 (PU 30, PPU 20, PBM 20, PK 20, LBI 30, LBE 20, PM 20; total 195 menit)
- Wajib memilih 3 program studi sebelum mulai (data passing grade 5.254 prodi dari 166 kampus)
- Tampilan ala CAT: timer per subtes, ragu-ragu, nomor soal, teks bacaan di samping soal
- Bentuk soal: pilihan ganda, pilihan ganda kompleks (benar/salah), dan isian
- Skor 200–1000 per subtes dengan bobot tingkat kesulitan (mirip IRT), skor akhir = rata-rata
- Hasil: status lolos/berpeluang/belum lolos untuk tiap prodi pilihan, skor per subtes, saran belajar, pembahasan lengkap

**Passing grade**: cari prodi/kampus, filter jenjang dan rumpun, bandingkan dengan skor sendiri.

**Psikotes minat bakat**: tes minat RIASEC (48 butir) dan tes bakat kecerdasan majemuk (40 butir), lalu rekomendasi jurusan yang cocok dan realistis sesuai skor Try Out.

> Passing grade adalah prediksi Zypia (diambil 9 November 2026), bukan nilai ambang resmi SNPMB. Psikotes adalah alat bantu refleksi, bukan tes psikologi resmi.

## Menjalankan

Web ini statis. Aktifkan **Settings → Pages → Deploy from a branch → `main` / root**, lalu buka `https://<akun>.github.io/web-utbk-salman/`.

Uji lokal: `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

Tanpa Supabase, web berjalan dalam **mode demo**: siswa cukup mengisi nama, riwayat disimpan di browser.

### Menghubungkan Supabase (opsional, untuk akun & riwayat di server)
1. Buat project di https://supabase.com, buka **SQL Editor**, jalankan isi `supabase/schema.sql`.
2. **Authentication → URL Configuration**: isi Site URL dan Redirect URL dengan alamat web.
3. Isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di `assets/config.js`. Jangan pernah menaruh `service_role` key di repo.

## Struktur file

```
index.html                 Kerangka halaman (menu, wadah halaman, dialog)
assets/style.css           Tema biru laut & putih
assets/config.js           Pengaturan (Supabase, tanggal UTBK, batas zona lolos)
assets/core.js             Utilitas, format soal (rumus KaTeX, tabel, gambar), data, router
assets/quiz.js             Tampilan soal: pilihan ganda, benar/salah, isian
assets/materi.js           Halaman materi, contoh soal, latihan
assets/exam.js             Try Out: pilih prodi, ujian per subtes, skor, hasil
assets/pg.js               Passing grade & pemilih prodi
assets/psikotes.js         Psikotes minat bakat & rekomendasi
assets/pages.js            Masuk, beranda, riwayat, akun
assets/data/subtes.js      Struktur 7 subtes dan daftar Try Out
assets/data/materi-*.js    Materi, contoh, latihan per subtes
assets/data/to1.js … to5.js  Soal Try Out (dimuat saat dibutuhkan)
assets/data/pg.js          Data passing grade
assets/data/psikotes.js    Butir psikotes
supabase/schema.sql        Tabel profil & hasil, RLS
```

## Menulis soal

```js
{ t: 'Topik', d: 2, q: 'Teks soal, rumus $x^2$, **tebal**', o: ['A', 'B', 'C', 'D', 'E'], a: 2, e: 'Pembahasan' }
{ k: 'bs', q: '...', st: ['Pernyataan 1', 'Pernyataan 2'], a: [true, false], e: '...' }   // benar/salah
{ k: 'is', q: '...', a: 12, e: '...' }                                                      // isian
```
`d` = tingkat kesulitan (1 mudah, 2 sedang, 3 HOTS), dipakai sebagai bobot skor. `w` = id teks bacaan bersama di `T.W`.

Catatan: repo ini publik, jadi kunci jawaban di file JavaScript bisa dibaca siapa pun. Jika nanti Try Out ingin dijadikan premium, pindahkan soalnya ke Supabase seperti di web SKD.
