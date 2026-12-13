T.W.pm1 = { judul: 'Dua Pilihan Tabungan', teks: `Rina menyetor Rp10.000.000 dan tidak melakukan penarikan apa pun. Ia membandingkan dua bank:
• Bank A: bunga tunggal 6% per tahun dari setoran awal.
• Bank B: bunga majemuk 5% per tahun (bunga ditambahkan ke saldo setiap akhir tahun).
Gunakan $1{,}05^8\\approx1{,}4775$ dan $1{,}05^9\\approx1{,}5513$ bila diperlukan.` };
T.W.pm2 = { judul: 'Taman Kompleks', teks: `Sebuah taman berbentuk persegi panjang berukuran 30 m × 20 m. Di tengah taman dibuat kolam berbentuk lingkaran berjari-jari 7 m. Seluruh bagian taman di luar kolam ditanami rumput dengan biaya Rp25.000 per m². Gunakan $\\pi=\\frac{22}7$.` };
T.W.pm3 = { judul: 'Nilai Tes Matematika', teks: `Nilai tes matematika 40 siswa disajikan dalam tabel berikut.
| Nilai | 50 | 60 | 70 | 80 | 90 |
|---|---|---|---|---|---|
| Frekuensi | 4 | 8 | 12 | 10 | 6 |
Siswa yang nilainya di bawah rata-rata kelas wajib mengikuti remedial.` };
T.W.pm4 = { judul: 'Resep Bolu', teks: `Resep untuk 12 potong bolu membutuhkan 300 g tepung, 150 g gula, 3 butir telur, dan 200 ml susu.
Harga bahan: tepung Rp12.000/kg, gula Rp16.000/kg, telur Rp2.000/butir, dan susu Rp18.000/liter. Bahan dapat dibeli sesuai takaran yang dibutuhkan.` };
T.W.pm5 = { judul: 'Perjalanan Kota A ke Kota B', teks: `Jarak Kota A ke Kota B adalah 180 km.
• Sebuah bus berangkat dari Kota A pukul 07.00 dengan kecepatan tetap 60 km/jam. Setelah menempuh 90 km, bus beristirahat selama 1 jam, lalu melanjutkan perjalanan dengan kecepatan yang sama.
• Sebuah mobil berangkat dari Kota A pukul 08.00 melalui jalan yang sama dengan kecepatan tetap 90 km/jam tanpa berhenti.` };
T.Q.PM = [
{ t: 'Aritmetika sosial', d: 1, w: 'pm1', q: `Saldo Rina di Bank A setelah 2 tahun adalah ...`,
  o: ['Rp10.600.000', 'Rp11.000.000', 'Rp11.200.000', 'Rp11.236.000', 'Rp12.000.000'], a: 2,
  e: `Bunga per tahun $600.000$. Setelah 2 tahun $10.000.000+1.200.000=11.200.000$.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm1', q: `Saldo Rina di Bank B setelah 2 tahun adalah ...`,
  o: ['Rp10.500.000', 'Rp11.000.000', 'Rp11.025.000', 'Rp11.050.000', 'Rp11.200.000'], a: 2,
  e: `$10.000.000\\times1{,}05^2=10.000.000\\times1{,}1025=11.025.000$.` },
{ t: 'Pemodelan', d: 3, w: 'pm1', q: `Saldo di Bank B pertama kali melebihi saldo di Bank A pada akhir tahun ke- ...`,
  o: ['5', '7', '8', '9', '10'], a: 3,
  e: `Tahun ke-8: A $=14{,}8$ juta, B $\\approx14{,}775$ juta (A masih lebih besar). Tahun ke-9: A $=15{,}4$ juta, B $\\approx15{,}513$ juta. Jadi tahun ke-9.` },
{ t: 'Aritmetika sosial', d: 3, k: 'bs', w: 'pm1', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Setelah 1 tahun, saldo di Bank A lebih besar daripada di Bank B.', 'Setelah 2 tahun, selisih saldo kedua bank adalah Rp175.000.', 'Bunga yang diterima di Bank B pada tahun kedua lebih besar daripada tahun pertama.', 'Bunga yang diterima di Bank A bertambah setiap tahun.'],
  a: [true, true, true, false],
  e: `(1) 10,6 juta vs 10,5 juta. (2) $11.200.000-11.025.000=175.000$. (3) 525.000 > 500.000. (4) Bunga tunggal tetap 600.000 per tahun.` },

{ t: 'Geometri', d: 2, w: 'pm2', q: `Luas bagian taman yang ditanami rumput adalah ...`,
  o: ['154 m²', '446 m²', '454 m²', '546 m²', '600 m²'], a: 1,
  e: `$600-\\frac{22}7\\cdot49=600-154=446$ m².` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm2', q: `Biaya penanaman rumput seluruhnya adalah ...`,
  o: ['Rp3.850.000', 'Rp11.150.000', 'Rp11.350.000', 'Rp13.650.000', 'Rp15.000.000'], a: 1,
  e: `$446\\times25.000=11.150.000$.` },
{ t: 'Geometri', d: 2, w: 'pm2', q: `Di sekeliling taman akan dipasang pagar dengan tiang setiap 2 m, termasuk di keempat sudut. Banyak tiang yang dibutuhkan adalah ...`,
  o: ['48', '50', '51', '52', '100'], a: 1,
  e: `Keliling $2(30+20)=100$ m. Pada keliling tertutup, banyak tiang $=100:2=50$.` },
{ t: 'Geometri ruang', d: 3, k: 'is', w: 'pm2', q: `Kolam diisi air hingga kedalaman 0,5 m. Volume air di kolam adalah ... m³.`,
  a: 77,
  e: `Luas alas kolam $154$ m². Volume $154\\times0{,}5=77$ m³.` },

{ t: 'Statistika', d: 2, w: 'pm3', q: `Rata-rata nilai tes kelas tersebut adalah ...`,
  o: ['70', '71', '71,5', '72', '72,5'], a: 2,
  e: `$\\dfrac{200+480+840+800+540}{40}=\\dfrac{2.860}{40}=71{,}5$.` },
{ t: 'Statistika', d: 2, w: 'pm3', q: `Median nilai tes kelas tersebut adalah ...`,
  o: ['60', '65', '70', '75', '80'], a: 2,
  e: `Median adalah rata-rata data ke-20 dan ke-21. Frekuensi kumulatif: 4, 12, 24, sehingga keduanya bernilai 70.` },
{ t: 'Persentase', d: 2, w: 'pm3', q: `Persentase siswa yang wajib mengikuti remedial adalah ...`,
  o: ['30%', '40%', '50%', '60%', '70%'], a: 3,
  e: `Nilai di bawah 71,5 adalah 50, 60, dan 70: $4+8+12=24$ siswa $=60\\%$.` },
{ t: 'Statistika', d: 3, k: 'bs', w: 'pm3', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Modus data adalah 70.', 'Jika setiap siswa yang bernilai 50 mendapat tambahan 10 poin, rata-rata kelas naik 1 poin.', 'Lebih dari 40% siswa memperoleh nilai minimal 80.', 'Jangkauan data adalah 40.'],
  a: [true, true, false, true],
  e: `(2) Tambahan total $4\\times10=40$ poin, dibagi 40 siswa $=1$. (3) $16:40=40\\%$, tidak lebih dari 40%. (4) $90-50=40$.` },

{ t: 'Perbandingan', d: 1, w: 'pm4', q: `Tepung yang dibutuhkan untuk membuat 30 potong bolu adalah ...`,
  o: ['600 g', '700 g', '750 g', '800 g', '900 g'], a: 2,
  e: `$300\\times\\frac{30}{12}=750$ g.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm4', q: `Biaya bahan untuk satu potong bolu adalah ...`,
  o: ['Rp1.100', 'Rp1.200', 'Rp1.300', 'Rp1.400', 'Rp1.560'], a: 2,
  e: `Tepung 3.600, gula 2.400, telur 6.000, susu 3.600: total 15.600 untuk 12 potong, atau 1.300 per potong.` },
{ t: 'Perbandingan', d: 3, w: 'pm4', q: `Persediaan bahan lain cukup banyak, tetapi telur hanya tersedia 10 butir. Banyak potong bolu maksimum yang dapat dibuat adalah ...`,
  o: ['30', '36', '40', '42', '48'], a: 2,
  e: `3 telur untuk 12 potong berarti 1 telur untuk 4 potong. 10 telur cukup untuk 40 potong.` },
{ t: 'Persentase', d: 3, w: 'pm4', q: `Jika setiap potong bolu dijual Rp2.500, persentase keuntungan terhadap biaya bahan paling dekat dengan ...`,
  o: ['48%', '52%', '80%', '92%', '120%'], a: 3,
  e: `Untung $1.200$ per potong. $\\dfrac{1.200}{1.300}\\approx92\\%$. Persentase dihitung dari biaya, bukan harga jual.` },

{ t: 'Kecepatan', d: 2, w: 'pm5', q: `Bus tiba di Kota B pukul ...`,
  o: ['10.00', '10.30', '11.00', '11.30', '12.00'], a: 2,
  e: `Waktu tempuh 3 jam ditambah istirahat 1 jam: 07.00 + 4 jam = 11.00.` },
{ t: 'Kecepatan', d: 2, w: 'pm5', q: `Mobil tiba di Kota B lebih awal daripada bus selama ...`,
  o: ['30 menit', '45 menit', '1 jam', '1 jam 30 menit', '2 jam'], a: 2,
  e: `Mobil: 180 : 90 = 2 jam, tiba 10.00. Bus tiba 11.00. Selisih 1 jam.` },
{ t: 'Kecepatan', d: 3, w: 'pm5', q: `Mobil menyusul bus pada pukul ...`,
  o: ['08.30', '09.00', '09.30', '09.45', '10.00'], a: 1,
  e: `Bus mencapai km 90 pukul 08.30 dan berhenti hingga 09.30. Mobil mencapai km 90 pukul 08.00 + 1 jam = 09.00, saat bus masih beristirahat. Jadi mobil menyusul pukul 09.00.` },
{ t: 'Kecepatan', d: 3, k: 'is', w: 'pm5', q: `Kecepatan rata-rata bus dari Kota A ke Kota B, termasuk waktu istirahat, adalah ... km/jam.`,
  a: 45,
  e: `Jarak 180 km, waktu total 4 jam. $180:4=45$ km/jam.` }
];
