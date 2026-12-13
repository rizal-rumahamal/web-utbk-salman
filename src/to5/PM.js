T.W.pm1 = { judul: 'Paket Internet', teks: `Sebuah operator menawarkan dua paket internet bulanan.
| Paket | Biaya bulanan | Kuota | Biaya kelebihan pemakaian |
|---|---|---|---|
| A | Rp60.000 | 15 GB | Rp4.000 per GB |
| B | Rp90.000 | 30 GB | Rp2.000 per GB |
Biaya kelebihan dihitung untuk setiap GB pemakaian di atas kuota (boleh pecahan GB).` };
T.W.pm2 = { judul: 'Kolam Renang Sekolah', teks: `Kolam renang sekolah berbentuk balok dengan panjang 10 m, lebar 5 m, dan kedalaman 1,5 m. Kolam diisi menggunakan pompa berdebit 500 liter per menit. (1 m³ = 1.000 liter)` };
T.W.pm3 = { judul: 'Survei Transportasi Siswa', teks: `Hasil survei terhadap 40 siswa kelas XII tentang alat transportasi utama ke sekolah:
| Transportasi | Banyak siswa |
|---|---|
| Jalan kaki | 6 |
| Sepeda | 8 |
| Sepeda motor | 14 |
| Angkot | 8 |
| Mobil | 4 |` };
T.W.pm4 = { judul: 'Promo Baju Lebaran', teks: `Sebuah baju dijual seharga Rp200.000 di tiga toko dengan promo berbeda.
• Toko X: diskon 30%, lalu diskon lagi 20% dari harga setelah diskon pertama.
• Toko Y: diskon langsung 45%.
• Toko Z: beli 2 gratis 1 (membayar 2 baju untuk mendapat 3 baju), tanpa diskon lain.` };
T.W.pm5 = { judul: 'Dua Jenis Tabungan', teks: `Raka menyetor Rp2.000.000 ke dua jenis tabungan berbeda (masing-masing Rp2.000.000) dan tidak menyetor atau mengambil uang lagi.
• Tabungan A: bunga majemuk 10% per tahun.
• Tabungan B: bunga tunggal 12% per tahun (dihitung dari setoran awal).` };
T.Q.PM = [
{ t: 'Fungsi linear', d: 2, w: 'pm1', q: `Jika pemakaian dalam sebulan 20 GB, maka ...`,
  o: ['Paket A lebih murah Rp10.000', 'Paket B lebih murah Rp10.000', 'Biaya kedua paket sama', 'Paket A lebih murah Rp30.000', 'Paket B lebih murah Rp20.000'], a: 0,
  e: `A: $60.000+5\\times4.000=80.000$. B: $90.000$. A lebih murah Rp10.000.` },
{ t: 'Persamaan linear', d: 3, k: 'is', w: 'pm1', q: `Biaya kedua paket akan sama jika pemakaian dalam sebulan sebesar ... GB.`,
  a: 22.5,
  e: `Untuk $15<x\\le30$: $60.000+4.000(x-15)=90.000\\Rightarrow x-15=7{,}5\\Rightarrow x=22{,}5$.` },
{ t: 'Fungsi linear', d: 2, w: 'pm1', q: `Selisih biaya kedua paket untuk pemakaian 35 GB adalah ...`,
  o: ['Rp20.000', 'Rp30.000', 'Rp40.000', 'Rp50.000', 'Rp60.000'], a: 2,
  e: `A: $60.000+20\\times4.000=140.000$. B: $90.000+5\\times2.000=100.000$. Selisih Rp40.000.` },
{ t: 'Analisis', d: 3, k: 'bs', w: 'pm1', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Untuk pemakaian 10 GB, paket A lebih murah.', 'Untuk pemakaian 25 GB, paket B lebih murah.', 'Biaya paket A untuk pemakaian 30 GB adalah Rp120.000.', 'Untuk pemakaian di atas 30 GB, selisih biaya kedua paket selalu tetap.'],
  a: [true, true, true, false],
  e: `25 GB: A $=100.000$, B $=90.000$. Di atas 30 GB, A naik Rp4.000/GB dan B Rp2.000/GB, sehingga selisihnya terus membesar.` },
{ t: 'Volume', d: 2, w: 'pm2', q: `Waktu yang diperlukan untuk mengisi kolam kosong hingga 80% penuh adalah ...`,
  o: ['1 jam 30 menit', '2 jam', '2 jam 30 menit', '3 jam', '1 jam 20 menit'], a: 1,
  e: `Volume $=10\\times5\\times1{,}5=75$ m³ $=75.000$ L. 80% $=60.000$ L. Waktu $=60.000/500=120$ menit.` },
{ t: 'Luas permukaan', d: 2, w: 'pm2', q: `Dasar dan dinding bagian dalam kolam akan dilapisi keramik. Luas yang dilapisi adalah ... m².`,
  o: ['50', '75', '95', '125', '140'], a: 2,
  e: `Dasar $50$; dinding $2(10\\times1{,}5)+2(5\\times1{,}5)=45$. Total 95 m².` },
{ t: 'Debit', d: 3, k: 'is', w: 'pm2', q: `Jika ditambah satu pompa lagi berdebit 250 liter per menit dan keduanya bekerja bersamaan, waktu untuk mengisi kolam kosong hingga penuh adalah ... menit.`,
  a: 100,
  e: `Debit total 750 L/menit. $75.000/750=100$ menit.` },
{ t: 'Volume', d: 2, w: 'pm2', q: `Air kolam yang penuh dikuras hingga kedalaman air tinggal 1,2 m. Volume air yang dibuang adalah ... liter.`,
  o: ['1.500', '6.000', '15.000', '60.000', '75.000'], a: 2,
  e: `$10\\times5\\times0{,}3=15$ m³ $=15.000$ L.` },
{ t: 'Persentase', d: 1, w: 'pm3', q: `Persentase siswa yang menggunakan sepeda motor adalah ...`,
  o: ['14%', '28%', '30%', '35%', '40%'], a: 3,
  e: `$14/40=35\\%$.` },
{ t: 'Diagram lingkaran', d: 2, w: 'pm3', q: `Jika data disajikan dalam diagram lingkaran, besar sudut juring untuk sepeda adalah ...`,
  o: ['36°', '54°', '72°', '80°', '90°'], a: 2,
  e: `$\\dfrac8{40}\\times360^\\circ=72^\\circ$.` },
{ t: 'Analisis data', d: 3, k: 'bs', w: 'pm3', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Siswa yang menggunakan kendaraan bermotor (sepeda motor, angkot, mobil) lebih dari 60%.', 'Banyak siswa yang berjalan kaki setengah dari banyak pengguna angkot.', 'Modus data adalah sepeda motor.', 'Jika ada 10 siswa baru yang semuanya bersepeda, persentase pengguna sepeda menjadi 36%.'],
  a: [true, false, true, true],
  e: `Bermotor $26/40=65\\%$. Jalan kaki 6, angkot 8 (bukan setengah). Sepeda baru $18/50=36\\%$.` },
{ t: 'Peluang', d: 2, w: 'pm3', q: `Seorang siswa dipilih secara acak. Peluang siswa tersebut TIDAK menggunakan sepeda motor adalah ...`,
  o: ['$\\dfrac7{20}$', '$\\dfrac{13}{20}$', '$\\dfrac12$', '$\\dfrac35$', '$\\dfrac34$'], a: 1,
  e: `$\\dfrac{26}{40}=\\dfrac{13}{20}$.` },
{ t: 'Diskon', d: 2, w: 'pm4', q: `Harga satu baju di Toko X adalah ...`,
  o: ['Rp100.000', 'Rp110.000', 'Rp112.000', 'Rp120.000', 'Rp140.000'], a: 2,
  e: `$200.000\\times0{,}7\\times0{,}8=112.000$.` },
{ t: 'Diskon', d: 3, k: 'is', w: 'pm4', q: `Diskon total di Toko X setara dengan diskon tunggal sebesar ... %.`,
  a: 44,
  e: `$1-0{,}7\\times0{,}8=0{,}44=44\\%$, bukan 50%.` },
{ t: 'Perbandingan harga', d: 3, w: 'pm4', q: `Untuk membeli 3 baju, toko yang memberikan total harga paling murah adalah ...`,
  o: ['Toko X', 'Toko Y', 'Toko Z', 'Toko X dan Y sama', 'Ketiganya sama'], a: 1,
  e: `X: $336.000$. Y: $3\\times110.000=330.000$. Z: $2\\times200.000=400.000$. Paling murah Toko Y.` },
{ t: 'Perbandingan harga', d: 3, w: 'pm4', q: `Toko Z menambah promo diskon 20% dari total belanja. Untuk membeli 3 baju, pernyataan yang tepat adalah ...`,
  o: ['Toko Z kini paling murah dengan total Rp320.000.', 'Toko Y tetap paling murah.', 'Toko X kini paling murah.', 'Toko Z dan Y sama murah.', 'Toko Z tetap paling mahal.'], a: 0,
  e: `Z: $400.000\\times0{,}8=320.000<330.000<336.000$.` },
{ t: 'Bunga majemuk', d: 2, w: 'pm5', q: `Saldo tabungan A pada akhir tahun ke-3 adalah ...`,
  o: ['Rp2.600.000', 'Rp2.620.000', 'Rp2.662.000', 'Rp2.720.000', 'Rp2.800.000'], a: 2,
  e: `$2.000.000\\times1{,}1^3=2.000.000\\times1{,}331=2.662.000$.` },
{ t: 'Bunga tunggal', d: 2, w: 'pm5', q: `Selisih saldo tabungan B dan A pada akhir tahun ke-3 adalah ...`,
  o: ['Rp38.000', 'Rp48.000', 'Rp58.000', 'Rp62.000', 'Rp80.000'], a: 2,
  e: `B: $2.000.000+3\\times240.000=2.720.000$. Selisih $2.720.000-2.662.000=58.000$.` },
{ t: 'Barisan', d: 3, k: 'is', w: 'pm5', q: `Saldo tabungan A pertama kali melebihi saldo tabungan B pada akhir tahun ke- ...`,
  a: 5,
  e: `Tahun 4: A $=2.928.200$, B $=2.960.000$. Tahun 5: A $=3.221.020$, B $=3.200.000$. Jadi tahun ke-5.` },
{ t: 'Analisis', d: 3, k: 'bs', w: 'pm5', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Pada akhir tahun pertama, saldo tabungan B lebih besar daripada A.', 'Bunga tabungan A pada tahun ke-2 adalah Rp220.000.', 'Bunga tabungan B setiap tahun selalu Rp240.000.', 'Saldo tabungan A pada akhir tahun ke-2 adalah Rp2.400.000.'],
  a: [true, true, true, false],
  e: `Tahun 1: A $2.200.000$, B $2.240.000$. Bunga A tahun ke-2 $=10\\%\\times2.200.000=220.000$. Saldo A tahun ke-2 $=2.420.000$.` }
];
