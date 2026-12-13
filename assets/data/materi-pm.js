/* Materi Penalaran Matematika (PM) — kisi-kisi SNBT */
MATERI.PM = {
intro: `<p>Penalaran Matematika menguji kemampuan memakai matematika untuk <b>masalah sehari-hari</b>: belanja, perjalanan, bangunan, data, dan peluang. Ada <b>20 soal dalam 42,5 menit</b>, biasanya berupa stimulus (cerita, tabel, atau gambar) dengan 2–4 soal per stimulus.</p>
<div class="box tip"><b>Kunci sukses PM:</b> terjemahkan cerita menjadi model matematika (variabel dan persamaan) sebelum menghitung. Tulis apa yang diketahui dan ditanya agar tidak terkecoh oleh informasi yang tidak relevan.</div>`,
topik: [

{ id: 'aritsos', judul: 'Aritmetika sosial', ring: 'Untung-rugi, diskon bertingkat, bunga tunggal, pajak, dan perbandingan promo.',
html: `<h3>Rumus inti</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / keterangan</th></tr>
<tr><td><b>Untung</b></td><td>$=$ jual $-$ beli</td></tr>
<tr><td><b>Persentase untung</b></td><td>$\\dfrac{\\text{untung}}{\\text{harga beli}}\\times100\\%$</td></tr>
<tr><td><b>Harga beli dari persentase</b></td><td>jual $=(100\\%+u\\%)\\times$ beli, sehingga beli $=\\dfrac{\\text{jual}}{1+u}$</td></tr>
<tr><td><b>Diskon bertingkat</b></td><td>harga akhir $=(1-a)(1-b)\\times$ harga, <b>tidak sama</b> dengan diskon $(a+b)\\%$</td></tr>
<tr><td><b>Bunga tunggal</b></td><td>$B=M\\times p\\times t$ ($t$ dalam tahun; 8 bulan $=\\frac8{12}$ tahun)</td></tr>
<tr><td><b>Pajak (PPN 11%)</b></td><td>harga bayar $=1{,}11\\times$ harga sebelum pajak</td></tr>
<tr><td><b>Bruto</b></td><td>$=$ neto $+$ tara</td></tr></table></div>
<div class="box tip">Membandingkan promo: hitung <b>harga per unit</b> atau total biaya untuk jumlah barang yang benar-benar dibutuhkan.</div>`,
contoh: [
{ d: 2, q: `Sebuah toko memberi diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Diskon tersebut setara dengan diskon tunggal sebesar ...`,
  o: ['25%', '28%', '30%', '32%', '18%'], a: 1,
  e: `Harga akhir $=0{,}8\\times0{,}9=0{,}72$ dari harga awal, berarti diskon $28\\%$.` },
{ d: 3, q: `Pedagang membeli 50 kg jeruk seharga Rp600.000. Sebanyak 5 kg busuk dan dibuang, sisanya dijual Rp15.000/kg. Persentase keuntungan pedagang adalah ...`,
  o: ['10%', '12,5%', '15%', '20%', '25%'], a: 1,
  e: `Penjualan $45\\times15.000=675.000$. Untung $75.000$. Persentase $\\dfrac{75.000}{600.000}=12{,}5\\%$.` }
],
latihan: [
{ d: 1, q: `Sebuah tas dijual Rp240.000 dengan keuntungan 20%. Harga beli tas tersebut adalah ...`,
  o: ['Rp192.000', 'Rp200.000', 'Rp210.000', 'Rp220.000', 'Rp288.000'], a: 1,
  e: `$\\dfrac{240.000}{1{,}2}=200.000$.` },
{ d: 2, q: `Rina menabung Rp2.000.000 di bank dengan bunga tunggal 6% per tahun. Jumlah tabungannya setelah 8 bulan adalah ...`,
  o: ['Rp2.060.000', 'Rp2.080.000', 'Rp2.096.000', 'Rp2.120.000', 'Rp2.160.000'], a: 1,
  e: `Bunga $=2.000.000\\times0{,}06\\times\\frac8{12}=80.000$. Total $2.080.000$.` },
{ d: 2, q: `Harga sebuah barang setelah ditambah PPN 11% adalah Rp555.000. Harga barang sebelum pajak adalah ...`,
  o: ['Rp493.950', 'Rp500.000', 'Rp505.000', 'Rp510.000', 'Rp544.000'], a: 1,
  e: `$\\dfrac{555.000}{1{,}11}=500.000$. Jangan mengurangi 11% dari 555.000, karena pajak dihitung dari harga sebelum pajak.` },
{ d: 2, k: 'is', q: `Harga sebuah kaos Rp150.000. Toko memberi promo "beli 2, kaos kedua diskon 30%". Total harga 2 kaos adalah ... ribu rupiah.`,
  a: 255,
  e: `$150+0{,}7\\times150=150+105=255$ ribu.` },
{ d: 3, k: 'bs', q: `Toko A memberi diskon 25% untuk setiap barang. Toko B memberi promo "beli 3 gratis 1". Harga normal satu barang di kedua toko Rp100.000. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Untuk mendapatkan 4 barang, biaya di kedua toko sama.', 'Jika hanya butuh 3 barang, belanja di Toko B lebih murah.', 'Untuk mendapatkan 8 barang, biaya di kedua toko sama.', 'Promo Toko B setara diskon 25% hanya bila jumlah barang yang diambil kelipatan 4.'],
  a: [true, false, true, true],
  e: `4 barang: A $=300.000$, B bayar 3 $=300.000$. 3 barang: A $=225.000$, B $=300.000$, jadi A lebih murah. 8 barang: keduanya $600.000$. Pernyataan 4 benar karena gratis hanya penuh pada kelipatan 4.` }
] },

{ id: 'perbandingan', judul: 'Perbandingan, skala, kecepatan, dan debit', ring: 'Perbandingan senilai dan berbalik nilai, skala peta, jarak-waktu-kecepatan, dan pekerjaan bersama.',
html: `<h3>Perbandingan</h3>
<div class="tw"><table class="t kv"><tr><th>Jenis</th><th>Ciri / rumus</th></tr>
<tr><td><b>Senilai</b></td><td>satu naik, yang lain naik (banyak barang dan harga)</td></tr>
<tr><td><b>Berbalik nilai</b></td><td>satu naik, yang lain turun (pekerja dan waktu). Gunakan <b>pekerja × hari</b> sebagai besaran tetap.</td></tr>
<tr><td><b>Skala</b></td><td>$\\dfrac{\\text{jarak peta}}{\\text{jarak sebenarnya}}$ (satuan disamakan; 1 km $=100.000$ cm)</td></tr></table></div>
<h3>Kecepatan</h3>
<div class="tw"><table class="t kv"><tr><th>Situasi</th><th>Rumus</th></tr>
<tr><td><b>Jarak</b></td><td>$s=v\\cdot t$</td></tr>
<tr><td><b>Kecepatan rata-rata</b></td><td>$\\dfrac{\\text{jarak total}}{\\text{waktu total}}$, <b>bukan</b> rata-rata dua kecepatan</td></tr>
<tr><td><b>Pergi–pulang jarak sama</b></td><td>$\\bar v=\\dfrac{2v_1v_2}{v_1+v_2}$</td></tr>
<tr><td><b>Menyusul</b></td><td>waktu $=\\dfrac{\\text{jarak awal}}{v_2-v_1}$</td></tr>
<tr><td><b>Berpapasan</b></td><td>waktu $=\\dfrac{\\text{jarak}}{v_1+v_2}$</td></tr></table></div>
<h3>Pekerjaan bersama / debit</h3>
<p>Jika A selesai dalam $a$ jam dan B dalam $b$ jam, bersama-sama: $\\dfrac1a+\\dfrac1b=\\dfrac1t$.</p>`,
contoh: [
{ d: 2, q: `Jarak dua kota pada peta berskala 1 : 250.000 adalah 6 cm. Sebuah mobil menempuh jarak tersebut dengan kecepatan rata-rata 60 km/jam. Waktu tempuhnya adalah ...`,
  o: ['10 menit', '15 menit', '25 menit', '30 menit', '1 jam'], a: 1,
  e: `Jarak $=6\\times250.000=1.500.000$ cm $=15$ km. Waktu $=\\dfrac{15}{60}$ jam $=15$ menit.` },
{ d: 3, q: `Sebuah proyek direncanakan selesai dalam 20 hari oleh 12 pekerja. Setelah 8 hari bekerja, 4 pekerja berhenti. Proyek tersebut mengalami keterlambatan selama ...`,
  o: ['4 hari', '5 hari', '6 hari', '8 hari', '10 hari'], a: 2,
  e: `Total pekerjaan $=12\\times20=240$ pekerja-hari. Setelah 8 hari tersisa $240-96=144$. Dikerjakan 8 orang: $18$ hari. Total $26$ hari, terlambat $6$ hari.` }
],
latihan: [
{ d: 1, q: `Perbandingan uang Ani dan Budi 3 : 5. Selisih uang mereka Rp40.000. Jumlah uang mereka adalah ...`,
  o: ['Rp80.000', 'Rp120.000', 'Rp160.000', 'Rp200.000', 'Rp240.000'], a: 2,
  e: `Selisih 2 bagian $=40.000$, jadi 1 bagian $=20.000$. Jumlah 8 bagian $=160.000$.` },
{ d: 2, q: `Doni mengendarai motor ke rumah nenek dengan kecepatan 60 km/jam dan pulang melalui jalan yang sama dengan kecepatan 40 km/jam. Kecepatan rata-rata pergi–pulang adalah ...`,
  o: ['45 km/jam', '48 km/jam', '50 km/jam', '52 km/jam', '55 km/jam'], a: 1,
  e: `$\\dfrac{2\\cdot60\\cdot40}{60+40}=48$ km/jam. Bukan 50, karena waktu pulang lebih lama.` },
{ d: 2, q: `Keran A dapat mengisi penuh sebuah kolam dalam 6 jam, sedangkan keran B dalam 3 jam. Jika kedua keran dibuka bersamaan, kolam penuh dalam ...`,
  o: ['1,5 jam', '2 jam', '2,5 jam', '4,5 jam', '9 jam'], a: 1,
  e: `$\\frac16+\\frac13=\\frac12$ kolam per jam, jadi 2 jam.` },
{ d: 3, k: 'is', q: `Mobil A berangkat pukul 07.00 dengan kecepatan 60 km/jam. Mobil B berangkat dari tempat yang sama pukul 08.00 dengan kecepatan 80 km/jam pada arah dan jalan yang sama. Mobil B menyusul A pukul ... (tulis jamnya saja, misal 10)`,
  a: 11,
  e: `Saat B berangkat, A sudah 60 km di depan. Selisih kecepatan 20 km/jam, jadi butuh 3 jam. B menyusul pukul 11.00.` },
{ d: 3, q: `Tersedia 10 liter cat campuran merah dan putih dengan perbandingan 2 : 3. Agar perbandingannya menjadi 1 : 2, cat putih yang harus ditambahkan adalah ...`,
  o: ['1 liter', '2 liter', '3 liter', '4 liter', '5 liter'], a: 1,
  e: `Merah 4 L, putih 6 L. Perbandingan 1 : 2 dengan merah tetap 4 L membutuhkan putih 8 L. Tambahan 2 L.` }
] },

{ id: 'model', judul: 'Pemodelan aljabar', ring: 'Menyusun persamaan dari cerita, sistem persamaan, fungsi linear, dan titik impas.',
html: `<h3>Langkah pemodelan</h3>
<ol><li>Tentukan <b>variabel</b> untuk besaran yang belum diketahui.</li><li>Terjemahkan setiap kalimat menjadi persamaan atau pertidaksamaan.</li><li>Selesaikan, lalu <b>cek</b> apakah jawaban masuk akal (bilangan bulat, positif, dsb.).</li></ol>
<h3>Model yang sering muncul</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Tarif linear</b></td><td>biaya $=$ biaya tetap $+$ tarif $\\times$ jumlah (taksi, listrik, paket data).</td></tr>
<tr><td><b>Titik impas (BEP)</b></td><td>pendapatan $=$ biaya. Dengan biaya tetap $F$, biaya per unit $c$, harga jual $p$: $x_{BEP}=\\dfrac F{p-c}$.</td></tr>
<tr><td><b>Campuran/tiket</b></td><td>dua jenis barang dengan total jumlah dan total harga, yaitu SPLDV.</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Tarif taksi terdiri atas biaya buka pintu Rp7.000 dan Rp4.000 per km. Seorang penumpang membayar Rp55.000. Jarak yang ditempuh adalah ...`,
  o: ['10 km', '11 km', '12 km', '13 km', '14 km'], a: 2,
  e: `$7.000+4.000x=55.000\\Rightarrow x=12$ km.` },
{ d: 3, q: `Tiket pertunjukan dijual Rp50.000 untuk dewasa dan Rp30.000 untuk anak-anak. Terjual 40 tiket dengan pendapatan Rp1.640.000. Banyak tiket anak-anak yang terjual adalah ...`,
  o: ['16', '18', '20', '22', '24'], a: 1,
  e: `$50d+30(40-d)=1.640$ (ribu) $\\Rightarrow20d=440\\Rightarrow d=22$. Anak-anak $40-22=18$.` }
],
latihan: [
{ d: 1, q: `Jumlah usia kakak dan adik 30 tahun, dan selisihnya 6 tahun. Usia kakak adalah ...`,
  o: ['12 tahun', '15 tahun', '16 tahun', '18 tahun', '20 tahun'], a: 3,
  e: `$k+a=30$, $k-a=6$, sehingga $k=18$.` },
{ d: 2, q: `Paket internet A: Rp50.000 untuk 10 GB pertama, ditambah Rp5.000 per GB berikutnya. Paket B: Rp80.000 tanpa batas kuota. Paket A menjadi lebih mahal daripada paket B bila pemakaian lebih dari ...`,
  o: ['14 GB', '15 GB', '16 GB', '18 GB', '20 GB'], a: 2,
  e: `$50.000+5.000(x-10)>80.000\\Rightarrow x-10>6\\Rightarrow x>16$ GB.` },
{ d: 2, q: `Sebuah kebun berbentuk persegi panjang. Panjangnya 5 m lebih dari lebarnya, dan luasnya 84 m². Keliling kebun tersebut adalah ...`,
  o: ['34 m', '36 m', '38 m', '40 m', '42 m'], a: 2,
  e: `$l(l+5)=84\\Rightarrow l^2+5l-84=0\\Rightarrow(l+12)(l-7)=0$, $l=7$, $p=12$. Keliling $2(19)=38$ m.` },
{ d: 2, k: 'is', q: `Kelereng Adi dua kali kelereng Budi. Jika Adi memberikan 10 kelereng kepada Budi, kelereng mereka menjadi sama banyak. Jumlah kelereng mereka adalah ...`,
  a: 60,
  e: `$2b-10=b+10\\Rightarrow b=20$, Adi 40. Jumlah 60.` },
{ d: 3, k: 'bs', q: `Sebuah usaha kue memiliki biaya tetap Rp2.000.000 per bulan dan biaya bahan Rp15.000 per kotak. Setiap kotak dijual Rp25.000. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Titik impas tercapai pada penjualan 200 kotak per bulan.', 'Menjual 150 kotak per bulan membuat usaha rugi.', 'Menjual 300 kotak per bulan menghasilkan untung Rp1.000.000.', 'Jika harga jual dinaikkan menjadi Rp35.000, titik impas menjadi 150 kotak.'],
  a: [true, true, true, false],
  e: `Margin per kotak $10.000$, BEP $=200$. 150 kotak: margin $1.500.000<2.000.000$, rugi. 300 kotak: $3.000.000-2.000.000=1.000.000$. Harga Rp35.000: margin $20.000$, BEP $=100$, bukan 150.` }
] },

{ id: 'geokon', judul: 'Geometri dalam konteks', ring: 'Luas, keliling, volume, kesebangunan, dan pengemasan dalam masalah nyata.',
html: `<h3>Rumus yang paling sering dipakai</h3>
<table class="t"><tr><th>Bangun</th><th>Rumus</th></tr>
<tr><td>Persegi panjang</td><td>$L=p\\ell$, $K=2(p+\\ell)$</td></tr>
<tr><td>Lingkaran</td><td>$L=\\pi r^2$, $K=2\\pi r$</td></tr>
<tr><td>Cincin (jalan di sekeliling taman)</td><td>$L=\\pi(R^2-r^2)$</td></tr>
<tr><td>Balok</td><td>$V=p\\ell t$</td></tr>
<tr><td>Tabung</td><td>$V=\\pi r^2t$</td></tr></table>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / keterangan</th></tr>
<tr><td><b>Konversi volume</b></td><td>1 m³ $=1.000$ liter; 1 dm³ $=1$ liter</td></tr>
<tr><td><b>Kesebangunan (bayangan)</b></td><td>$\\dfrac{t_1}{b_1}=\\dfrac{t_2}{b_2}$ pada waktu yang sama</td></tr>
<tr><td><b>Tiang pagar</b></td><td>keliling tertutup: $\\dfrac{\\text{keliling}}{\\text{jarak}}$; garis lurus terbuka: $+1$</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Kolam renang berbentuk balok berukuran 10 m × 5 m dengan kedalaman 1,5 m. Kolam diisi air hingga 80% dari volumenya. Volume air di kolam adalah ...`,
  o: ['6.000 liter', '60.000 liter', '75.000 liter', '600.000 liter', '750.000 liter'], a: 1,
  e: `$V=75$ m³. $80\\%$ dari $75=60$ m³ $=60.000$ liter.` },
{ d: 3, q: `Taman berbentuk lingkaran berdiameter 14 m dikelilingi jalan setapak selebar 3,5 m. Luas jalan setapak adalah ... ($\\pi=\\frac{22}7$)`,
  o: ['154 m²', '192,5 m²', '231 m²', '346,5 m²', '385 m²'], a: 1,
  e: `$r=7$, $R=10{,}5$. $L=\\frac{22}7(110{,}25-49)=\\frac{22}7\\cdot61{,}25=192{,}5$ m².` }
],
latihan: [
{ d: 2, q: `Lahan berukuran 20 m × 15 m akan dipagari. Tiang dipasang setiap 2,5 m di sepanjang keliling, termasuk di keempat sudut. Banyak tiang yang dibutuhkan adalah ...`,
  o: ['26', '28', '29', '30', '32'], a: 1,
  e: `Keliling $70$ m. Keliling tertutup: $70:2{,}5=28$ tiang.` },
{ d: 1, q: `Lantai berukuran 6 m × 4 m akan dipasang ubin persegi berukuran 40 cm × 40 cm. Banyak ubin yang diperlukan adalah ...`,
  o: ['60', '96', '120', '150', '240'], a: 3,
  e: `$\\dfrac{600\\times400}{40\\times40}=\\dfrac{240.000}{1.600}=150$.` },
{ d: 2, q: `Pada saat yang sama, tiang setinggi 2 m memiliki bayangan 1,5 m dan sebuah pohon memiliki bayangan 6 m. Tinggi pohon adalah ...`,
  o: ['4,5 m', '6 m', '7,5 m', '8 m', '9 m'], a: 3,
  e: `$\\dfrac{2}{1{,}5}=\\dfrac{t}{6}\\Rightarrow t=8$ m.` },
{ d: 2, k: 'is', q: `Sebuah wadah berbentuk tabung berjari-jari 7 cm dan tinggi 20 cm. Volume wadah tersebut adalah ... cm³. ($\\pi=\\frac{22}7$)`,
  a: 3080,
  e: `$\\frac{22}7\\cdot49\\cdot20=3.080$ cm³.` },
{ d: 3, q: `Sebuah kardus berukuran 30 cm × 20 cm × 10 cm akan diisi kotak kecil berbentuk kubus dengan rusuk 5 cm. Banyak kubus maksimal yang dapat dimasukkan adalah ...`,
  o: ['24', '36', '48', '60', '120'], a: 2,
  e: `$\\frac{30}5\\cdot\\frac{20}5\\cdot\\frac{10}5=6\\cdot4\\cdot2=48$.` }
] },

