T.W.pm1 = { judul: 'Tagihan Listrik Rumah', teks: `Sebuah rumah menggunakan peralatan listrik berikut setiap hari.
| Peralatan | Daya | Lama pemakaian per hari |
|---|---|---|
| AC | 800 W | 8 jam |
| Kulkas | 150 W | 24 jam |
| Lampu (10 buah) | 10 W per buah | 6 jam |
| Televisi | 100 W | 5 jam |
Tarif listrik Rp1.450 per kWh. Satu bulan dihitung 30 hari. (1 kWh = 1.000 W selama 1 jam)` };
T.W.pm2 = { judul: 'Gelas Jus', teks: `Sebuah gelas berbentuk tabung memiliki jari-jari alas 3,5 cm dan tinggi 12 cm. Sebuah teko berisi 2 liter jus. Gunakan $\\pi=\\frac{22}7$ dan 1 liter = 1.000 cm³.` };
T.W.pm3 = { judul: 'Penjualan Tiket Konser', teks: `| Kategori | Harga per tiket | Kuota | Terjual |
|---|---|---|---|
| VIP | Rp1.500.000 | 200 | 180 |
| Festival | Rp750.000 | 1.000 | 900 |
| Tribun | Rp400.000 | 1.500 | 1.350 |` };
T.W.pm4 = { judul: 'Sandi Loker', teks: `Loker siswa dikunci dengan sandi 4 digit. Setiap digit dipilih dari angka 0 sampai 9, dan angka 0 boleh berada di posisi pertama.` };
T.W.pm5 = { judul: 'Pertumbuhan Pengguna Aplikasi', teks: `Dua aplikasi belajar diluncurkan pada bulan yang sama.
• Aplikasi A memiliki 1.000 pengguna pada bulan pertama, dan jumlah penggunanya naik 20% dari bulan sebelumnya setiap bulan.
• Aplikasi B memiliki 1.500 pengguna pada bulan pertama, dan jumlah penggunanya bertambah 150 orang setiap bulan.` };
T.Q.PM = [
{ t: 'Energi listrik', d: 2, w: 'pm1', q: `Energi listrik yang digunakan rumah tersebut dalam sehari adalah ...`,
  o: ['9,6 kWh', '10,5 kWh', '11,1 kWh', '12,4 kWh', '14,0 kWh'], a: 2,
  e: `AC 6,4 + kulkas 3,6 + lampu 0,6 + TV 0,5 = 11,1 kWh.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm1', q: `Biaya listrik rumah tersebut selama satu bulan adalah ...`,
  o: ['Rp416.250', 'Rp456.750', 'Rp482.850', 'Rp497.400', 'Rp512.300'], a: 2,
  e: `$11{,}1\\times30=333$ kWh. $333\\times1.450=482.850$.` },
{ t: 'Persentase', d: 3, w: 'pm1', q: `AC diganti dengan AC inverter yang menghemat energi 40% dengan lama pemakaian sama. Penghematan biaya listrik per bulan adalah ...`,
  o: ['Rp76.800', 'Rp92.800', 'Rp111.360', 'Rp139.200', 'Rp193.140'], a: 2,
  e: `Hemat $0{,}4\\times6{,}4=2{,}56$ kWh per hari, atau $76{,}8$ kWh per bulan. $76{,}8\\times1.450=111.360$.` },
{ t: 'Energi listrik', d: 3, k: 'bs', w: 'pm1', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['AC menyumbang lebih dari separuh energi listrik harian.', 'Energi harian kulkas lebih besar daripada gabungan lampu dan televisi.', 'Mengurangi pemakaian televisi 1 jam per hari menghemat 3 kWh per bulan.', 'Mematikan seluruh lampu menghemat lebih dari 10% tagihan.'],
  a: [true, true, true, false],
  e: `(1) $6{,}4:11{,}1\\approx58\\%$. (2) 3,6 > 1,1. (3) $0{,}1\\times30=3$ kWh. (4) $0{,}6:11{,}1\\approx5{,}4\\%$.` },

{ t: 'Geometri ruang', d: 1, w: 'pm2', q: `Volume gelas jika terisi penuh adalah ...`,
  o: ['346,5 cm³', '385 cm³', '462 cm³', '528 cm³', '1.848 cm³'], a: 2,
  e: `$\\frac{22}7\\times3{,}5^2\\times12=\\frac{22}7\\times12{,}25\\times12=462$ cm³.` },
{ t: 'Geometri ruang', d: 2, w: 'pm2', q: `Jika setiap gelas diisi jus hingga $\\frac34$ tingginya, banyak gelas maksimum yang dapat diisi penuh sesuai takaran dari teko adalah ...`,
  o: ['4', '5', '6', '7', '8'], a: 1,
  e: `Satu gelas $\\frac34\\times462=346{,}5$ cm³. $2.000:346{,}5\\approx5{,}77$, jadi 5 gelas.` },
{ t: 'Geometri ruang', d: 3, w: 'pm2', q: `Ke dalam gelas yang terisi jus $\\frac34$ bagian dimasukkan kubus-kubus logam berusuk 2 cm yang tenggelam seluruhnya. Banyak kubus maksimum yang dapat dimasukkan tanpa membuat jus tumpah adalah ...`,
  o: ['12', '13', '14', '15', '16'], a: 2,
  e: `Ruang kosong $462-346{,}5=115{,}5$ cm³. Volume satu kubus 8 cm³. $14\\times8=112\\le115{,}5$, sedangkan $15\\times8=120$ melebihi. Jadi 14.` },
{ t: 'Geometri ruang', d: 2, k: 'is', w: 'pm2', q: `Tinggi jus di dalam gelas yang terisi $\\frac34$ bagian adalah ... cm.`,
  a: 9,
  e: `$\\frac34\\times12=9$ cm.` },

{ t: 'Persentase', d: 1, w: 'pm3', q: `Persentase seluruh tiket yang terjual dari total kuota adalah ...`,
  o: ['80%', '85%', '88%', '90%', '95%'], a: 3,
  e: `$\\dfrac{180+900+1.350}{200+1.000+1.500}=\\dfrac{2.430}{2.700}=90\\%$.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm3', q: `Total pendapatan dari penjualan tiket adalah ...`,
  o: ['Rp1.215.000.000', 'Rp1.350.000.000', 'Rp1.485.000.000', 'Rp1.650.000.000', 'Rp1.750.000.000'], a: 2,
  e: `VIP 270 juta + Festival 675 juta + Tribun 540 juta = 1,485 miliar.` },
{ t: 'Data', d: 2, w: 'pm3', q: `Kategori yang menyumbang pendapatan terbesar adalah ...`,
  o: ['VIP', 'Festival', 'Tribun', 'VIP dan Tribun sama', 'Festival dan Tribun sama'], a: 1,
  e: `Festival Rp675 juta, terbesar meskipun harga per tiketnya bukan yang termahal.` },
{ t: 'Data', d: 3, k: 'bs', w: 'pm3', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Setiap kategori terjual 90% dari kuotanya.', 'Pendapatan kategori VIP lebih dari 20% total pendapatan.', 'Jika sisa tiket Tribun terjual habis, pendapatan bertambah Rp60.000.000.', 'Rata-rata harga per tiket yang terjual lebih dari Rp600.000.'],
  a: [true, false, true, true],
  e: `(2) $270:1.485\\approx18{,}2\\%$. (3) $150\\times400.000=60$ juta. (4) $1.485.000.000:2.430\\approx611.111$.` },

{ t: 'Kaidah pencacahan', d: 1, w: 'pm4', q: `Banyak sandi yang mungkin jika digit boleh berulang adalah ...`,
  o: ['5.040', '6.561', '9.000', '10.000', '40'], a: 3,
  e: `$10^4=10.000$.` },
{ t: 'Kaidah pencacahan', d: 2, w: 'pm4', q: `Banyak sandi yang mungkin jika keempat digitnya harus berbeda adalah ...`,
  o: ['210', '2.520', '4.536', '5.040', '10.000'], a: 3,
  e: `$10\\cdot9\\cdot8\\cdot7=5.040$.` },
{ t: 'Kaidah pencacahan', d: 3, w: 'pm4', q: `Banyak sandi dengan digit pertama genap dan keempat digitnya berbeda adalah ...`,
  o: ['1.680', '2.016', '2.520', '2.880', '5.040'], a: 2,
  e: `Digit pertama genap: 0, 2, 4, 6, 8 (5 cara). Sisanya $9\\cdot8\\cdot7$. Total $5\\cdot504=2.520$.` },
{ t: 'Peluang', d: 3, w: 'pm4', q: `Sebuah sandi (digit boleh berulang) dibuat secara acak. Peluang sandi memuat paling sedikit satu angka 0 adalah ...`,
  o: ['0,1000', '0,3439', '0,4000', '0,6561', '0,9000'], a: 1,
  e: `$1-P(\\text{tanpa angka }0)=1-0{,}9^4=1-0{,}6561=0{,}3439$.` },

{ t: 'Barisan geometri', d: 1, w: 'pm5', q: `Banyak pengguna aplikasi A pada bulan ketiga adalah ...`,
  o: ['1.400', '1.440', '1.480', '1.500', '1.728'], a: 1,
  e: `$1.000\\times1{,}2^2=1.440$.` },
{ t: 'Barisan geometri', d: 2, w: 'pm5', q: `Pengguna aplikasi A pertama kali melebihi 2.000 orang pada bulan ke- ...`,
  o: ['4', '5', '6', '7', '8'], a: 1,
  e: `Bulan 4: 1.728. Bulan 5: $1.728\\times1{,}2=2.073{,}6$. Jadi bulan ke-5.` },
{ t: 'Pemodelan', d: 3, w: 'pm5', q: `Pengguna aplikasi A pertama kali lebih banyak daripada pengguna aplikasi B pada bulan ke- ...`,
  o: ['4', '5', '6', '7', '8'], a: 2,
  e: `Bulan 5: A ≈ 2.074, B = 2.100 (B masih unggul). Bulan 6: A ≈ 2.488, B = 2.250. Jadi bulan ke-6.` },
{ t: 'Barisan aritmetika', d: 2, k: 'is', w: 'pm5', q: `Banyak pengguna aplikasi B pada bulan ke-10 adalah ...`,
  a: 2850,
  e: `$1.500+9\\times150=2.850$.` }
];
