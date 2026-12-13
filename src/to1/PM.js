const BSS = ['Benar, Benar, Benar', 'Benar, Salah, Benar', 'Benar, Benar, Salah', 'Salah, Salah, Benar', 'Salah, Benar, Salah'];
T.W.pm1 = { judul: 'Pelanggan layanan streaming', teks: `Sejak tahun 2015 hingga tahun 2020, jumlah pelanggan layanan *streaming* di suatu negara selalu meningkat. Data pada grafik ditunjukkan dalam tabel berikut.
| Tahun | 2015 | 2016 | 2017 | 2018 | 2019 | 2020 |
|---|---|---|---|---|---|---|
| Pelanggan (juta) | 54 | 66 | 80 | 96 | 114 | 134 |
Data tersebut dapat dimodelkan oleh fungsi $f(x)=x^2+15x+80$ dengan $f(x)$ adalah jumlah pelanggan layanan *streaming* (dalam juta) dan $x=0$ merepresentasikan tahun 2017.` };
T.W.pm2 = { judul: 'Pasokan telur Warung Rasa Makmur', teks: `Warung Rasa Makmur menerima pasokan telur dari tiga peternakan berbeda untuk dijual kembali. Telur dari Peternakan X dikirim setiap 2 hari sekali sebanyak 60 butir, dari Peternakan Y dikirim setiap 3 hari sekali sebanyak 180 butir, dan dari Peternakan Z dikirim setiap 4 hari sekali sebanyak 240 butir. Pada tanggal 10 Juni 2024, warung tersebut menerima kiriman telur dari ketiga peternakan secara bersamaan untuk pertama kalinya.` };
T.W.pm3 = { judul: 'Kehamilan kembar Bu Sinta', teks: `Bu Sinta sedang hamil anak kembar, satu laki-laki dan satu perempuan. Sebelum kehamilan, lingkar pinggang Bu Sinta adalah 90 cm. Berdasarkan pengamatan bidan, setiap minggu kehamilan akan menambah 8 cm pada lingkar pinggang jika bayinya laki-laki, dan 4 cm jika bayinya perempuan.` };
T.W.pm4 = { judul: 'Kenaikan gaji karyawan', teks: `Sebuah perusahaan setiap bulannya mengalami kenaikan keuntungan tetap. Oleh karena itu, perusahaan akan menaikkan gaji beberapa karyawannya yang memenuhi kriteria setiap bulannya. Kriteria kenaikan gaji dapat terlihat pada tabel berikut.
| Karyawan | Gaji Bulan Pertama | Kenaikan Gaji Setiap Bulan |
|---|---|---|
| Manajer | Rp20 juta | Rp250 ribu |
| Kepala Bidang | Rp15 juta | Rp200 ribu |
| Staf | Rp8 juta | Rp150 ribu |` };
T.W.pm5 = { judul: 'Kasus COVID-19 Kota Velmora', teks: `Kasus COVID-19 di beberapa kota masih terus bertambah setiap harinya. Salah satunya di Kota Velmora. Data terakhir menunjukkan sudah 28.000 orang yang terkonfirmasi terjangkit COVID-19 sampai hari ini. Berikut adalah data terkait orang yang terjangkit COVID-19 di Kota Velmora.
| Aktif | Sembuh | Meninggal | Total Terkonfirmasi |
|---|---|---|---|
| 980 | 26.460 | 560 | 28.000 |` };
T.Q.PM = [
{ w: 'pm1', t: 'Fungsi & pemodelan', d: 1, q: `Berapa prediksi banyaknya pelanggan layanan *streaming* di negara tersebut pada tahun 2024 berdasarkan data di atas?`,
  o: ['156 juta', '180 juta', '206 juta', '234 juta', '264 juta'], a: 3,
  e: `Tahun 2024 berarti $x=7$: $f(7)=49+105+80=234$ juta.` },
{ w: 'pm1', t: 'Fungsi & pemodelan', d: 2, q: `Berdasarkan model di atas, banyaknya pelanggan layanan *streaming* di negara tersebut akan mencapai 180 juta pada tahun ...`,
  o: ['2020', '2021', '2022', '2023', '2024'], a: 2,
  e: `$x^2+15x+80=180\\Rightarrow x^2+15x-100=0\\Rightarrow(x+20)(x-5)=0$. Ambil $x=5$, yaitu tahun $2017+5=2022$.` },
{ w: 'pm1', t: 'Persentase', d: 2, q: `Berdasarkan informasi yang diberikan, perhatikan pernyataan berikut.
(1) Persentase kenaikan jumlah pelanggan layanan *streaming* dari tahun 2017 ke 2018 adalah 13%.
(2) Pelanggan layanan *streaming* pada tahun 2020 adalah 134 juta.
(3) Persentase kenaikan jumlah pelanggan layanan *streaming* dari tahun 2016 ke 2017 adalah 16%.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: ['Benar, Benar, Benar', 'Salah, Benar, Salah', 'Benar, Salah, Benar', 'Salah, Salah, Benar', 'Benar, Benar, Salah'], a: 1,
  e: `(1) 2017→2018: 80 → 96, naik $\\frac{16}{80}=20\\%$: salah.
(2) $f(3)=9+45+80=134$: benar.
(3) 2016→2017: 66 → 80, naik $\\frac{14}{66}\\approx21{,}2\\%$: salah.` },
{ w: 'pm2', t: 'KPK & pola', d: 2, q: `Pada periode 10–25 Juni 2024, banyak hari Warung Rasa Makmur menerima kiriman telur adalah ...`,
  o: ['9 hari', '10 hari', '11 hari', '12 hari', '13 hari'], a: 2,
  e: `X: 10, 12, 14, 16, 18, 20, 22, 24. Y: 10, 13, 16, 19, 22, 25. Z: 10, 14, 18, 22.
Gabungan tanggal berbeda: 10, 12, 13, 14, 16, 18, 19, 20, 22, 24, 25, yaitu 11 hari.` },
{ w: 'pm2', t: 'KPK & pola', d: 2, q: `Selisih banyaknya telur dari Peternakan Z dan Peternakan X yang diterima Warung Rasa Makmur pada bulan Juni 2024 adalah ... butir.`,
  o: ['680', '780', '650', '750', '500'], a: 1,
  e: `X (tiap 2 hari, 10–30 Juni): 11 kali × 60 = 660 butir.
Z (tiap 4 hari: 10, 14, 18, 22, 26, 30): 6 kali × 240 = 1.440 butir.
Selisih = 780 butir.` },
{ w: 'pm2', t: 'KPK & pola', d: 1, q: `Pada tanggal berapakah Warung Rasa Makmur akan kembali menerima kiriman telur dari ketiga peternakan tersebut secara bersamaan?`,
  o: ['14 Juni 2024', '18 Juni 2024', '22 Juni 2024', '28 Juni 2024', '30 Juni 2024'], a: 2,
  e: `KPK(2, 3, 4) = 12, jadi 12 hari setelah 10 Juni, yaitu 22 Juni 2024.` },
{ w: 'pm2', t: 'KPK & pola', d: 3, q: `Mulai tanggal 1 Juli 2024, kiriman telur dari Peternakan X ditambah menjadi 100 butir dan kiriman telur dari Peternakan Y ditambah menjadi 200 butir pada setiap kali pengiriman. Total kiriman telur dari semua peternakan yang diterima Warung Rasa Makmur pada bulan Juli 2024 adalah ... butir.`,
  o: ['3.380', '2.200', '4.560', '8.970', '5.380'], a: 4,
  e: `Lanjutkan jadwal dari Juni (Juni ada 30 hari).
X: terakhir 30 Juni, lalu 2, 4, …, 30 Juli = 15 kali × 100 = 1.500.
Y: terakhir 28 Juni, lalu 1, 4, 7, …, 31 Juli = 11 kali × 200 = 2.200.
Z: terakhir 30 Juni, lalu 4, 8, …, 28 Juli = 7 kali × 240 = 1.680.
Total = 5.380 butir.` },
{ w: 'pm3', t: 'Geometri lingkaran', d: 2, q: `Jika usia kandungan Bu Sinta saat ini adalah 20 minggu, berapa jari-jari perut Bu Sinta saat ini? (Gunakan $\\pi=\\frac{22}{7}$.)`,
  o: ['52,5 cm', '53,5 cm', '54,5 cm', '55,5 cm', '56,5 cm'], a: 0,
  e: `Pertambahan per minggu: 8 + 4 = 12 cm. Setelah 20 minggu: 90 + 240 = 330 cm.
$r=\\dfrac{K}{2\\pi}=\\dfrac{330}{2\\cdot\\frac{22}{7}}=\\dfrac{330\\cdot7}{44}=52{,}5$ cm.` },
{ w: 'pm3', t: 'Perbandingan', d: 1, q: `Jika usia kandungan Bu Sinta saat ini 25 minggu dan setiap pertambahan 50 cm lingkar perut setara dengan 1 kg berat gabungan bayi, maka berat total bayi dalam kandungan Bu Sinta saat ini adalah ... kg.`,
  o: ['4', '5', '6', '7', '8'], a: 2,
  e: `Pertambahan 25 minggu: 25 × 12 = 300 cm, setara $\\frac{300}{50}=6$ kg.` },
{ w: 'pm3', t: 'Perbandingan', d: 2, q: `Berdasarkan informasi yang diberikan, perhatikan pernyataan berikut.
(1) Rasio pertambahan lingkar perut Bu Sinta akibat bayi laki-laki terhadap bayi perempuan dalam 25 minggu kehamilan adalah 2 : 1.
(2) Rasio lingkar perut sebelum kehamilan dengan total pertambahan lingkar perut dalam 25 minggu kehamilan adalah 1 : 1.
(3) Selisih pertambahan lingkar perut akibat bayi laki-laki dan bayi perempuan dalam 30 minggu adalah 120 cm.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: BSS, a: 1,
  e: `(1) 25 × 8 : 25 × 4 = 200 : 100 = 2 : 1: benar.
(2) 90 : 300 = 3 : 10: salah.
(3) 30 × (8 − 4) = 120 cm: benar.` },
{ t: 'Geometri ruang', d: 2, q: `Diketahui ada dua tangki yang terisi penuh dengan air, yaitu tangki A dan tangki B. Kedua tangki tersebut berbentuk tabung dengan jari-jari dan tinggi secara berturut-turut adalah $r_A, H_A$ untuk tangki A dan $r_B, H_B$ untuk tangki B. Jika keran dibuka dan air habis pada waktu yang sama, serta laju keluaran air dari kedua tangki adalah sama, maka perbandingan tinggi tangki $\\dfrac{H_A}{H_B}$ adalah ...`,
  o: ['$\\dfrac{r_A^2}{r_B^2}$', '$\\dfrac{r_B^2}{r_A^2}$', '$\\dfrac{r_A}{r_B}$', '$\\dfrac{r_B}{r_A}$', '$\\left(\\dfrac{r_B}{r_A}\\right)^3$'], a: 1,
  e: `Laju sama dan waktu habis sama, berarti volumenya sama: $\\pi r_A^2H_A=\\pi r_B^2H_B$, sehingga $\\dfrac{H_A}{H_B}=\\dfrac{r_B^2}{r_A^2}$.` },
{ t: 'Geometri ruang', d: 2, q: `Diketahui ada dua tangki yang terisi penuh dengan air, yaitu tangki A dan tangki B. Kedua tangki tersebut berbentuk tabung dengan jari-jari dan tinggi secara berturut-turut adalah $r_A, H_A$ untuk tangki A dan $r_B, H_B$ untuk tangki B. Keran kedua tangki dibuka dan air habis pada waktu yang sama, dengan laju keluaran air dari kedua tangki sama. Jika jari-jari alas tangki A dua kali jari-jari alas tangki B, berapa kali tinggi tangki B dibandingkan tinggi tangki A?`,
  o: ['1 kali', '2 kali', '3 kali', '4 kali', '5 kali'], a: 3,
  e: `Volume sama: $\\dfrac{H_B}{H_A}=\\dfrac{r_A^2}{r_B^2}=\\dfrac{(2r_B)^2}{r_B^2}=4$.` },
{ t: 'Statistika', d: 3, q: `Rata-rata nilai ulangan IPA lima siswa adalah 90, dengan median 92 dan modus 95. Semua nilai ulangan merupakan bilangan asli. Manakah hubungan yang benar antara kuantitas A dan B berikut berdasarkan informasi yang diberikan?
| A | B |
|---|---|
| 11 | Jangkauan nilai ulangan IPA lima siswa |`,
  o: ['$A=B$', '$A>B$', '$A<B$', 'Tidak dapat ditentukan karena informasi yang dibutuhkan tidak cukup'], a: 2,
  e: `Jumlah nilai 450. Urutan: $a, b, 92, 95, 95$ (modus 95 harus muncul minimal dua kali dan lebih besar dari median), sehingga $a+b=168$ dengan $a<b<92$ (jika $a=b$, modusnya tidak tunggal).
$b\\le91\\Rightarrow a\\ge77$, dan $a<b\\Rightarrow a\\le83$.
Jangkauan $=95-a$ bernilai antara 12 dan 18, selalu lebih dari 11. Jadi $A<B$.` },
{ t: 'Aritmetika sosial', d: 1, q: `Sinta ingin membeli sebuah laptop seharga Rp6.000.000,00. Namun, ia baru memiliki uang sebesar Rp1.500.000,00. Untuk menutupi kekurangannya, Sinta memutuskan meminjam uang di koperasi dengan bunga tunggal sebesar 12% per tahun. Ia berencana melunasi pinjaman tersebut dalam waktu 6 bulan. Berapa besar bunga yang harus dibayarkan oleh Sinta selama masa pinjaman?`,
  o: ['Rp230.000,00', 'Rp240.000,00', 'Rp250.000,00', 'Rp260.000,00', 'Rp270.000,00'], a: 4,
  e: `Pinjaman = 6.000.000 − 1.500.000 = 4.500.000.
Bunga = 4.500.000 × 12% × $\\frac{6}{12}$ = 270.000.` },
{ w: 'pm4', t: 'Barisan & deret', d: 2, q: `Daffa merupakan karyawan baru di perusahaan tersebut dengan jabatan kepala bidang. Berapakah jumlah gaji Daffa dalam 1 tahun?`,
  o: ['Rp192.300.000,00', 'Rp190.300.000,00', 'Rp193.200.000,00', 'Rp195.100.000,00', 'Rp196.200.000,00'], a: 2,
  e: `Deret aritmetika $a=15$ juta, $b=0{,}2$ juta, $n=12$.
$S_{12}=\\frac{12}{2}(2\\cdot15+11\\cdot0{,}2)=6(32{,}2)=193{,}2$ juta.` },
{ w: 'pm4', t: 'Barisan & deret', d: 1, q: `Selin merupakan staf baru di perusahaan tersebut. Selin akan mendapatkan gaji bulanan sebesar Rp11 juta pada bulan ke- ...`,
  o: ['19', '20', '21', '22', '23'], a: 2,
  e: `$8+(n-1)\\cdot0{,}15=11\\Rightarrow n-1=20\\Rightarrow n=21$.` },
{ t: 'Bunga majemuk', d: 3, q: `Ani mulai menabung sejak awal Februari dengan jumlah Rp1.500.000,00 setiap awal bulan. Bank tempat Ani menabung memberikan bunga majemuk 12% per tahun yang dihitung setiap bulan (1% per bulan). Namun, pada awal Mei, Ani tidak menabung. Sebaliknya, ia menarik uang sebesar Rp4.500.000,00 untuk membayar biaya kursus. Berapa sisa uang tabungan Ani setelah penarikan tersebut?`,
  o: ['Rp95.701,50', 'Rp110.650,50', 'Rp83.674,50', 'Rp90.601,50', 'Rp115.765,50'], a: 3,
  e: `Nilai tiap setoran pada awal Mei:
Februari: $1.500.000\\times1{,}01^3=1.545.451{,}50$
Maret: $1.500.000\\times1{,}01^2=1.530.150$
April: $1.500.000\\times1{,}01=1.515.000$
Total 4.590.601,50 − 4.500.000 = Rp90.601,50.` },
{ w: 'pm5', t: 'Peluang', d: 1, q: `Dari data di atas, peluang seseorang meninggal setelah terkonfirmasi terkena COVID-19 adalah ...`,
  o: ['1%', '2%', '3%', '4%', '5%'], a: 1,
  e: `$\\frac{560}{28.000}=0{,}02=2\\%$.` },
{ w: 'pm5', t: 'Persentase', d: 2, q: `Setelah dilakukan pengecekan ulang, ternyata dari 26.460 orang yang tercatat sembuh terdapat 420 orang yang masih aktif terjangkit COVID-19. Persentase orang yang sembuh sebenarnya dari total orang yang terkonfirmasi terjangkit COVID-19 adalah ...`,
  o: ['91%', '92%', '93%', '94%', '95%'], a: 2,
  e: `Sembuh sebenarnya = 26.460 − 420 = 26.040. $\\frac{26.040}{28.000}=0{,}93=93\\%$.` },
{ w: 'pm5', t: 'Peluang', d: 2, q: `Berdasarkan data pada tabel (sebelum pengecekan ulang), seseorang dipilih secara acak dari seluruh orang yang terkonfirmasi. Perhatikan pernyataan berikut.
(1) Peluang terpilihnya seseorang yang AKTIF adalah 0,035.
(2) Peluang terpilihnya seseorang yang SEMBUH adalah 0,945.
(3) Peluang terpilihnya seseorang yang AKTIF atau SEMBUH adalah 0,98.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: ['Benar, Benar, Benar', 'Benar, Benar, Salah', 'Benar, Salah, Benar', 'Salah, Benar, Benar', 'Salah, Salah, Benar'], a: 0,
  e: `(1) $\\frac{980}{28.000}=0{,}035$ ✓. (2) $\\frac{26.460}{28.000}=0{,}945$ ✓. (3) Kejadian saling lepas: $0{,}035+0{,}945=0{,}98$ ✓.` }
];
