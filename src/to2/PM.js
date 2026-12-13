T.W.pm1 = { judul: 'Tarif Ojek Daring', teks: `Sebuah aplikasi ojek daring menerapkan tarif berikut.
• Rp10.000 untuk 4 km pertama.
• Rp2.500 untuk setiap km berikutnya (jarak dibulatkan ke km terdekat).
• Pada jam sibuk (06.00–09.00), total tarif dinaikkan 20%.
• Promo: potongan Rp5.000 jika total tarif (setelah kenaikan jam sibuk, bila ada) minimal Rp25.000.` };
T.W.pm2 = { judul: 'Akuarium', teks: `Sebuah akuarium berbentuk balok tanpa tutup berukuran panjang 80 cm, lebar 40 cm, dan tinggi 50 cm. Mula-mula akuarium berisi air setinggi 30 cm. (1 liter = 1.000 cm³)` };
T.W.pm3 = { judul: 'Penjualan Roti Koperasi', teks: `Koperasi sekolah mencatat penjualan roti selama lima hari.
| Hari | Senin | Selasa | Rabu | Kamis | Jumat |
|---|---|---|---|---|---|
| Roti terjual | 40 | 35 | 50 | 45 | 30 |
Harga jual roti Rp4.000 per buah, sedangkan modalnya Rp2.500 per buah. Roti yang tidak terjual dikembalikan ke pemasok tanpa biaya.` };
T.W.pm4 = { judul: 'Undian Kupon', teks: `Dalam sebuah kotak terdapat 20 kupon: 2 kupon hadiah utama, 5 kupon hadiah hiburan, dan sisanya kupon kosong (tidak berhadiah). Kupon diambil secara acak.` };
T.W.pm5 = { judul: 'Program Latihan Lari', teks: `Seorang atlet menyusun program latihan lari. Pada hari pertama ia berlari 2 km, dan setiap hari berikutnya jaraknya bertambah 0,5 km. Setelah jarak harian mencapai 8 km, ia mempertahankan jarak 8 km per hari.` };
T.Q.PM = [
{ t: 'Aritmetika sosial', d: 2, w: 'pm1', q: `Biaya perjalanan sejauh 10 km pada pukul 11.00 adalah ...`,
  o: ['Rp15.000', 'Rp20.000', 'Rp22.500', 'Rp25.000', 'Rp30.000'], a: 1,
  e: `$10.000+6\\times2.500=25.000$. Memenuhi syarat promo, dikurangi 5.000: Rp20.000.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm1', q: `Biaya perjalanan sejauh 10 km pada pukul 07.00 adalah ...`,
  o: ['Rp20.000', 'Rp24.000', 'Rp25.000', 'Rp30.000', 'Rp35.000'], a: 2,
  e: `Tarif dasar 25.000, jam sibuk $\\times1{,}2=30.000$, promo $-5.000$: Rp25.000.` },
{ t: 'Pemodelan', d: 3, w: 'pm1', q: `Di luar jam sibuk, jarak terjauh (dalam km bulat) yang dapat ditempuh dengan uang Rp20.000 adalah ...`,
  o: ['8 km', '9 km', '10 km', '11 km', '12 km'], a: 2,
  e: `8 km: 20.000. 9 km: 22.500 (belum dapat promo), terlalu mahal. 10 km: 25.000 − 5.000 = 20.000, cukup. 11 km: 27.500 − 5.000 = 22.500, tidak cukup. Jadi 10 km. Promo membuat jarak lebih jauh bisa lebih murah.` },
{ t: 'Aritmetika sosial', d: 3, k: 'bs', w: 'pm1', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Perjalanan 4 km di luar jam sibuk berbiaya Rp10.000.', 'Perjalanan 9 km pada jam sibuk berbiaya Rp22.000.', 'Di luar jam sibuk, perjalanan 8 km lebih murah daripada perjalanan 10 km.', 'Untuk jarak yang sama, biaya pada jam sibuk selalu lebih mahal daripada di luar jam sibuk.'],
  a: [true, true, false, false],
  e: `(2) $22.500\\times1{,}2=27.000$, dapat promo: 22.000. (3) Keduanya Rp20.000. (4) 9 km di luar jam sibuk Rp22.500 (tanpa promo), sedangkan pada jam sibuk Rp22.000. Jadi tidak selalu lebih mahal.` },

{ t: 'Geometri ruang', d: 1, w: 'pm2', q: `Volume air mula-mula di dalam akuarium adalah ...`,
  o: ['64 liter', '80 liter', '96 liter', '120 liter', '160 liter'], a: 2,
  e: `$80\\times40\\times30=96.000$ cm³ $=96$ liter.` },
{ t: 'Geometri ruang', d: 2, w: 'pm2', q: `Sebuah batu dimasukkan ke akuarium dan tenggelam seluruhnya. Permukaan air naik 2 cm. Volume batu adalah ...`,
  o: ['3.200 cm³', '4.800 cm³', '6.400 cm³', '8.000 cm³', '9.600 cm³'], a: 2,
  e: `Volume batu = volume air yang naik: $80\\times40\\times2=6.400$ cm³.` },
{ t: 'Debit', d: 2, w: 'pm2', q: `Sebelum batu dimasukkan, akuarium diisi dengan keran berdebit 4 liter per menit hingga penuh. Waktu yang diperlukan adalah ...`,
  o: ['8 menit', '12 menit', '16 menit', '20 menit', '24 menit'], a: 2,
  e: `Sisa tinggi 20 cm: $80\\times40\\times20=64.000$ cm³ $=64$ L. $64:4=16$ menit.` },
{ t: 'Geometri ruang', d: 3, k: 'is', w: 'pm2', q: `Luas kaca yang diperlukan untuk membuat akuarium tersebut (tanpa tutup) adalah ... cm².`,
  a: 15200,
  e: `Alas $80\\times40=3.200$, dua sisi panjang $2\\times80\\times50=8.000$, dua sisi lebar $2\\times40\\times50=4.000$. Total $15.200$ cm².` },

{ t: 'Statistika', d: 1, w: 'pm3', q: `Rata-rata roti yang terjual per hari adalah ...`,
  o: ['35', '38', '40', '42', '45'], a: 2,
  e: `$(40+35+50+45+30):5=200:5=40$.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm3', q: `Total keuntungan koperasi dari penjualan roti selama lima hari adalah ...`,
  o: ['Rp200.000', 'Rp250.000', 'Rp300.000', 'Rp500.000', 'Rp800.000'], a: 2,
  e: `Untung per roti Rp1.500. $200\\times1.500=300.000$.` },
{ t: 'Statistika', d: 2, w: 'pm3', q: `Agar rata-rata penjualan selama enam hari (Senin–Sabtu) menjadi 42 roti, banyak roti yang harus terjual pada hari Sabtu adalah ...`,
  o: ['42', '46', '50', '52', '54'], a: 3,
  e: `$6\\times42-200=252-200=52$.` },
{ t: 'Persentase', d: 3, w: 'pm3', q: `Persentase kenaikan penjualan dari Selasa ke Rabu paling dekat dengan ...`,
  o: ['15%', '30%', '35%', '43%', '50%'], a: 3,
  e: `$\\dfrac{50-35}{35}=\\dfrac{15}{35}\\approx42{,}9\\%$. Kesalahan umum: membagi dengan 50 (hasil 30%).` },

{ t: 'Peluang', d: 1, w: 'pm4', q: `Jika diambil satu kupon, peluang mendapat hadiah (utama atau hiburan) adalah ...`,
  o: ['0,10', '0,25', '0,35', '0,50', '0,65'], a: 2,
  e: `$\\dfrac{2+5}{20}=0{,}35$.` },
{ t: 'Peluang', d: 3, w: 'pm4', q: `Jika diambil dua kupon sekaligus, peluang keduanya kupon kosong adalah ...`,
  o: ['$\\dfrac{39}{95}$', '$\\dfrac{169}{400}$', '$\\dfrac{13}{20}$', '$\\dfrac{12}{19}$', '$\\dfrac{78}{400}$'], a: 0,
  e: `Kupon kosong 13. $\\dfrac{C(13,2)}{C(20,2)}=\\dfrac{78}{190}=\\dfrac{39}{95}$.` },
{ t: 'Peluang', d: 2, w: 'pm4', q: `Kupon pertama yang diambil ternyata hadiah utama dan tidak dikembalikan. Peluang kupon kedua juga hadiah utama adalah ...`,
  o: ['$\\dfrac1{20}$', '$\\dfrac1{19}$', '$\\dfrac2{19}$', '$\\dfrac1{10}$', '$\\dfrac1{190}$'], a: 1,
  e: `Tersisa 19 kupon dengan 1 hadiah utama: $\\frac1{19}$.` },
{ t: 'Peluang', d: 3, k: 'bs', w: 'pm4', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Peluang mendapat kupon kosong pada satu pengambilan adalah 0,65.', 'Peluang mendapat hadiah hiburan pada satu pengambilan adalah $\\frac14$.', 'Jika diambil dua kupon sekaligus, peluang keduanya hadiah utama adalah $\\frac1{190}$.', 'Jika ditambahkan 5 kupon kosong, peluang mendapat hadiah pada satu pengambilan menjadi 0,3.'],
  a: [true, true, true, false],
  e: `(1) $\\frac{13}{20}$. (2) $\\frac5{20}$. (3) $\\frac{1}{C(20,2)}=\\frac1{190}$. (4) $\\frac7{25}=0{,}28$, bukan 0,3.` },

{ t: 'Barisan & deret', d: 1, w: 'pm5', q: `Jarak yang ditempuh atlet pada hari ke-7 adalah ...`,
  o: ['4 km', '4,5 km', '5 km', '5,5 km', '6 km'], a: 2,
  e: `$2+6\\times0{,}5=5$ km.` },
{ t: 'Barisan & deret', d: 2, w: 'pm5', q: `Atlet pertama kali berlari sejauh 8 km pada hari ke- ...`,
  o: ['11', '12', '13', '14', '16'], a: 2,
  e: `$2+0{,}5(n-1)=8\\Rightarrow n-1=12\\Rightarrow n=13$.` },
{ t: 'Barisan & deret', d: 2, w: 'pm5', q: `Total jarak lari selama 10 hari pertama adalah ...`,
  o: ['40 km', '42,5 km', '45 km', '47,5 km', '50 km'], a: 1,
  e: `$U_{10}=6{,}5$. $S_{10}=\\frac{10}2(2+6{,}5)=42{,}5$ km.` },
{ t: 'Barisan & deret', d: 3, k: 'is', w: 'pm5', q: `Total jarak lari selama 15 hari pertama adalah ... km.`,
  a: 81,
  e: `Hari 1–13: $\\frac{13}2(2+8)=65$ km. Hari 14–15: $2\\times8=16$ km. Total 81 km.` }
];