{ id: 'datapeluang', judul: 'Data, statistika, dan peluang dalam konteks', ring: 'Membaca tabel frekuensi, rata-rata target, diagram, diagram Venn, dan peluang kejadian.',
html: `<h3>Statistika terapan</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / cara</th></tr>
<tr><td><b>Rata-rata tabel frekuensi</b></td><td>$\\bar x=\\dfrac{\\sum f_ix_i}{\\sum f_i}$</td></tr>
<tr><td><b>Nilai untuk target rata-rata</b></td><td>(target $\\times$ jumlah data baru) $-$ jumlah lama</td></tr>
<tr><td><b>Diagram lingkaran</b></td><td>bagian $=\\dfrac{\\text{sudut}}{360^\\circ}$ atau persentase $\\times$ total</td></tr></table></div>
<h3>Diagram Venn</h3>
<p>$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$. "Hanya A" $=n(A)-n(A\\cap B)$.</p>
<h3>Peluang</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / cara</th></tr>
<tr><td><b>Saling bebas</b></td><td>$P(A\\cap B)=P(A)P(B)$</td></tr>
<tr><td><b>Paling sedikit satu</b></td><td>$1-P(\\text{tidak ada yang terjadi})$</td></tr>
<tr><td><b>Dengan pengembalian</b></td><td>peluang tiap pengambilan tetap</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Nilai ulangan 20 siswa:
| Nilai | 60 | 70 | 80 | 90 |
|---|---|---|---|---|
| Frekuensi | 3 | 5 | 8 | 4 |
Siswa dinyatakan tuntas jika nilainya minimal 75. Rata-rata nilai dan persentase siswa tuntas berturut-turut adalah ...`,
  o: ['75 dan 60%', '76,5 dan 60%', '76,5 dan 40%', '77 dan 60%', '76,5 dan 75%'], a: 1,
  e: `Jumlah $=180+350+640+360=1.530$, rata-rata $76{,}5$. Tuntas $8+4=12$ siswa $=60\\%$.` },
{ d: 3, q: `Sebuah kantong berisi 4 kelereng merah dan 6 kelereng hijau. Diambil satu kelereng, dicatat warnanya, dikembalikan, lalu diambil lagi. Peluang kedua kelereng berbeda warna adalah ...`,
  o: ['0,24', '0,40', '0,48', '0,52', '0,60'], a: 2,
  e: `$P(MH)+P(HM)=0{,}4\\cdot0{,}6+0{,}6\\cdot0{,}4=0{,}48$.` }
],
latihan: [
{ d: 1, q: `Diagram lingkaran menunjukkan 40% dari 250 siswa memilih ekstrakurikuler basket. Banyak siswa yang memilih basket adalah ...`,
  o: ['40', '80', '100', '120', '150'], a: 2,
  e: `$0{,}4\\times250=100$.` },
{ d: 2, q: `Rata-rata lima ulangan Sinta adalah 78. Agar rata-rata enam ulangannya menjadi 80, nilai ulangan keenam harus ...`,
  o: ['80', '82', '85', '88', '90'], a: 4,
  e: `$6\\times80-5\\times78=480-390=90$.` },
{ d: 2, q: `Peluang Andi lolos seleksi kampus A adalah 0,6 dan peluang lolos kampus B adalah 0,5. Kedua seleksi saling bebas. Peluang Andi lolos paling sedikit di satu kampus adalah ...`,
  o: ['0,30', '0,50', '0,70', '0,80', '1,10'], a: 3,
  e: `$1-(0{,}4)(0{,}5)=1-0{,}2=0{,}8$.` },
{ d: 2, k: 'is', q: `Kantin menyediakan 5 jenis makanan dan 4 jenis minuman. Seorang siswa memilih 2 jenis makanan berbeda dan 1 jenis minuman. Banyak pilihan paket yang mungkin adalah ...`,
  a: 40,
  e: `$C(5,2)\\times4=10\\times4=40$.` },
{ d: 3, k: 'bs', q: `Survei terhadap 200 siswa: 120 siswa menyukai matematika, 90 siswa menyukai fisika, dan 50 siswa menyukai keduanya. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Siswa yang menyukai paling sedikit satu mata pelajaran ada 160 orang.', 'Siswa yang tidak menyukai keduanya ada 40 orang.', 'Siswa yang hanya menyukai matematika ada 80 orang.', 'Jika satu siswa dipilih acak, peluang ia menyukai keduanya adalah $\\frac14$.'],
  a: [true, true, false, true],
  e: `$n(M\\cup F)=120+90-50=160$; tidak keduanya $40$; hanya matematika $120-50=70$; peluang $\\frac{50}{200}=\\frac14$.` }
] },

{ id: 'pola', judul: 'Pola, KPK, dan FPB dalam konteks', ring: 'Pola gambar/bilangan, jadwal berulang, pembagian merata, dan siklus angka satuan.',
html: `<h3>KPK dan FPB</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>KPK</b></td><td>kejadian berulang yang bertemu lagi (lampu berkedip, jadwal bus, ronda).</td></tr>
<tr><td><b>FPB</b></td><td>membagi beberapa jenis barang <b>sama rata</b> ke sebanyak mungkin kelompok.</td></tr></table></div>
<h3>Pola</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Pola gambar</b></td><td>hitung tiga suku pertama, cari selisihnya. Selisih tetap berarti $U_n=an+b$.</td></tr>
<tr><td><b>Hari dan jam</b></td><td>gunakan sisa pembagian (100 hari lagi $\\to100:7$ sisa 2).</td></tr>
<tr><td><b>Angka satuan pangkat</b></td><td>berulang dengan siklus (7: 7, 9, 3, 1; panjang siklus 4).</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Lampu A berkedip setiap 6 detik, lampu B setiap 8 detik, dan lampu C setiap 10 detik. Ketiganya berkedip bersamaan pukul 08.00.00. Mereka akan berkedip bersamaan lagi pukul ...`,
  o: ['08.00.48', '08.01.00', '08.01.20', '08.02.00', '08.04.00'], a: 3,
  e: `KPK(6, 8, 10) $=120$ detik $=2$ menit. Jadi pukul 08.02.00.` },
{ d: 3, q: `Tersedia 48 apel, 36 jeruk, dan 60 salak yang akan dibagikan ke dalam parsel. Setiap parsel berisi jenis dan jumlah buah yang sama, dan semua buah habis. Jika jumlah parsel dibuat sebanyak mungkin, setiap parsel berisi ...`,
  o: ['4 apel, 3 jeruk, 5 salak', '2 apel, 3 jeruk, 5 salak', '8 apel, 6 jeruk, 10 salak', '6 apel, 4 jeruk, 5 salak', '12 apel, 9 jeruk, 15 salak'], a: 0,
  e: `FPB(48, 36, 60) $=12$ parsel. Isi tiap parsel: $48:12=4$, $36:12=3$, $60:12=5$.` }
],
latihan: [
{ d: 2, q: `Batang korek api disusun membentuk segitiga berderet: 1 segitiga butuh 3 batang, 2 segitiga butuh 5 batang, 3 segitiga butuh 7 batang. Banyak batang untuk 20 segitiga adalah ...`,
  o: ['39', '40', '41', '43', '60'], a: 2,
  e: `$U_n=2n+1$. $U_{20}=41$.` },
{ d: 1, q: `Hari ini hari Senin. Seratus hari lagi adalah hari ...`,
  o: ['Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], a: 1,
  e: `$100=14\\times7+2$. Senin $+2$ hari $=$ Rabu.` },
{ d: 2, q: `Sebuah gedung pertunjukan memiliki 20 kursi pada baris pertama, dan setiap baris berikutnya bertambah 2 kursi. Jika terdapat 15 baris, jumlah seluruh kursi adalah ...`,
  o: ['480', '500', '510', '520', '540'], a: 2,
  e: `$U_{15}=20+28=48$. $S_{15}=\\frac{15}2(20+48)=510$.` },
{ d: 3, k: 'is', q: `Angka satuan dari $7^{2026}$ adalah ...`,
  a: 9,
  e: `Siklus angka satuan 7: 7, 9, 3, 1 (panjang 4). $2026=4\\times506+2$, jadi sama dengan suku ke-2 siklus: 9.` },
{ d: 3, q: `Bus jurusan A berangkat dari terminal setiap 15 menit dan bus jurusan B setiap 20 menit. Keduanya berangkat bersamaan pukul 06.00. Banyak kali kedua bus berangkat bersamaan dari pukul 06.00 sampai pukul 12.00 (termasuk kedua waktu itu) adalah ...`,
  o: ['5', '6', '7', '8', '12'], a: 2,
  e: `KPK(15, 20) $=60$ menit. Berangkat bersama pukul 06.00, 07.00, ..., 12.00: 7 kali.` }
] }
]
};
