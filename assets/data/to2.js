/* Try Out 2 — Learning Camp Salman. JANGAN diedit langsung: ubah src/to2/*.js lalu jalankan tools/build-to.sh */
(function () { const T = window.TO_DATA[2] = { W: {}, Q: {} };
{
T.Q.PU = [
{ t: 'Induktif', d: 2, q: `Dinas kesehatan menyatakan bahwa turunnya kasus demam berdarah di Kecamatan A selama setahun terakhir disebabkan oleh program pengasapan (fogging) rutin setiap bulan.
Pernyataan yang paling MEMPERKUAT pendapat dinas kesehatan adalah ...`,
  o: ['Kecamatan A memiliki puskesmas yang baru direnovasi.', 'Kecamatan B yang bertetangga, dengan curah hujan serupa tetapi tanpa fogging rutin, tidak mengalami penurunan kasus.', 'Warga Kecamatan A banyak yang mengeluhkan bau asap fogging.', 'Biaya fogging setiap bulan cukup besar.', 'Kasus demam berdarah di tingkat nasional juga turun tahun ini.'], a: 1,
  e: `Pembanding yang mirip (curah hujan sama) tetapi tanpa fogging dan tidak membaik membuat fogging lebih mungkin menjadi penyebab. Pilihan E justru melemahkan karena penurunan bisa terjadi karena faktor nasional.` },
{ t: 'Induktif', d: 2, q: `Sebuah restoran mulai memutar musik klasik pada Januari. Pada bulan yang sama, penjualan menu premium naik 35%. Manajer menyimpulkan bahwa musik klasik mendorong pelanggan memesan menu premium.
Pernyataan yang paling MELEMAHKAN simpulan manajer adalah ...`,
  o: ['Pelanggan menyukai suasana restoran yang tenang.', 'Musik klasik juga diputar di restoran lain.', 'Pada Januari restoran memberi potongan harga 30% untuk semua menu premium.', 'Menu premium dimasak oleh koki berpengalaman.', 'Sebagian pelanggan tidak menyadari musik yang diputar.'], a: 2,
  e: `Diskon 30% pada menu premium adalah penjelasan lain yang kuat untuk kenaikan penjualan, sehingga peran musik diragukan.` },
{ t: 'Induktif', d: 2, q: `Lima kota pesisir yang membangun tanggul laut pada 2019 mencatat penurunan frekuensi banjir rob 40–60% dalam tiga tahun berikutnya, sedangkan kota pesisir lain di provinsi yang sama tidak mengalami penurunan berarti.
Simpulan yang paling tepat adalah ...`,
  o: ['Tanggul laut pasti menghentikan banjir rob di semua kota.', 'Tanggul laut kemungkinan berkontribusi menurunkan frekuensi banjir rob.', 'Banjir rob tidak dipengaruhi pembangunan apa pun.', 'Kota tanpa tanggul akan tenggelam.', 'Penurunan muka tanah sudah berhenti di lima kota itu.'], a: 1,
  e: `Data dengan pembanding mendukung simpulan probabilistik. Pilihan A dan D berlebihan, C bertentangan, E tidak dibahas.` },
{ t: 'Induktif', d: 2, q: `DOKTER : DIAGNOSIS = HAKIM : ...`,
  o: ['pengadilan', 'terdakwa', 'vonis', 'jaksa', 'undang-undang'], a: 2,
  e: `Dokter menetapkan diagnosis berdasarkan pemeriksaan. Hakim menetapkan vonis berdasarkan persidangan. Pengadilan adalah tempat, terdakwa adalah pihak yang diadili.` },
{ t: 'Induktif', d: 3, q: `Setelah tarif parkir di pusat kota dinaikkan dua kali lipat, jumlah penumpang kereta komuter naik 15% dan omzet pedagang di sekitar stasiun naik 20%.
Urutan sebab-akibat yang paling masuk akal adalah ...`,
  o: ['Omzet pedagang naik → tarif parkir naik → penumpang kereta naik', 'Tarif parkir naik → sebagian pengendara beralih ke kereta → keramaian stasiun menaikkan omzet pedagang', 'Penumpang kereta naik → tarif parkir naik → omzet pedagang naik', 'Omzet pedagang naik → penumpang kereta naik → tarif parkir naik', 'Ketiga peristiwa tidak saling berhubungan'], a: 1,
  e: `Kebijakan tarif terjadi lebih dulu dan menjadi pemicu. Peralihan ke kereta menambah keramaian stasiun, yang menjelaskan kenaikan omzet pedagang.` },
{ t: 'Induktif', d: 2, q: `A, C, F, J, O, ...
Huruf berikutnya adalah ...`,
  o: ['S', 'T', 'U', 'V', 'W'], a: 2,
  e: `Lompatan huruf: +2, +3, +4, +5, sehingga berikutnya +6. O (15) + 6 = 21 = U.` },
{ t: 'Induktif', d: 2, q: `3, 5, 9, 17, 33, ...
Bilangan berikutnya adalah ...`,
  o: ['49', '57', '63', '65', '66'], a: 3,
  e: `Pola: dikali 2 lalu dikurangi 1 (3→5→9→17→33). 33 × 2 − 1 = 65. Selisihnya juga 2, 4, 8, 16, lalu 32.` },
{ t: 'Induktif', d: 3, q: `Sebuah penelitian menemukan bahwa siswa yang mengikuti ekstrakurikuler robotik rata-rata memiliki nilai matematika lebih tinggi dibanding siswa lain. Kepala sekolah menyimpulkan bahwa robotik meningkatkan kemampuan matematika.
Pernyataan yang merupakan PENJELASAN ALTERNATIF atas temuan tersebut adalah ...`,
  o: ['Robotik melibatkan pemrograman dan perhitungan.', 'Siswa yang sejak awal kuat di matematika cenderung memilih ekstrakurikuler robotik.', 'Ekstrakurikuler robotik diadakan dua kali seminggu.', 'Pembina robotik adalah guru fisika.', 'Robotik populer di kalangan siswa.'], a: 1,
  e: `Hubungan bisa terbalik: kemampuan matematika yang tinggi membuat siswa memilih robotik, bukan robotik yang menaikkan nilai.` },
{ t: 'Induktif', d: 2, q: `Data sepuluh tahun terakhir menunjukkan 80% lulusan SMA Harapan diterima di perguruan tinggi negeri. Rina adalah lulusan SMA Harapan tahun ini.
Simpulan: Rina diterima di perguruan tinggi negeri.
Kualitas simpulan tersebut adalah ...`,
  o: ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi', 'Simpulan tidak dapat dinilai karena tidak ada informasi tentang Rina'], a: 1,
  e: `Data statistik 80% hanya memberi peluang besar, bukan kepastian. Simpulan mungkin benar.` },
{ t: 'Induktif', d: 3, k: 'bs', q: `| Sekolah | Jam perpustakaan per minggu | Rata-rata nilai literasi |
|---|---|---|
| P | 2 | 65 |
| Q | 4 | 70 |
| R | 6 | 78 |
| S | 8 | 76 |
Tentukan apakah setiap pernyataan berikut DAPAT disimpulkan dari data (Benar) atau TIDAK (Salah).`,
  st: ['Secara umum, sekolah dengan jam perpustakaan lebih banyak cenderung memiliki nilai literasi lebih tinggi.', 'Menambah jam perpustakaan pasti menaikkan nilai literasi.', 'Sekolah S memiliki rata-rata nilai literasi tertinggi.', 'Kenaikan jam perpustakaan tidak selalu diikuti kenaikan nilai literasi.'],
  a: [true, false, false, true],
  e: `(1) Kecenderungan naik dari P ke R. (2) Data korelasi tidak membuktikan sebab-akibat, dan S lebih rendah dari R. (3) Tertinggi adalah R (78). (4) Dari R ke S jam naik, nilai turun.` },

{ t: 'Deduktif', d: 1, q: `Semua peserta yang lolos babak final mendapat sertifikat nasional.
Sebagian peserta dari SMA Nusantara lolos babak final.
Simpulan yang tepat adalah ...`,
  o: ['Semua peserta SMA Nusantara mendapat sertifikat nasional.', 'Sebagian peserta SMA Nusantara mendapat sertifikat nasional.', 'Tidak ada peserta SMA Nusantara yang mendapat sertifikat nasional.', 'Semua yang mendapat sertifikat nasional berasal dari SMA Nusantara.', 'Sebagian peserta SMA Nusantara tidak lolos babak final.'], a: 1,
  e: `Peserta SMA Nusantara yang lolos final pasti mendapat sertifikat, jadi sebagian peserta SMA Nusantara mendapat sertifikat. Pilihan E tidak pasti karena "sebagian" bisa juga berarti semua.` },
{ t: 'Deduktif', d: 2, q: `Jika hujan turun, jalan menjadi licin.
Jika jalan licin, angka kecelakaan meningkat.
Hari ini angka kecelakaan tidak meningkat.
Simpulan yang sah adalah ...`,
  o: ['Hari ini hujan turun.', 'Hari ini jalan licin.', 'Hari ini hujan tidak turun.', 'Hari ini jalan licin, tetapi tidak hujan.', 'Tidak dapat disimpulkan apa pun.'], a: 2,
  e: `Silogisme: hujan ⇒ kecelakaan meningkat. Modus tollens: kecelakaan tidak meningkat, maka hujan tidak turun.` },
{ t: 'Deduktif', d: 2, q: `Ingkaran dari pernyataan "Semua siswa kelas XII membawa laptop dan mengikuti ujian daring" adalah ...`,
  o: ['Semua siswa kelas XII tidak membawa laptop dan tidak mengikuti ujian daring.', 'Ada siswa kelas XII yang tidak membawa laptop atau tidak mengikuti ujian daring.', 'Ada siswa kelas XII yang tidak membawa laptop dan tidak mengikuti ujian daring.', 'Tidak ada siswa kelas XII yang membawa laptop.', 'Semua siswa kelas XII tidak membawa laptop atau tidak mengikuti ujian daring.'], a: 1,
  e: `¬(∀x: p ∧ q) ≡ ∃x: ¬p ∨ ¬q. "Ada ... yang tidak membawa laptop atau tidak mengikuti ujian daring."` },
{ t: 'Deduktif', d: 2, q: `Pernyataan yang setara dengan "Jika Dina rajin berlatih, maka ia lolos seleksi" adalah ...`,
  o: ['Jika Dina lolos seleksi, maka ia rajin berlatih.', 'Jika Dina tidak rajin berlatih, maka ia tidak lolos seleksi.', 'Dina tidak rajin berlatih atau ia lolos seleksi.', 'Dina rajin berlatih dan ia tidak lolos seleksi.', 'Dina rajin berlatih atau ia lolos seleksi.'], a: 2,
  e: `p ⇒ q ≡ ¬p ∨ q ≡ ¬q ⇒ ¬p. Pilihan A konvers dan B invers, keduanya tidak setara. D adalah ingkaran.` },
{ t: 'Deduktif', d: 2, q: `Tidak ada atlet nasional yang merokok.
Sebagian pelajar di kota itu adalah atlet nasional.
Simpulan: Sebagian pelajar di kota itu tidak merokok.
Kualitas simpulan tersebut adalah ...`,
  o: ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'], a: 0,
  e: `Pelajar yang menjadi atlet nasional pasti tidak merokok. Karena ada pelajar yang atlet nasional, pasti ada pelajar yang tidak merokok.` },
{ t: 'Deduktif', d: 3, q: `Lima siswa, yaitu Fajar, Gita, Hana, Indra, dan Joko, mengantre dari urutan ke-1 (paling depan) sampai ke-5.
• Hana berada di urutan ke-3.
• Fajar tepat di depan Joko.
• Gita tidak berada di urutan pertama maupun terakhir.
• Indra berada di belakang Hana.
Siswa yang berada di urutan ke-2 adalah ...`,
  o: ['Fajar', 'Gita', 'Hana', 'Indra', 'Joko'], a: 4,
  e: `Hana di 3. Gita di 2 atau 4. Indra di 4 atau 5.
Jika Gita di 2: sisa posisi 1, 4, 5. Pasangan Fajar–Joko harus berurutan, hanya (4,5), sehingga Indra di 1, padahal Indra harus di belakang Hana ✗.
Jadi Gita di 4. Sisa 1, 2, 5: Fajar–Joko = (1,2), Indra di 5 ✓.
Susunan: Fajar, Joko, Hana, Gita, Indra. Urutan ke-2 adalah Joko.` },
{ t: 'Deduktif', d: 2, q: `Tidak ada ikan yang bernapas dengan paru-paru.
Lumba-lumba bernapas dengan paru-paru.
Simpulan yang tepat adalah ...`,
  o: ['Lumba-lumba adalah ikan.', 'Sebagian ikan adalah lumba-lumba.', 'Lumba-lumba bukan ikan.', 'Semua yang bernapas dengan paru-paru adalah lumba-lumba.', 'Tidak dapat ditarik simpulan.'], a: 2,
  e: `Premis 1 setara "jika bernapas dengan paru-paru, maka bukan ikan". Lumba-lumba bernapas dengan paru-paru, maka lumba-lumba bukan ikan.` },
{ t: 'Deduktif', d: 2, q: `Sore ini Andi pergi ke perpustakaan atau ke kantin.
Jika Andi pergi ke kantin, ia pasti bertemu Budi.
Sore ini Andi tidak bertemu Budi.
Simpulan yang sah adalah ...`,
  o: ['Andi pergi ke kantin.', 'Andi pergi ke perpustakaan.', 'Andi tidak pergi ke perpustakaan.', 'Budi pergi ke perpustakaan.', 'Andi pergi ke kantin dan perpustakaan.'], a: 1,
  e: `Modus tollens: tidak bertemu Budi ⇒ tidak ke kantin. Silogisme disjungtif: perpustakaan atau kantin, bukan kantin, maka perpustakaan.` },
{ t: 'Deduktif', d: 2, q: `Setiap peserta yang memperoleh skor di atas 700 diundang mengikuti wawancara.
Sinta tidak diundang mengikuti wawancara.
Simpulan: Skor Sinta tidak di atas 700.
Kualitas simpulan tersebut adalah ...`,
  o: ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'], a: 0,
  e: `skor > 700 ⇒ diundang. Sinta tidak diundang, maka dengan modus tollens skornya tidak di atas 700.` },
{ t: 'Deduktif', d: 3, k: 'bs', q: `Semua anggota tim inti rutin berlatih pagi.
Sebagian orang yang rutin berlatih pagi adalah pelajar.
Dodi adalah anggota tim inti.
Tentukan apakah setiap pernyataan berikut PASTI BENAR (Benar) atau TIDAK PASTI BENAR (Salah).`,
  st: ['Dodi rutin berlatih pagi.', 'Dodi adalah pelajar.', 'Ada anggota tim inti yang tidak rutin berlatih pagi.', 'Jika seseorang tidak rutin berlatih pagi, ia bukan anggota tim inti.'],
  a: [true, false, false, true],
  e: `(1) Dari premis 1 dan 3, pasti. (2) Hanya sebagian yang berlatih pagi adalah pelajar, jadi tidak pasti. (3) Bertentangan dengan premis 1. (4) Kontraposisi premis 1, pasti benar.` },

{ t: 'Kuantitatif', d: 1, q: `Jika $3p-2=13$ dan $q=2p+1$, maka nilai $p+q$ adalah ...`,
  o: ['11', '14', '16', '18', '21'], a: 2,
  e: `$p=5$, $q=11$, sehingga $p+q=16$.` },
{ t: 'Kuantitatif', d: 2, q: `2, 6, 12, 20, 30, ...
Bilangan berikutnya adalah ...`,
  o: ['36', '40', '42', '44', '48'], a: 2,
  e: `Selisih 4, 6, 8, 10, lalu 12. Atau $n(n+1)$: $6\\times7=42$.` },
{ t: 'Kuantitatif', d: 2, q: `Harga sebuah barang dinaikkan 25%, kemudian harga barunya diturunkan 20%. Dibandingkan harga awal, harga akhir barang tersebut ...`,
  o: ['naik 5%', 'turun 5%', 'sama', 'naik 1%', 'turun 1%'], a: 2,
  e: `$1{,}25\\times0{,}8=1$. Harga akhir sama dengan harga awal.` },
{ t: 'Kuantitatif', d: 2, q: `Rata-rata empat bilangan adalah 15. Setelah ditambah satu bilangan lagi, rata-ratanya menjadi 16. Bilangan yang ditambahkan adalah ...`,
  o: ['16', '17', '18', '19', '20'], a: 4,
  e: `$5\\times16-4\\times15=80-60=20$.` },
{ t: 'Kuantitatif', d: 2, q: `Diketahui $x:y=2:3$ dan $y:z=4:5$. Perbandingan $x:z$ adalah ...`,
  o: ['2 : 5', '8 : 15', '4 : 5', '6 : 5', '3 : 5'], a: 1,
  e: `Samakan $y$: $x:y=8:12$ dan $y:z=12:15$. Jadi $x:z=8:15$.` },
{ t: 'Kuantitatif', d: 3, q: `Jika $a>b>0$, pernyataan yang PASTI benar adalah ...`,
  o: ['$\\dfrac1a>\\dfrac1b$', '$a^2>b^2$', '$a-b<0$', '$\\dfrac ab<1$', '$-a>-b$'], a: 1,
  e: `Kedua bilangan positif dan $a>b$, maka $a^2>b^2$. Pilihan lain kebalikan dari yang benar.` },
{ t: 'Kuantitatif', d: 2, q: `P = 25% dari 48
Q = $\\frac13$ dari 36
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 2,
  e: `P = 12, Q = 12. Jadi P = Q.` },
{ t: 'Kuantitatif', d: 3, q: `| Bulan | Penjualan toko A | Penjualan toko B |
|---|---|---|
| Januari | 120 | 200 |
| Februari | 150 | 180 |
| Maret | 180 | 160 |
Jika pola perubahan setiap toko berlanjut, selisih penjualan kedua toko pada bulan April adalah ...`,
  o: ['40', '50', '60', '70', '80'], a: 3,
  e: `Toko A naik 30 per bulan: April 210. Toko B turun 20 per bulan: April 140. Selisih 70.` },
{ t: 'Kuantitatif', d: 2, q: `Rina berjalan kaki ke sekolah sejauh 3 km dengan kecepatan tetap 4 km/jam. Jika ia berangkat pukul 06.30, ia tiba di sekolah pukul ...`,
  o: ['07.00', '07.10', '07.15', '07.20', '07.45'], a: 2,
  e: `Waktu $=\\frac34$ jam $=45$ menit. 06.30 + 45 menit = 07.15.` },
{ t: 'Kuantitatif', d: 3, k: 'is', q: `Lima mesin yang sama dapat membuat 5 barang dalam 5 menit. Seratus mesin yang sama dapat membuat 100 barang dalam ... menit.`,
  a: 5,
  e: `Satu mesin membuat 1 barang dalam 5 menit. Seratus mesin bekerja bersamaan membuat 100 barang juga dalam 5 menit.` }
];
}
{
T.W.ppu1 = { judul: 'Pangan Lokal', teks: `(1) Ketergantungan pada beras sebagai makanan pokok membuat ketahanan pangan Indonesia rentan terhadap gagal panen. (2) Padahal, Nusantara memiliki beragam sumber karbohidrat lokal seperti sagu, jagung, sorgum, dan umbi-umbian. (3) Sagu, misalnya, dapat tumbuh di lahan rawa yang tidak cocok untuk padi dan hampir tidak memerlukan pupuk. (4) Sayangnya, pangan lokal **kerap** dianggap sebagai makanan kelas dua. (5) Stigma ini membuat permintaan pangan lokal rendah sehingga petani enggan membudidayakannya. (6) Beberapa daerah mulai mengolah sagu dan sorgum menjadi mi, roti, dan kue kering agar lebih diminati generasi muda. (7) Harga gandum dunia pun berfluktuasi mengikuti situasi geopolitik di negara-negara produsen. (8) Diversifikasi pangan, dengan demikian, bukan sekadar soal selera, melainkan strategi menjaga ketahanan pangan nasional.` };
T.W.ppu2 = { judul: 'Polusi Cahaya', teks: `(1) Langit malam di kota-kota besar kini nyaris tanpa bintang. (2) Penyebabnya adalah polusi cahaya, yaitu cahaya buatan berlebihan yang terpancar ke arah langit. (3) Selain mengganggu pengamatan astronomi, polusi cahaya mengacaukan jam biologis makhluk hidup. (4) Tukik yang baru menetas, misalnya, bergerak menuju lampu-lampu di tepi pantai **alih-alih** ke laut. (5) Pada manusia, paparan cahaya terang pada malam hari **menekan** produksi melatonin, hormon yang mengatur siklus tidur. (6) .... (7) Lampu jalan yang diberi tudung agar cahayanya mengarah ke bawah, misalnya, dapat mengurangi pendaran ke langit tanpa mengurangi terangnya jalan.` };
T.W.ppu4 = { judul: 'Mahasiswa Bekerja Paruh Waktu', teks: `Semakin banyak mahasiswa yang bekerja paruh waktu. Survei terhadap 3.000 mahasiswa di lima kota menunjukkan 45% responden bekerja sambil kuliah, naik dari 30% lima tahun lalu. Alasan utama mereka adalah membantu biaya hidup yang terus meningkat.
Bekerja paruh waktu memberi pengalaman yang tidak diperoleh di ruang kuliah. Mahasiswa belajar mengatur waktu, berkomunikasi dengan pelanggan, dan bertanggung jawab atas tugas nyata. Keterampilan ini kerap menjadi nilai tambah saat melamar pekerjaan setelah lulus.
Namun, jam kerja yang panjang membawa risiko. Survei yang sama menemukan bahwa mahasiswa yang bekerja lebih dari 20 jam per minggu **dikaitkan** dengan IPK yang lebih rendah dan masa studi yang lebih lama dibanding mahasiswa yang bekerja kurang dari 10 jam per minggu.
Kampus dapat berperan dengan memperluas program kerja di lingkungan kampus, seperti asisten laboratorium atau petugas perpustakaan, dengan jam kerja yang menyesuaikan jadwal kuliah. Dengan cara itu, mahasiswa memperoleh penghasilan tanpa mengorbankan studinya.` };
T.Q.PPU = [
{ t: 'Makna kata', d: 1, w: 'ppu1', q: `Kata **kerap** pada kalimat (4) bermakna ...`,
  o: ['jarang', 'sering', 'selalu', 'terpaksa', 'sengaja'], a: 1,
  e: `<i>Kerap</i> berarti sering. Kata <i>selalu</i> terlalu mutlak dan maknanya berbeda.` },
{ t: 'Kepaduan paragraf', d: 2, w: 'ppu1', q: `Kalimat yang paling tidak mendukung kepaduan teks tersebut adalah ...`,
  o: ['kalimat (2)', 'kalimat (3)', 'kalimat (5)', 'kalimat (6)', 'kalimat (7)'], a: 4,
  e: `Teks membahas pangan lokal sebagai alternatif beras. Kalimat (7) tentang fluktuasi harga gandum dunia tidak terhubung dengan kalimat sebelum dan sesudahnya, sehingga merusak kepaduan.` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu1', q: `Hubungan isi kalimat (5) terhadap kalimat (4) adalah ...`,
  o: ['kalimat (5) menyatakan sebab dari kalimat (4)', 'kalimat (5) menyatakan akibat dari kalimat (4)', 'kalimat (5) memberi contoh kalimat (4)', 'kalimat (5) membantah kalimat (4)', 'kalimat (5) menyimpulkan kalimat (4)'], a: 1,
  e: `Kalimat (4) menyebut anggapan makanan kelas dua; kalimat (5) menjelaskan dampaknya: permintaan rendah dan petani enggan menanam. Jadi (5) akibat dari (4).` },
{ t: 'Gagasan utama', d: 3, w: 'ppu1', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Sagu dapat tumbuh di lahan rawa tanpa pupuk.', 'Generasi muda lebih menyukai mi dan roti.', 'Diversifikasi pangan lokal penting bagi ketahanan pangan, tetapi terhambat anggapan negatif masyarakat.', 'Harga beras lebih mahal daripada harga sagu.', 'Petani tidak mau menanam padi.'], a: 2,
  e: `Teks dibuka dengan masalah ketergantungan beras, menawarkan pangan lokal, menyebut hambatan stigma, dan menyimpulkan pentingnya diversifikasi. Pilihan A dan B hanya rincian; D dan E tidak disebut.` },
{ t: 'Rujukan', d: 2, w: 'ppu1', q: `Frasa <i>stigma ini</i> pada kalimat (5) merujuk pada ...`,
  o: ['ketergantungan pada beras', 'gagal panen', 'anggapan bahwa pangan lokal adalah makanan kelas dua', 'harga pangan lokal yang mahal', 'keengganan petani menanam sagu'], a: 2,
  e: `<i>Stigma ini</i> merujuk ke isi kalimat sebelumnya: pangan lokal dianggap makanan kelas dua.` },

{ t: 'Kepaduan paragraf', d: 3, w: 'ppu2', q: `Kalimat yang paling tepat untuk mengisi bagian (6) adalah ...`,
  o: ['Melatonin juga dapat diperoleh dari suplemen.', 'Untungnya, polusi cahaya termasuk masalah lingkungan yang relatif mudah diatasi.', 'Penyu termasuk hewan yang dilindungi undang-undang.', 'Bintang paling terang di langit malam adalah Sirius.', 'Oleh karena itu, manusia harus tidur lebih awal.'], a: 1,
  e: `Kalimat (7) memberi contoh solusi ("misalnya, lampu bertudung"). Kalimat (6) harus memperkenalkan bahwa masalah itu dapat diatasi. Pilihan B menjembatani uraian dampak (3–5) dengan solusi (7).` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu2', q: `Hubungan kalimat (4) dengan kalimat (3) adalah ...`,
  o: ['sebab-akibat', 'pertentangan', 'contoh dari pernyataan umum', 'perbandingan', 'simpulan'], a: 2,
  e: `Kalimat (3) menyatakan polusi cahaya mengacaukan jam biologis makhluk hidup. Kalimat (4) memberi contoh (tukik), ditandai kata <i>misalnya</i>.` },
{ t: 'Makna kata', d: 2, w: 'ppu2', q: `Kata **menekan** pada kalimat (5) paling tepat digantikan oleh ...`,
  o: ['mendorong', 'menghambat', 'meratakan', 'memaksa', 'menyentuh'], a: 1,
  e: `Paparan cahaya membuat produksi melatonin berkurang. Dalam konteks ini <i>menekan</i> berarti menghambat atau mengurangi.` },
{ t: 'Makna kata', d: 2, w: 'ppu2', q: `Ungkapan **alih-alih** pada kalimat (4) bermakna ...`,
  o: ['bersama dengan', 'bukannya; sebagai ganti dari', 'sebelum', 'agar dapat', 'karena'], a: 1,
  e: `Tukik seharusnya ke laut, tetapi justru ke lampu. <i>Alih-alih</i> berarti bukannya atau sebagai ganti dari.` },
{ t: 'Simpulan', d: 3, w: 'ppu2', q: `Pernyataan yang SESUAI dengan isi teks adalah ...`,
  o: ['Polusi cahaya hanya merugikan para astronom.', 'Lampu jalan harus dimatikan pada malam hari.', 'Polusi cahaya berdampak pada hewan maupun manusia.', 'Melatonin dihasilkan oleh lampu jalan.', 'Tukik tertarik pada suara ombak.'], a: 2,
  e: `Teks menyebut dampak pada tukik (hewan) dan melatonin manusia. Pilihan A bertentangan, B tidak disarankan (yang disarankan tudung lampu), D dan E salah.` },

{ t: 'Bahasa buatan', d: 2, q: `Dalam suatu bahasa:
*kalo meni* = anak bermain
*kalo suta* = anak tidur
*deru suta* = ayah tidur
Terjemahan "ayah bermain" adalah ...`,
  o: ['kalo deru', 'meni deru', 'deru meni', 'suta meni', 'deru kalo'], a: 2,
  e: `<i>kalo</i> = anak, <i>deru</i> = ayah, <i>meni</i> = bermain, <i>suta</i> = tidur. Urutan subjek lalu predikat: <i>deru meni</i>.` },
{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*sel na* = saya makan
*sel nare* = saya sudah makan
*sel nato* = saya akan makan
*ken bil* = kamu minum
Terjemahan "kamu akan minum" adalah ...`,
  o: ['ken bilre', 'ken tobil', 'bil kento', 'sel bilto', 'ken bilto'], a: 4,
  e: `Akhiran <i>-re</i> = sudah, <i>-to</i> = akan, dilekatkan pada kata kerja. <i>ken</i> = kamu, <i>bil</i> = minum. Jadi <i>ken bilto</i>.` },
{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*tan lo mera* = tiga apel merah
*pa lo kuni* = dua apel kuning
*tan sema kuni* = tiga pisang kuning
Terjemahan "dua pisang merah" adalah ...`,
  o: ['pa sema mera', 'sema pa mera', 'pa mera sema', 'tan sema mera', 'pa lo mera'], a: 0,
  e: `<i>tan</i> = tiga, <i>pa</i> = dua, <i>lo</i> = apel, <i>sema</i> = pisang, <i>mera</i> = merah, <i>kuni</i> = kuning. Urutan: bilangan–benda–warna. Jadi <i>pa sema mera</i>.` },
{ t: 'Pembentukan kata', d: 2, q: `Kata berimbuhan *pe-/peN-* yang bermakna "alat" terdapat pada ...`,
  o: ['pelari', 'penggaris', 'pemalu', 'petinju', 'pendaki'], a: 1,
  e: `<i>Penggaris</i> adalah alat untuk menggaris. Pelari, petinju, pendaki bermakna pelaku; pemalu bermakna orang yang bersifat malu.` },
{ t: 'Pembentukan kata', d: 2, q: `Kata ulang yang bermakna "saling" terdapat pada ...`,
  o: ['rumah-rumah', 'tolong-menolong', 'berlari-lari', 'sayur-mayur', 'kemerah-merahan'], a: 1,
  e: `<i>Tolong-menolong</i> berarti saling menolong. Yang lain bermakna jamak, berulang, beragam, dan agak (menyerupai).` },

{ t: 'Hubungan antarparagraf', d: 2, w: 'ppu4', q: `Hubungan paragraf ketiga dengan paragraf kedua adalah ...`,
  o: ['Paragraf ketiga memberi contoh manfaat pada paragraf kedua.', 'Paragraf ketiga menyajikan sisi risiko yang berlawanan dengan manfaat di paragraf kedua.', 'Paragraf ketiga menyimpulkan paragraf kedua.', 'Paragraf ketiga menjelaskan penyebab paragraf kedua.', 'Paragraf ketiga mengulang isi paragraf kedua.'], a: 1,
  e: `Paragraf kedua membahas manfaat bekerja; paragraf ketiga diawali <i>Namun</i> dan membahas risikonya.` },
{ t: 'Gagasan utama', d: 2, w: 'ppu4', q: `Gagasan utama paragraf keempat adalah ...`,
  o: ['Mahasiswa sebaiknya tidak bekerja.', 'Kampus dapat menyediakan pekerjaan dengan jam fleksibel agar mahasiswa bekerja tanpa mengorbankan studi.', 'Asisten laboratorium bergaji tinggi.', 'Perpustakaan kampus kekurangan petugas.', 'Jadwal kuliah harus diubah.'], a: 1,
  e: `Paragraf keempat menawarkan peran kampus: program kerja di kampus dengan jam yang menyesuaikan jadwal kuliah.` },
{ t: 'Makna kata', d: 2, w: 'ppu4', q: `Kata **dikaitkan** pada paragraf ketiga paling tepat bermakna ...`,
  o: ['dipastikan menyebabkan', 'dihubungkan', 'dibandingkan', 'diikat', 'dipisahkan'], a: 1,
  e: `Survei menunjukkan hubungan, bukan kepastian sebab-akibat. <i>Dikaitkan</i> berarti dihubungkan. Pilihan A terlalu kuat untuk data survei.` },
{ t: 'Struktur teks', d: 3, w: 'ppu4', q: `Urutan isi teks secara keseluruhan adalah ...`,
  o: ['fenomena – manfaat – risiko – usulan solusi', 'definisi – sejarah – contoh – simpulan', 'masalah – penyebab – akibat – penutup', 'pendapat – bantahan – contoh – pendapat', 'tesis – argumen – argumen – penegasan ulang'], a: 0,
  e: `P1 fenomena (data peningkatan), P2 manfaat, P3 risiko, P4 usulan peran kampus.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu4', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Persentase mahasiswa yang bekerja naik 15 poin persen dalam lima tahun.', 'Semua mahasiswa yang bekerja memiliki IPK rendah.', 'Biaya hidup menjadi alasan utama mahasiswa bekerja.', 'Bekerja kurang dari 10 jam per minggu dikaitkan dengan masa studi yang lebih lama.'],
  a: [true, false, true, false],
  e: `(1) 30% menjadi 45%. (2) Hanya yang bekerja lebih dari 20 jam/minggu yang dikaitkan dengan IPK lebih rendah. (3) Tersurat di paragraf pertama. (4) Justru kelompok di atas 20 jam yang masa studinya lebih lama.` }
];
}
{
T.W.pbm1 = { judul: 'Teks 1', teks: `(1) Pemerintah kabupaten meluncurkan program "Satu Desa Satu Perpustakaan" pada bulan Juli lalu. (2) Program ini bertujuan meningkatkan minat baca masyarakat di daerah terpencil. (3) Setiap desa akan mendapat bantuan lima ratus **eksemplar** buku serta rak buku tanpa perlu mengurus ijin khusus. (4) Bagi desa yang telah memiliki taman baca akan mendapat tambahan buku anak-anak. (5) Kepala Dinas Perpustakaan, Budi Santoso mengatakan bahwa program ini akan di evaluasi setiap enam bulan. (6) Ia berharap perpustakaan desa menjadi pusat kegiatan warga, bukan hanya tempat menyimpan buku.` };
T.W.pbm2 = { judul: 'Teks 2', teks: `(1) Pada tahun 2023 jumlah sampah plastik yang dihasilkan kota itu mencapai 400 ton per hari. (2) Sebagian besar sampah berasal dari rumah tangga, pasar tradisional, dan pusat perbelanjaan. (3) Untuk menanggulangi masalah tersebut; pemerintah kota mewajibkan pemilahan sampah dari rumah. (4) Warga yang tidak memilah sampah akan dikenai sanksi berupa denda. (5) Program ini mendapat dukungan dari berbagai pihak, antara lain: organisasi lingkungan, sekolah, dan pengusaha. (6) Meskipun demikian sebagian warga masih menganggap pemilahan sampah merepotkan.` };
T.W.pbm3 = { judul: 'Teks 3', teks: `(1) Pertumbuhan jumlah kendaraan bermotor di kota itu mencapai 8% per tahun. (2) Sedangkan pertambahan panjang jalan hanya 1% per tahun. (3) Akibatnya, kemacetan semakin parah pada jam sibuk. (4) Pemerintah merencanakan pembangunan transportasi massal berbasis rel. (5) Namun, proyek itu memerlukan biaya yang sangat besar sekali. (6) Oleh sebab itu, pemerintah **menggandeng** pihak swasta dalam pendanaan.` };
T.W.pbm4 = { judul: 'Teks 4', teks: `(1) Festival budaya tahunan di Solo kembali digelar pada hari Sabtu. (2) Festival tahun ini mengangkat tema "Merawat Tradisi, Merajut Harmoni". (3) Pengunjung dapat menyaksikan pertunjukan wayang kulit, tari tradisional dan pameran batik. (4) Walikota Solo membuka acara tersebut dengan memukul gong. (5) Panitia juga menyediakan area kuliner yang menyajikan makanan khas jawa tengah. (6) Acara ini diharapkan dapat menarik wisatawan mancanegara.` };
T.Q.PBM = [
{ t: 'Kalimat efektif', d: 2, w: 'pbm1', q: `Kalimat yang tidak efektif karena tidak memiliki subjek adalah ...`,
  o: ['kalimat (1)', 'kalimat (2)', 'kalimat (4)', 'kalimat (5)', 'kalimat (6)'], a: 2,
  e: `Kalimat (4) diawali kata depan <i>bagi</i>, sehingga <i>desa yang telah memiliki taman baca</i> menjadi keterangan dan kalimat kehilangan subjek. Perbaikan: <i>Desa yang telah memiliki taman baca akan mendapat ...</i>` },
{ t: 'Tanda baca', d: 3, w: 'pbm1', q: `Perbaikan yang tepat untuk kalimat (5) adalah ...`,
  o: ['Kepala Dinas Perpustakaan, Budi Santoso, mengatakan bahwa program ini akan dievaluasi setiap enam bulan.', 'Kepala Dinas Perpustakaan Budi Santoso, mengatakan bahwa program ini akan di evaluasi setiap enam bulan.', 'Kepala dinas perpustakaan, Budi Santoso mengatakan bahwa program ini akan dievaluasi setiap enam bulan.', 'Kepala Dinas Perpustakaan, Budi Santoso, mengatakan, bahwa program ini akan dievaluasi setiap enam bulan.', 'Kepala Dinas Perpustakaan, Budi Santoso mengatakan bahwa, program ini akan dievaluasi setiap enam bulan.'], a: 0,
  e: `Aposisi <i>Budi Santoso</i> diapit koma, dan awalan <i>di-</i> ditulis serangkai: <i>dievaluasi</i>. Tidak ada koma sebelum atau sesudah <i>bahwa</i>.` },
{ t: 'Kata baku', d: 1, w: 'pbm1', q: `Kata tidak baku dalam kalimat (3) adalah ...`,
  o: ['eksemplar', 'bantuan', 'ijin', 'serta', 'khusus'], a: 2,
  e: `Bentuk baku adalah <i>izin</i>.` },
{ t: 'Penyuntingan', d: 3, w: 'pbm1', q: `Kalimat yang TIDAK memerlukan perbaikan adalah ...`,
  o: ['kalimat (3)', 'kalimat (4)', 'kalimat (5)', 'kalimat (6)', 'kalimat (3) dan (5)'], a: 3,
  e: `(3) memuat <i>ijin</i>, (4) tidak bersubjek, (5) salah tanda koma dan penulisan <i>di evaluasi</i>. Kalimat (6) sudah benar.` },
{ t: 'Makna kata', d: 1, w: 'pbm1', q: `Makna kata **eksemplar** pada kalimat (3) adalah ...`,
  o: ['judul buku', 'helai halaman', 'buah atau salinan (untuk buku, majalah)', 'jenis buku', 'penerbit buku'], a: 2,
  e: `<i>Eksemplar</i> adalah satuan untuk buku, majalah, atau surat kabar, yaitu buah atau salinan.` },

{ t: 'Tanda baca', d: 2, w: 'pbm2', q: `Perbaikan yang tepat untuk kalimat (3) adalah ...`,
  o: ['mengganti titik koma dengan titik dua', 'mengganti titik koma dengan koma', 'menghapus titik koma tanpa pengganti', 'mengganti titik koma dengan tanda pisah', 'mengganti kata <i>menanggulangi</i> dengan <i>menanggulanginya</i>'], a: 1,
  e: `<i>Untuk menanggulangi masalah tersebut</i> adalah keterangan di awal kalimat yang dipisahkan dengan koma dari induk kalimat. Titik koma tidak tepat.` },
{ t: 'Tanda baca', d: 2, w: 'pbm2', q: `Perbaikan yang tepat untuk kalimat (6) adalah ...`,
  o: ['Meskipun demikian, sebagian warga masih menganggap pemilahan sampah merepotkan.', 'Meskipun, demikian sebagian warga masih menganggap pemilahan sampah merepotkan.', 'Meskipun demikian sebagian warga, masih menganggap pemilahan sampah merepotkan.', 'Meskipun demikian; sebagian warga masih menganggap pemilahan sampah merepotkan.', 'Meskipun demikian: sebagian warga masih menganggap pemilahan sampah merepotkan.'], a: 0,
  e: `<i>Meskipun demikian</i> adalah ungkapan penghubung antarkalimat, sehingga diikuti tanda koma.` },
{ t: 'Tanda baca', d: 3, w: 'pbm2', q: `Kalimat yang penggunaan tanda bacanya sudah TEPAT adalah ...`,
  o: ['kalimat (2)', 'kalimat (3)', 'kalimat (5)', 'kalimat (6)', 'kalimat (3) dan (6)'], a: 0,
  e: `(2) benar: perincian dipisah koma termasuk sebelum <i>dan</i>. (3) titik koma salah. (5) titik dua tidak dipakai setelah <i>antara lain</i> karena perincian melanjutkan kalimat. (6) kurang koma setelah <i>Meskipun demikian</i>.` },
{ t: 'Makna kata', d: 1, w: 'pbm2', q: `Kata yang paling tepat menggantikan <i>menanggulangi</i> pada kalimat (3) adalah ...`,
  o: ['menunda', 'mengatasi', 'membiarkan', 'menyebarkan', 'mencatat'], a: 1,
  e: `<i>Menanggulangi</i> berarti menghadapi dan mengatasi.` },
{ t: 'Pembentukan kata', d: 2, w: 'pbm2', q: `Makna imbuhan *pe-an* pada kata <i>pemilahan</i> dalam kalimat (3) adalah ...`,
  o: ['tempat memilah', 'alat untuk memilah', 'proses atau cara memilah', 'orang yang memilah', 'hasil memilah'], a: 2,
  e: `<i>Pemilahan sampah</i> mengacu pada kegiatan atau proses memilah sampah.` },

{ t: 'Konjungsi', d: 2, w: 'pbm3', q: `Perbaikan yang tepat untuk kalimat (2) adalah ...`,
  o: ['mengganti <i>Sedangkan</i> dengan <i>Sehingga</i>', 'menggabungkannya dengan kalimat (1): "... mencapai 8% per tahun, sedangkan pertambahan panjang jalan hanya 1% per tahun."', 'menghapus kata <i>hanya</i>', 'mengganti <i>Sedangkan</i> dengan <i>Karena</i>', 'menambahkan koma setelah <i>Sedangkan</i>'], a: 1,
  e: `<i>Sedangkan</i> adalah konjungsi intrakalimat, sehingga tidak dapat membuka kalimat baru. Gabungkan dengan kalimat (1) dan beri koma sebelum <i>sedangkan</i>.` },
{ t: 'Kalimat efektif', d: 2, w: 'pbm3', q: `Kalimat (5) tidak efektif karena ...`,
  o: ['tidak memiliki predikat', 'mengandung pemborosan kata (<i>sangat ... sekali</i>)', 'salah menggunakan konjungsi <i>namun</i>', 'tidak memiliki subjek', 'menggunakan kata tidak baku <i>proyek</i>'], a: 1,
  e: `<i>Sangat</i> dan <i>sekali</i> bermakna sama, sehingga cukup salah satu: <i>biaya yang sangat besar</i>.` },
{ t: 'Konjungsi', d: 2, w: 'pbm3', q: `Ungkapan <i>Oleh sebab itu</i> pada kalimat (6) dapat diganti tanpa mengubah makna dengan ...`,
  o: ['Sehingga', 'Karena', 'Oleh karena itu,', 'Meskipun begitu,', 'Selain itu,'], a: 2,
  e: `Hubungannya sebab-akibat antarkalimat. <i>Oleh karena itu,</i> setara. <i>Sehingga</i> dan <i>karena</i> adalah konjungsi intrakalimat.` },
{ t: 'Makna kata', d: 1, w: 'pbm3', q: `Makna kata **menggandeng** pada kalimat (6) adalah ...`,
  o: ['memegang tangan', 'mengajak bekerja sama', 'menarik paksa', 'memisahkan', 'meminjam uang'], a: 1,
  e: `Dalam konteks pendanaan proyek, <i>menggandeng</i> berarti mengajak bekerja sama.` },
{ t: 'Kepaduan paragraf', d: 3, w: 'pbm3', q: `Kalimat yang paling tepat ditambahkan setelah kalimat (4) adalah ...`,
  o: ['Kendaraan listrik semakin diminati masyarakat.', 'Moda ini dipilih karena mampu mengangkut banyak penumpang dalam sekali perjalanan.', 'Jalan tol dalam kota juga sedang dibangun.', 'Harga bahan bakar minyak naik tahun lalu.', 'Kemacetan juga terjadi di kota lain.'], a: 1,
  e: `Kalimat tambahan harus menjelaskan rencana transportasi massal berbasis rel pada kalimat (4) sebelum masuk ke kendala biaya di kalimat (5).` },

{ t: 'Ejaan (EYD V)', d: 2, w: 'pbm4', q: `Kalimat yang memuat kesalahan penulisan huruf kapital adalah ...`,
  o: ['kalimat (1)', 'kalimat (2)', 'kalimat (3)', 'kalimat (5)', 'kalimat (6)'], a: 3,
  e: `Nama provinsi <i>Jawa Tengah</i> harus diawali huruf kapital.` },
{ t: 'Tanda baca', d: 2, w: 'pbm4', q: `Perbaikan yang tepat untuk kalimat (3) adalah ...`,
  o: ['menambahkan koma sebelum kata <i>dan</i>', 'menghapus koma setelah <i>wayang kulit</i>', 'mengganti koma dengan titik koma', 'menambahkan titik dua setelah <i>menyaksikan</i>', 'menulis <i>wayang kulit</i> dengan huruf miring'], a: 0,
  e: `Pada perincian tiga unsur atau lebih, koma juga dipakai sebelum <i>dan</i>: <i>wayang kulit, tari tradisional, dan pameran batik</i>.` },
{ t: 'Ejaan (EYD V)', d: 2, w: 'pbm4', q: `Penulisan kata yang salah dalam kalimat (4) adalah ...`,
  o: ['Walikota', 'Solo', 'membuka', 'tersebut', 'memukul'], a: 0,
  e: `Gabungan kata <i>wali kota</i> ditulis terpisah. Karena diikuti nama tempat, ditulis <i>Wali Kota Solo</i>.` },
{ t: 'Penyuntingan', d: 3, w: 'pbm4', q: `Kalimat yang TIDAK memerlukan perbaikan adalah ...`,
  o: ['kalimat (3)', 'kalimat (4)', 'kalimat (5)', 'kalimat (6)', 'kalimat (3) dan (5)'], a: 3,
  e: `(3) kurang koma sebelum <i>dan</i>, (4) salah tulis <i>Walikota</i>, (5) <i>jawa tengah</i> harus kapital. Kalimat (6) sudah benar.` },
{ t: 'Ejaan (EYD V)', d: 3, k: 'bs', w: 'pbm4', q: `Tentukan apakah setiap pernyataan tentang teks tersebut Benar atau Salah.`,
  st: ['Kata <i>digelar</i> pada kalimat (1) tidak baku.', 'Kata <i>Walikota</i> pada kalimat (4) seharusnya ditulis <i>Wali Kota</i>.', 'Frasa <i>jawa tengah</i> pada kalimat (5) harus diawali huruf kapital.', 'Kata <i>mancanegara</i> pada kalimat (6) seharusnya ditulis <i>manca negara</i>.'],
  a: [false, true, true, false],
  e: `(1) <i>digelar</i> baku. (2) Benar. (3) Benar. (4) <i>Mancanegara</i> sudah ditulis serangkai sesuai KBBI.` }
];
}
{
const KD5 = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const PQ4 = ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas'];
T.Q.PK = [
{ t: 'Eksponen', d: 2, q: `Nilai dari $\\dfrac{8^{\\frac23}\\cdot27^{\\frac13}}{16^{\\frac14}}$ adalah ...`,
  o: ['3', '4', '6', '8', '12'], a: 2,
  e: `$8^{\\frac23}=4$, $27^{\\frac13}=3$, $16^{\\frac14}=2$. Hasil $\\dfrac{4\\cdot3}{2}=6$.` },
{ t: 'Logaritma', d: 2, q: `Nilai dari $\\,{}^2\\log12-\\,{}^2\\log3+\\,{}^3\\log9$ adalah ...`,
  o: ['2', '3', '4', '5', '6'], a: 2,
  e: `$\\,{}^2\\log\\dfrac{12}3=\\,{}^2\\log4=2$, ditambah $\\,{}^3\\log9=2$. Hasil 4.` },
{ t: 'SPLDV', d: 1, q: `Jika $x+2y=8$ dan $3x-y=3$, maka nilai $xy$ adalah ...`,
  o: ['4', '5', '6', '8', '9'], a: 2,
  e: `Dari persamaan kedua $y=3x-3$. Substitusi: $x+6x-6=8$, $x=2$, $y=3$. $xy=6$.` },
{ t: 'Persamaan kuadrat', d: 2, q: `Jika $x_1$ dan $x_2$ adalah akar-akar $x^2-5x+3=0$, maka $x_1^2+x_2^2=$ ...`,
  o: ['16', '19', '22', '25', '31'], a: 1,
  e: `$x_1+x_2=5$, $x_1x_2=3$. $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=25-6=19$.` },
{ t: 'Pertidaksamaan', d: 2, q: `Himpunan penyelesaian $x^2-x-12>0$ adalah ...`,
  o: ['$-3<x<4$', '$x<-3$ atau $x>4$', '$x<-4$ atau $x>3$', '$-4<x<3$', '$x>4$'], a: 1,
  e: `$(x-4)(x+3)>0$. Positif di luar akar: $x<-3$ atau $x>4$.` },
{ t: 'Fungsi komposisi', d: 2, q: `Diketahui $f(x)=x^2+1$ dan $g(x)=2x-3$. Rumus $(f\\circ g)(x)$ adalah ...`,
  o: ['$2x^2-1$', '$4x^2-12x+10$', '$4x^2-12x+9$', '$2x^2+2x-2$', '$4x^2+10$'], a: 1,
  e: `$(2x-3)^2+1=4x^2-12x+9+1=4x^2-12x+10$. Pilihan A adalah $(g\\circ f)(x)$.` },
{ t: 'Fungsi invers', d: 3, q: `Jika $f(x)=\\dfrac{2x+3}{x-1}$ dengan $x\\ne1$, maka $f^{-1}(x)=$ ...`,
  o: ['$\\dfrac{x+3}{x-2}$', '$\\dfrac{x-3}{x+2}$', '$\\dfrac{x-1}{2x+3}$', '$\\dfrac{2x-3}{x+1}$', '$\\dfrac{x+3}{2-x}$'], a: 0,
  e: `$y(x-1)=2x+3\\Rightarrow yx-y=2x+3\\Rightarrow x(y-2)=y+3\\Rightarrow x=\\dfrac{y+3}{y-2}$. Jadi $f^{-1}(x)=\\dfrac{x+3}{x-2}$.` },
{ t: 'Barisan aritmetika', d: 2, q: `Suku ke-2 dan ke-5 suatu barisan aritmetika berturut-turut 7 dan 16. Suku ke-20 barisan itu adalah ...`,
  o: ['58', '60', '61', '64', '67'], a: 2,
  e: `$b=\\dfrac{16-7}3=3$, $a=4$. $U_{20}=4+19\\cdot3=61$.` },
{ t: 'Deret geometri', d: 2, q: `Suku pertama deret geometri adalah 2 dan suku keempatnya 54. Jumlah lima suku pertamanya adalah ...`,
  o: ['162', '242', '244', '484', '486'], a: 1,
  e: `$r^3=27$, $r=3$. $S_5=\\dfrac{2(3^5-1)}{3-1}=243-1=242$.` },
{ t: 'Persamaan garis', d: 1, q: `Titik potong garis $2x+y=7$ dan $x-y=2$ adalah ...`,
  o: ['$(1,5)$', '$(2,3)$', '$(3,1)$', '$(4,-1)$', '$(3,-1)$'], a: 2,
  e: `Jumlahkan: $3x=9$, $x=3$, $y=1$.` },
{ t: 'Lingkaran', d: 2, q: `Persamaan lingkaran yang berpusat di $(2,-1)$ dan berjari-jari 3 adalah ...`,
  o: ['$x^2+y^2-4x+2y-4=0$', '$x^2+y^2+4x-2y-4=0$', '$x^2+y^2-4x+2y+4=0$', '$x^2+y^2-4x-2y-4=0$', '$x^2+y^2-2x+y-9=0$'], a: 0,
  e: `$(x-2)^2+(y+1)^2=9\\Rightarrow x^2-4x+4+y^2+2y+1-9=0\\Rightarrow x^2+y^2-4x+2y-4=0$.` },
{ t: 'Statistika', d: 2, q: `Data 7, 8, $x$, 10, 12 memiliki rata-rata 9. Median data tersebut adalah ...`,
  o: ['7', '8', '9', '10', '8,5'], a: 1,
  e: `Jumlah $45$, sehingga $x=8$. Data terurut 7, 8, 8, 10, 12. Median 8.` },
{ t: 'Peluang', d: 2, q: `Tiga keping uang logam dilempar bersamaan. Peluang muncul tepat dua sisi gambar adalah ...`,
  o: ['$\\dfrac18$', '$\\dfrac14$', '$\\dfrac38$', '$\\dfrac12$', '$\\dfrac58$'], a: 2,
  e: `Ruang sampel 8. Tepat dua gambar: GGA, GAG, AGG, yaitu 3. Peluang $\\frac38$.` },
{ t: 'Kaidah pencacahan', d: 3, q: `Lima orang duduk mengelilingi meja bundar. Jika dua orang tertentu harus selalu duduk berdampingan, banyak susunan duduk yang mungkin adalah ...`,
  o: ['6', '12', '24', '48', '120'], a: 1,
  e: `Anggap dua orang itu satu unit: 4 unit melingkar $(4-1)!=6$. Keduanya dapat bertukar tempat: $\\times2$. Total 12.` },
{ t: 'Perbandingan kuantitatif', d: 2, q: `P = $2^{10}$
Q = $10^3$
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 0,
  e: `$2^{10}=1.024>1.000$. Jadi P > Q.` },
{ t: 'Perbandingan kuantitatif', d: 3, q: `$0<x<1$.
P = $x^2$
Q = $\\sqrt x$
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 1,
  e: `Untuk $0<x<1$, pangkat lebih besar membuat bilangan lebih kecil: $x^2<x<\\sqrt x$. Contoh $x=\\frac14$: $P=\\frac1{16}$, $Q=\\frac12$. Jadi Q > P.` },
{ t: 'Kecukupan data', d: 2, q: `Berapakah nilai $a$?
(1) $a^2=9$
(2) $a>0$`,
  o: KD5, a: 2,
  e: `(1) memberi $a=3$ atau $a=-3$. (2) hanya tanda. Bersama: $a=3$.` },
{ t: 'Kecukupan data', d: 2, q: `Berapakah rata-rata nilai lima siswa?
(1) Jumlah nilai kelima siswa adalah 400.
(2) Nilai tertinggi 95 dan nilai terendah 65.`,
  o: KD5, a: 0,
  e: `(1) langsung memberi rata-rata $80$. (2) tidak cukup karena tiga nilai lain tidak diketahui.` },
{ t: 'Nilai mutlak', d: 3, k: 'is', q: `Jumlah semua bilangan bulat $x$ yang memenuhi $|x-2|\\le3$ adalah ...`,
  a: 14,
  e: `$-3\\le x-2\\le3\\Rightarrow-1\\le x\\le5$. Jumlah $-1+0+1+2+3+4+5=14$.` },
{ t: 'Fungsi kuadrat', d: 3, k: 'bs', q: `Diketahui $f(x)=-x^2+4x+5$. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Grafik $f$ memotong sumbu $y$ di titik $(0,5)$.', 'Nilai maksimum $f$ adalah 9.', 'Grafik $f$ memotong sumbu $x$ di $x=1$ dan $x=5$.', '$f(x)>0$ untuk $-1<x<5$.'],
  a: [true, true, false, true],
  e: `$f(0)=5$. Puncak $x=2$, $f(2)=9$. $-x^2+4x+5=0\\iff(x-5)(x+1)=0$, akar $-1$ dan $5$, bukan 1. Grafik terbuka ke bawah sehingga positif di antara akar.` }
];
}
{
T.W.lbi1 = { judul: 'Penghuni Mungil di Dalam Usus', teks: `Tubuh manusia dewasa menampung sekitar 38 triliun bakteri, sebagian besar hidup di usus besar. Kumpulan mikroorganisme ini disebut mikrobiota usus. Dahulu bakteri usus dianggap sekadar penumpang, tetapi riset dua dekade terakhir menunjukkan perannya jauh lebih luas: membantu mencerna serat, menghasilkan vitamin K, dan melatih sistem kekebalan tubuh.
Keragaman mikrobiota ternyata dipengaruhi pola makan. Penelitian terhadap masyarakat pemburu-peramu di Tanzania menemukan keragaman bakteri usus mereka hampir dua kali lipat dibanding penduduk perkotaan di Amerika Serikat. Para peneliti menduga perbedaan itu berkaitan dengan asupan serat yang tinggi dari umbi dan buah liar, sedangkan pola makan perkotaan kaya makanan olahan rendah serat.
Keragaman yang rendah dikaitkan dengan berbagai gangguan, mulai dari obesitas hingga peradangan usus. Meski demikian, para ilmuwan mengingatkan bahwa sebagian besar temuan masih berupa korelasi. Belum jelas apakah mikrobiota yang kurang beragam menyebabkan penyakit, atau justru penyakitlah yang mengubah mikrobiota. Karena itu, klaim produk probiotik yang menjanjikan "usus sehat dalam tujuh hari" patut disikapi dengan **skeptis**.` };
T.W.lbi2 = { judul: 'Pelajaran Pemrograman untuk Semua?', teks: `Rencana menjadikan pemrograman sebagai mata pelajaran wajib sejak sekolah dasar memicu perdebatan. Pendukungnya berargumen bahwa pemrograman melatih berpikir komputasional, yakni memecah masalah besar menjadi langkah-langkah kecil yang logis. Keterampilan ini dianggap berguna di bidang apa pun, bukan hanya teknologi informasi.
Namun, saya melihat rencana ini terlalu terburu-buru. Data kementerian menunjukkan baru 40% sekolah dasar memiliki laboratorium komputer, dan sebagian besar guru belum pernah mendapat pelatihan pemrograman. Mewajibkan pelajaran tanpa sarana dan guru yang siap hanya akan melahirkan kelas yang menghafal istilah, bukan berpikir komputasional.
Berpikir komputasional pun sebenarnya dapat dilatih tanpa komputer. Permainan menyusun langkah, teka-teki logika, dan pelajaran matematika yang menekankan proses dapat menanamkan pola pikir serupa. Pemerintah sebaiknya memulai dari situ sambil membangun sarana secara bertahap, alih-alih memaksakan kurikulum yang belum dapat dijalankan dengan layak.` };
T.W.lbi3 = { judul: 'Moda Transportasi Pelajar Kota X', teks: `Survei dinas perhubungan terhadap 2.000 pelajar SMA di Kota X mencatat moda transportasi utama mereka ke sekolah.
| Moda | 2020 | 2024 |
|---|---|---|
| Diantar kendaraan pribadi | 46% | 38% |
| Sepeda motor sendiri | 22% | 18% |
| Bus sekolah gratis | 8% | 24% |
| Angkutan umum lain | 14% | 10% |
| Jalan kaki/sepeda | 10% | 10% |
Program bus sekolah gratis mulai beroperasi pada 2019. Armadanya berjumlah 30 bus pada 2020 dan bertambah menjadi 75 bus pada 2024. Dinas perhubungan menyatakan program ini mengurangi kepadatan lalu lintas di sekitar sekolah pada pagi hari.` };
T.W.lbi4 = { judul: 'Payung Biru', teks: `Setiap kali hujan turun, Bu Ratmi berdiri di gerbang sekolah dengan payung biru yang warnanya sudah pudar. Ia bukan guru, bukan pula penjaga sekolah. Ia penjual gorengan yang gerobaknya mangkal di seberang jalan.
"Ayo, Nak, sini Ibu antar ke angkot," katanya kepada anak-anak yang tertahan di teras. Satu per satu mereka ia payungi menyeberang. Bajunya sendiri basah kuyup, dan gorengannya dingin tak terjual.
Suatu hari, payung biru itu tidak muncul. Hujan deras, anak-anak menunggu di teras, dan gerobak di seberang jalan tertutup terpal. Kabarnya Bu Ratmi sakit.
Keesokan harinya, ketika hujan turun lagi, Dimas, murid kelas sebelas yang dulu paling sering ia payungi, berdiri di gerbang dengan payung hitam miliknya sendiri. "Ayo, adik-adik, sini," katanya, agak canggung. Di seberang jalan, terpal gerobak itu masih tertutup, tetapi entah mengapa Dimas merasa sedang diperhatikan.` };
T.W.lbi5 = { judul: 'Sumur Resapan dan Banjir', teks: `Pemerintah Kota Y membangun 5.000 sumur resapan di permukiman padat sepanjang 2022–2023 dengan anggaran Rp45 miliar. Sumur resapan adalah lubang vertikal yang menampung air hujan dari atap agar meresap ke tanah, alih-alih mengalir ke selokan.
Kepala Dinas Sumber Daya Air mengklaim program tersebut berhasil. "Genangan di 12 titik langganan banjir surut rata-rata dua jam lebih cepat pada musim hujan 2024," ujarnya.
Pengamat tata kota, Rina Wulandari, menilai klaim itu perlu diuji. Menurutnya, curah hujan 2024 lebih rendah 15% dibanding 2022, sehingga genangan yang lebih cepat surut belum tentu berkat sumur resapan. Ia juga mencatat sekitar sepertiga sumur di wilayah bertanah liat tidak berfungsi optimal karena air sulit meresap. "Sumur resapan berguna, tetapi efektivitasnya sangat bergantung pada jenis tanah dan perawatan," katanya.` };
T.W.lbi6 = { judul: 'Dua Pandangan tentang Media Sosial Anak', teks: `**Teks A**
Batas usia minimal 16 tahun untuk membuat akun media sosial perlu segera diterapkan. Algoritma platform dirancang untuk membuat pengguna betah berlama-lama, dan anak-anak belum memiliki kendali diri yang cukup untuk melawannya. Berbagai studi mengaitkan penggunaan berlebihan dengan gangguan tidur dan kecemasan pada remaja. Negara wajib melindungi anak, sebagaimana negara melarang anak membeli rokok.
**Teks B**
Larangan total bukan jawaban. Anak-anak yang dilarang cenderung tetap mengakses media sosial dengan memalsukan usia, dan justru tidak mendapat pendampingan. Media sosial juga menjadi ruang belajar dan berjejaring yang bermanfaat bila digunakan dengan bijak. Yang dibutuhkan adalah literasi digital di sekolah, fitur kontrol orang tua yang mudah digunakan, dan kewajiban platform untuk membatasi algoritma bagi akun remaja.` };
T.Q.LBI = [
{ t: 'Gagasan utama', d: 2, w: 'lbi1', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Bakteri usus hanya penumpang dalam tubuh manusia.', 'Mikrobiota usus berperan penting dan keragamannya dipengaruhi pola makan, meski banyak temuan masih bersifat korelasi.', 'Masyarakat Tanzania lebih sehat daripada penduduk Amerika Serikat.', 'Probiotik dapat menyehatkan usus dalam tujuh hari.', 'Obesitas disebabkan oleh kurangnya bakteri usus.'], a: 1,
  e: `P1 peran mikrobiota, P2 pengaruh pola makan, P3 keterbatasan bukti. Pilihan B mencakup ketiganya.` },
{ t: 'Informasi tersurat', d: 1, w: 'lbi1', q: `Berdasarkan teks, fungsi mikrobiota usus yang disebutkan adalah ...`,
  o: ['menghasilkan vitamin C', 'membantu mencerna serat dan menghasilkan vitamin K', 'menyerap air di usus kecil', 'menghasilkan insulin', 'membunuh semua kuman penyakit'], a: 1,
  e: `Paragraf pertama menyebut: mencerna serat, menghasilkan vitamin K, melatih sistem kekebalan.` },
{ t: 'Informasi tersirat', d: 3, w: 'lbi1', q: `Pernyataan berikut yang paling sesuai dengan sikap para ilmuwan dalam teks adalah ...`,
  o: ['Mikrobiota yang kurang beragam pasti menyebabkan obesitas.', 'Penyakit pasti mengubah mikrobiota.', 'Arah hubungan sebab-akibat antara mikrobiota dan penyakit belum dapat dipastikan.', 'Probiotik terbukti tidak bermanfaat.', 'Penelitian mikrobiota tidak perlu dilanjutkan.'], a: 2,
  e: `Ilmuwan menyatakan temuan masih korelasi dan belum jelas mana penyebab mana akibat.` },
{ t: 'Makna kata', d: 2, w: 'lbi1', q: `Kata **skeptis** pada paragraf ketiga paling dekat maknanya dengan ...`,
  o: ['antusias', 'ragu dan kritis', 'percaya penuh', 'acuh tak acuh', 'marah'], a: 1,
  e: `Klaim berlebihan disikapi dengan ragu dan kritis karena bukti masih korelasi.` },
{ t: 'Memperkuat argumen', d: 3, w: 'lbi1', q: `Temuan berikut yang paling MEMPERKUAT dugaan peneliti tentang penyebab perbedaan keragaman mikrobiota pada paragraf kedua adalah ...`,
  o: ['Penduduk perkotaan Amerika lebih sering berolahraga.', 'Relawan perkotaan yang beralih ke diet tinggi serat selama beberapa bulan mengalami peningkatan keragaman mikrobiota.', 'Masyarakat Tanzania tinggal di daerah bersuhu tinggi.', 'Penduduk perkotaan lebih sering mengonsumsi antibiotik.', 'Umbi liar mengandung banyak air.'], a: 1,
  e: `Dugaan peneliti: asupan serat memengaruhi keragaman. Eksperimen perubahan diet dengan hasil sesuai dugaan memperkuatnya. Pilihan D justru memberi penjelasan alternatif.` },

{ t: 'Sikap penulis', d: 2, w: 'lbi2', q: `Sikap penulis terhadap rencana pemrograman wajib di SD adalah ...`,
  o: ['mendukung sepenuhnya', 'menolak berpikir komputasional', 'tidak setuju dengan pelaksanaannya yang terburu-buru', 'netral tanpa pendapat', 'mendukung asalkan dimulai di SMA'], a: 2,
  e: `Penulis menghargai tujuan berpikir komputasional, tetapi menilai rencana itu terburu-buru karena sarana dan guru belum siap.` },
{ t: 'Fakta dan opini', d: 2, w: 'lbi2', q: `Kalimat yang merupakan FAKTA dalam teks adalah ...`,
  o: ['Saya melihat rencana ini terlalu terburu-buru.', 'Data kementerian menunjukkan baru 40% sekolah dasar memiliki laboratorium komputer.', 'Pemerintah sebaiknya memulai dari situ.', 'Mewajibkan pelajaran tanpa sarana hanya akan melahirkan kelas yang menghafal istilah.', 'Keterampilan ini dianggap berguna di bidang apa pun.'], a: 1,
  e: `Data persentase laboratorium dapat diverifikasi. Pilihan lain berupa penilaian, saran, atau prediksi.` },
{ t: 'Tujuan penulis', d: 2, w: 'lbi2', q: `Tujuan penulis menulis paragraf ketiga adalah ...`,
  o: ['menjelaskan sejarah pemrograman', 'menawarkan alternatif cara melatih berpikir komputasional', 'membantah manfaat berpikir komputasional', 'mengkritik guru matematika', 'memaparkan data sarana sekolah'], a: 1,
  e: `Paragraf ketiga menawarkan cara lain (tanpa komputer) dan saran bertahap.` },
{ t: 'Melemahkan argumen', d: 3, w: 'lbi2', q: `Informasi yang paling MELEMAHKAN argumen penulis adalah ...`,
  o: ['Banyak negara maju mengajarkan pemrograman sejak SD.', 'Uji coba di 200 SD tanpa laboratorium menunjukkan pelajaran pemrograman berbasis kartu dan permainan berhasil meningkatkan kemampuan pemecahan masalah siswa.', 'Harga komputer terus menurun.', 'Sebagian orang tua mendukung rencana itu.', 'Pelatihan guru membutuhkan biaya besar.'], a: 1,
  e: `Argumen penulis: tanpa sarana, pelajaran wajib hanya menghasilkan hafalan. Bukti bahwa pelajaran tanpa laboratorium tetap efektif melemahkan alasan utama penolakan itu. Pilihan E justru memperkuat penulis.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi2', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan pandangan penulis (Benar) atau TIDAK (Salah).`,
  st: ['Berpikir komputasional adalah keterampilan yang bermanfaat.', 'Pemrograman tidak boleh diajarkan di sekolah mana pun.', 'Kesiapan guru menjadi salah satu syarat penting.', 'Sarana sebaiknya dibangun bertahap.'],
  a: [true, false, true, true],
  e: `Penulis tidak menolak manfaat berpikir komputasional dan tidak melarang total; ia menekankan kesiapan guru dan sarana yang dibangun bertahap.` },

{ t: 'Membaca data', d: 2, w: 'lbi3', q: `Berdasarkan tabel, perubahan terbesar dari 2020 ke 2024 terjadi pada moda ...`,
  o: ['diantar kendaraan pribadi', 'sepeda motor sendiri', 'bus sekolah gratis', 'angkutan umum lain', 'jalan kaki/sepeda'], a: 2,
  e: `Bus sekolah naik 16 poin (8% ke 24%). Kendaraan pribadi turun 8 poin, motor turun 4, angkutan umum turun 4, jalan kaki tetap.` },
{ t: 'Membaca data', d: 2, w: 'lbi3', q: `Pada 2024, banyak pelajar yang menggunakan bus sekolah gratis berdasarkan survei adalah ...`,
  o: ['160', '240', '480', '640', '750'], a: 2,
  e: `24% dari 2.000 pelajar $=480$.` },
{ t: 'Simpulan', d: 3, w: 'lbi3', q: `Simpulan yang paling didukung data adalah ...`,
  o: ['Semua pelajar yang dulu diantar kini naik bus sekolah.', 'Kenaikan pengguna bus sekolah kemungkinan berasal dari beberapa moda lain, termasuk kendaraan pribadi dan angkutan umum.', 'Jumlah pejalan kaki meningkat setelah ada bus sekolah.', 'Bus sekolah menyebabkan angkutan umum bangkrut.', 'Armada bus sekolah sudah mencukupi seluruh pelajar.'], a: 1,
  e: `Penurunan tersebar pada tiga moda (total 16 poin), seimbang dengan kenaikan bus sekolah. Pilihan A berlebihan; C bertentangan (tetap 10%); D dan E tidak didukung.` },
{ t: 'Memperkuat argumen', d: 3, w: 'lbi3', q: `Data tambahan yang paling MEMPERKUAT pernyataan dinas perhubungan pada paragraf terakhir adalah ...`,
  o: ['Jumlah sekolah di Kota X bertambah.', 'Hitungan kendaraan di jalan sekitar sekolah pukul 06.00–07.00 turun 20% dibanding 2020, sementara di jalan lain yang tidak dekat sekolah tidak berubah.', 'Pelajar menyukai bus sekolah karena gratis.', 'Biaya operasional bus sekolah meningkat.', 'Harga bahan bakar naik pada 2023.'], a: 1,
  e: `Pernyataan dinas tentang kepadatan sekitar sekolah. Data hitungan kendaraan dengan pembanding langsung mendukungnya. Pilihan E justru menjadi penjelasan alternatif.` },
{ t: 'Membaca data', d: 3, k: 'bs', w: 'lbi3', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan teks.`,
  st: ['Proporsi pelajar yang ke sekolah dengan kendaraan bermotor pribadi (diantar atau motor sendiri) turun dari 68% menjadi 56%.', 'Armada bus sekolah bertambah 150% dari 2020 ke 2024.', 'Pada 2024, pengguna bus sekolah lebih banyak daripada pengguna sepeda motor sendiri.', 'Persentase pelajar yang berjalan kaki atau bersepeda naik dari 2020 ke 2024.'],
  a: [true, true, true, false],
  e: `(1) 46+22 = 68 menjadi 38+18 = 56. (2) 30 ke 75 naik 45, yaitu 150%. (3) 24% > 18%. (4) Persentasenya tetap 10%.` },

{ t: 'Teks sastra', d: 2, w: 'lbi4', q: `Watak Bu Ratmi yang tergambar dalam cerita adalah ...`,
  o: ['pelit dan perhitungan', 'peduli dan rela berkorban', 'pemarah', 'mudah putus asa', 'sombong'], a: 1,
  e: `Ia memayungi anak-anak hingga bajunya basah dan dagangannya tak terjual.` },
{ t: 'Teks sastra', d: 2, w: 'lbi4', q: `Sudut pandang yang digunakan dalam cerita adalah ...`,
  o: ['orang pertama pelaku utama', 'orang pertama pelaku sampingan', 'orang ketiga', 'orang kedua', 'campuran orang pertama dan kedua'], a: 2,
  e: `Tokoh disebut dengan nama (Bu Ratmi, Dimas) dan kata ganti <i>ia</i>, tanpa narator <i>aku</i>.` },
{ t: 'Amanat', d: 2, w: 'lbi4', q: `Amanat yang paling tepat dari cerita tersebut adalah ...`,
  o: ['Berdaganglah di depan sekolah agar laris.', 'Kebaikan yang tulus dapat menular dan diteruskan oleh orang lain.', 'Bawalah payung setiap hari.', 'Jangan menyeberang jalan saat hujan.', 'Hormatilah guru di sekolah.'], a: 1,
  e: `Dimas, yang dulu dipayungi, kini meneruskan kebaikan Bu Ratmi.` },
{ t: 'Teks sastra', d: 3, w: 'lbi4', q: `Kalimat "entah mengapa Dimas merasa sedang diperhatikan" paling mungkin menyiratkan bahwa ...`,
  o: ['Dimas sedang diawasi guru.', 'Dimas merasakan kehadiran semangat Bu Ratmi yang ia teruskan.', 'Ada orang asing di seberang jalan.', 'Dimas takut hujan.', 'Bu Ratmi sudah sembuh dan berdagang lagi.'], a: 1,
  e: `Terpal gerobak masih tertutup, jadi Bu Ratmi tidak ada. Perasaan diperhatikan menyiratkan Dimas merasa sedang meneruskan peran Bu Ratmi. Pilihan E bertentangan dengan teks.` },
{ t: 'Teks sastra', d: 3, w: 'lbi4', q: `Fungsi detail "payung biru yang warnanya sudah pudar" dalam cerita adalah ...`,
  o: ['menunjukkan Bu Ratmi kaya', 'menggambarkan kesederhanaan Bu Ratmi sekaligus kebiasaannya yang sudah berlangsung lama', 'menjelaskan cuaca', 'menunjukkan payung itu milik sekolah', 'menggambarkan Dimas'], a: 1,
  e: `Warna yang pudar menandakan payung sudah lama dipakai, sejalan dengan kebiasaan Bu Ratmi yang terus berulang dan hidupnya yang sederhana.` },

{ t: 'Informasi tersurat', d: 1, w: 'lbi5', q: `Menurut teks, sumur resapan berfungsi untuk ...`,
  o: ['menyimpan air minum warga', 'meresapkan air hujan dari atap ke dalam tanah', 'mengalirkan air ke selokan', 'mengukur curah hujan', 'mengolah limbah rumah tangga'], a: 1,
  e: `Teks: "menampung air hujan dari atap agar meresap ke tanah, alih-alih mengalir ke selokan".` },
{ t: 'Hubungan antarparagraf', d: 2, w: 'lbi5', q: `Hubungan paragraf ketiga dengan paragraf kedua adalah ...`,
  o: ['Paragraf ketiga mendukung klaim di paragraf kedua dengan data tambahan.', 'Paragraf ketiga mempertanyakan klaim di paragraf kedua dengan menunjukkan faktor lain dan kendala.', 'Paragraf ketiga menjelaskan cara membuat sumur resapan.', 'Paragraf ketiga mengulang isi paragraf kedua.', 'Paragraf ketiga menjelaskan anggaran program.'], a: 1,
  e: `Rina mengajukan faktor curah hujan dan sumur yang tidak optimal, sehingga meragukan klaim keberhasilan.` },
{ t: 'Melemahkan argumen', d: 3, w: 'lbi5', q: `Dalam teks, Rina Wulandari melemahkan klaim kepala dinas terutama dengan ...`,
  o: ['menyatakan sumur resapan tidak berguna', 'menunjukkan penjelasan alternatif berupa curah hujan yang lebih rendah', 'mengkritik besarnya anggaran', 'menolak data 12 titik banjir', 'menyarankan program dihentikan'], a: 1,
  e: `Curah hujan 2024 lebih rendah 15% dapat menjelaskan genangan cepat surut. Rina justru menyebut sumur resapan berguna.` },
{ t: 'Informasi tersirat', d: 3, w: 'lbi5', q: `Berdasarkan pendapat Rina Wulandari, kebijakan yang paling masuk akal untuk program selanjutnya adalah ...`,
  o: ['menambah sumur resapan di semua wilayah tanpa memperhatikan jenis tanah', 'memprioritaskan lokasi bertanah mudah meresap dan menganggarkan perawatan sumur', 'menghentikan seluruh program sumur resapan', 'memindahkan anggaran ke pembangunan jalan', 'mengganti sumur resapan dengan selokan biasa'], a: 1,
  e: `Rina menyebut efektivitas bergantung pada jenis tanah dan perawatan, sehingga kebijakan B paling sejalan.` },
{ t: 'Membaca data', d: 3, k: 'bs', w: 'lbi5', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan teks.`,
  st: ['Rata-rata biaya satu sumur resapan sekitar Rp9 juta.', 'Sekitar sepertiga dari seluruh 5.000 sumur tidak berfungsi optimal.', 'Kepala dinas mendasarkan klaimnya pada waktu surut genangan.', 'Rina berpendapat sumur resapan tidak bermanfaat sama sekali.'],
  a: [true, false, true, false],
  e: `(1) Rp45 miliar : 5.000 = Rp9 juta. (2) Sepertiga itu hanya di wilayah bertanah liat, bukan seluruh sumur. (3) Benar. (4) Rina menyebut sumur resapan berguna.` },

{ t: 'Membandingkan teks', d: 2, w: 'lbi6', q: `Perbedaan utama pandangan Teks A dan Teks B adalah ...`,
  o: ['Teks A menganggap media sosial bermanfaat, Teks B menganggapnya berbahaya.', 'Teks A mendukung batas usia, Teks B menolak larangan total dan menawarkan pendekatan literasi serta pengaturan platform.', 'Keduanya menolak pengaturan media sosial.', 'Teks A membahas rokok, Teks B membahas sekolah.', 'Keduanya mendukung larangan total.'], a: 1,
  e: `A meminta batas usia 16 tahun; B menilai larangan total tidak efektif dan mengusulkan literasi digital, kontrol orang tua, serta pembatasan algoritma.` },
{ t: 'Membandingkan teks', d: 3, w: 'lbi6', q: `Kedua teks SAMA-SAMA mengakui bahwa ...`,
  o: ['media sosial tidak bermanfaat bagi anak', 'algoritma platform perlu menjadi perhatian dalam melindungi anak', 'anak harus dilarang memakai internet', 'orang tua tidak perlu terlibat', 'sekolah tidak berperan'], a: 1,
  e: `A menyebut algoritma dirancang membuat betah; B meminta platform membatasi algoritma untuk akun remaja.` },
{ t: 'Melemahkan argumen', d: 3, w: 'lbi6', q: `Pernyataan dalam Teks B yang paling langsung melemahkan usulan Teks A adalah ...`,
  o: ['Media sosial menjadi ruang belajar dan berjejaring.', 'Anak-anak yang dilarang cenderung memalsukan usia dan tidak mendapat pendampingan.', 'Dibutuhkan literasi digital di sekolah.', 'Fitur kontrol orang tua harus mudah digunakan.', 'Platform wajib membatasi algoritma.'], a: 1,
  e: `Usulan A berupa batas usia. Jika larangan mudah diakali dengan memalsukan usia, efektivitas usulan A diragukan.` },
{ t: 'Analogi', d: 3, w: 'lbi6', q: `Teks A membandingkan pembatasan media sosial dengan larangan menjual rokok kepada anak. Tanggapan yang paling tepat untuk menguji kekuatan analogi tersebut adalah ...`,
  o: ['Rokok lebih mahal daripada kuota internet.', 'Rokok tidak memiliki manfaat edukatif, sedangkan media sosial dapat bermanfaat bila digunakan dengan bijak.', 'Anak-anak lebih suka media sosial daripada rokok.', 'Penjual rokok wajib memiliki izin.', 'Media sosial dapat diakses di mana saja.'], a: 1,
  e: `Analogi lemah jika dua hal berbeda pada aspek penting. Media sosial memiliki manfaat (dinyatakan Teks B), sedangkan rokok tidak, sehingga pelarangan total tidak otomatis setara.` },
{ t: 'Membandingkan teks', d: 3, k: 'bs', w: 'lbi6', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan isi kedua teks (Benar) atau TIDAK (Salah).`,
  st: ['Teks A mendasarkan usulannya pada dampak kesehatan mental dan tidur remaja.', 'Teks B menganggap media sosial sama sekali tidak berbahaya bagi anak.', 'Teks B menuntut tanggung jawab dari platform media sosial.', 'Teks A mengusulkan literasi digital sebagai solusi utama.'],
  a: [true, false, true, false],
  e: `(1) Teks A menyebut gangguan tidur dan kecemasan. (2) Teks B tetap meminta pembatasan algoritma, artinya mengakui risiko. (3) Benar: platform wajib membatasi algoritma. (4) Literasi digital adalah usulan Teks B.` }
];
}
{
T.W.lbe1 = { judul: 'The Hidden Cost of Fast Fashion', teks: `Clothing has never been cheaper. A T-shirt that cost a day's wages a century ago can now be bought for the price of a cup of coffee. This is the promise of fast fashion: trendy clothes produced quickly and sold at low prices. Yet the true cost is paid elsewhere.
The fashion industry is responsible for an estimated 8 to 10 percent of global carbon emissions, more than international flights and shipping combined. Producing a single pair of jeans can require around 7,500 liters of water, much of it used to grow cotton. Moreover, because cheap garments are designed to be worn only a few times, the average number of times a piece of clothing is worn has fallen by more than a third in fifteen years.
Some brands have responded with "conscious" collections made from recycled materials. Critics, however, argue that these collections are small compared with the brands' total output and serve mainly to improve their image. Real change, they say, requires producing fewer clothes, not just greener ones.` };
T.W.lbe2 = { judul: 'Learning a Second Language Later in Life', teks: `It is often said that children learn languages more easily than adults. There is some truth in this: children who start early usually achieve a more native-like accent. However, research shows that adults and teenagers often learn grammar and vocabulary faster than young children in the early stages, because they can use reading, explicit rules, and learning strategies.
What adults typically lack is not ability but time and exposure. A child in a new country may hear the language for ten hours a day, while an adult attending evening classes may get only three hours a week. When adults are given similar amounts of meaningful practice, the gap narrows considerably.
For adult learners, then, the message is encouraging. Rather than worrying about being "too old," they should focus on increasing contact with the language: listening to podcasts, joining conversation groups, and using the language in daily tasks. Perfect pronunciation may be difficult, but effective communication is well within reach.` };
T.W.lbe3 = { judul: 'Notice: Library Renovation', teks: `Dear students and staff,
The Central Library will be closed for renovation from 3 June to 28 June. During this period, a temporary reading room will be available on the second floor of Building C, open Monday to Friday from 8 a.m. to 6 p.m.
Books currently on loan do not need to be returned during the closure; all due dates falling within the renovation period will be **extended** automatically to 5 July. Students who need specific books for their final projects may submit a request through the library website at least two working days in advance, and staff will deliver the books to the temporary reading room.
Please note that the computer lab and group study rooms will not be available until the renovation is complete. We apologize for any inconvenience and look forward to welcoming you to a brighter, more comfortable library.
Library Management` };
T.W.lbe4 = { judul: 'Two Views on Homework Apps', teks: `**Text 1**
Homework-help apps that solve math problems by scanning a photo have become extremely popular among secondary students. Teachers worry that students simply copy the answers without understanding the steps. In one survey, 62 percent of teachers said the quality of homework had increased while test scores had not. For this reason, several schools have started to ban such apps on school devices.
**Text 2**
Banning homework apps is unlikely to work, since students can easily use them on their own phones. A better approach is to change the type of homework. If assignments ask students to explain their reasoning, compare methods, or find mistakes in a worked solution, an app that only produces final answers becomes much less useful. Used wisely, step-by-step explanations in these apps can even help students who are stuck and have no one to ask at home.` };
T.Q.LBE = [
{ t: 'Main idea', d: 2, w: 'lbe1', q: `What is the main idea of the text?`,
  o: ['Fast fashion makes clothes affordable for everyone.', 'Cheap fashion has significant environmental costs that greener collections alone may not solve.', 'Jeans require more water than any other product.', 'International flights produce the most carbon emissions.', 'Recycled clothing is more fashionable than new clothing.'], a: 1,
  e: `The text contrasts low prices with environmental costs and questions "conscious" collections. B covers all three paragraphs.` },
{ t: 'Detail', d: 1, w: 'lbe1', q: `According to the text, how much water can be needed to produce one pair of jeans?`,
  o: ['About 750 liters', 'About 1,500 liters', 'About 7,500 liters', 'About 10,000 liters', 'About 75,000 liters'], a: 2,
  e: `Paragraph 2: "around 7,500 liters of water".` },
{ t: 'Inference', d: 3, w: 'lbe1', q: `It can be inferred from the second paragraph that ...`,
  o: ['people today wear each garment fewer times than people did fifteen years ago', 'cotton farming uses very little water', 'fashion emissions have fallen recently', 'international shipping is environmentally friendly', 'people buy fewer clothes than before'], a: 0,
  e: `The average number of times a garment is worn "has fallen by more than a third in fifteen years".` },
{ t: 'Attitude', d: 3, w: 'lbe1', q: `The critics mentioned in the last paragraph would most likely agree that ...`,
  o: ['conscious collections are the best solution', 'the main problem is the volume of clothing produced', 'recycled materials are harmful', 'brands should stop advertising', 'consumers should only buy jeans'], a: 1,
  e: `"Real change ... requires producing fewer clothes, not just greener ones."` },
{ t: 'Vocabulary', d: 2, w: 'lbe1', q: `The word "garments" in paragraph 2 is closest in meaning to ...`,
  o: ['fabrics', 'pieces of clothing', 'factories', 'colors', 'prices'], a: 1,
  e: `"Cheap garments are designed to be worn" refers to items of clothing.` },

{ t: 'Main idea', d: 2, w: 'lbe2', q: `The passage mainly argues that ...`,
  o: ['children always learn languages better than adults', 'adults can learn languages effectively if they get enough meaningful exposure', 'pronunciation is the most important skill', 'evening classes are a waste of time', 'grammar should not be taught to adults'], a: 1,
  e: `The text explains adults lack time and exposure, not ability, and ends with an encouraging message.` },
{ t: 'Detail', d: 2, w: 'lbe2', q: `According to the passage, in what area do children who start early usually have an advantage?`,
  o: ['Grammar', 'Vocabulary', 'Reading', 'Accent', 'Learning strategies'], a: 3,
  e: `"Children who start early usually achieve a more native-like accent."` },
{ t: 'Inference', d: 3, w: 'lbe2', q: `Which of the following situations best supports the author's argument in paragraph 2?`,
  o: ['An adult who studies three hours a week makes slow progress.', 'An adult who moves abroad and uses the language at work every day becomes fluent within a few years.', 'A child forgets a language after moving back home.', 'A teenager memorizes many grammar rules.', 'A child speaks with a perfect accent.'], a: 1,
  e: `The author claims the gap narrows when adults get similar meaningful practice. Daily use at work matches this condition.` },
{ t: 'Purpose', d: 2, w: 'lbe2', q: `What is the purpose of the last paragraph?`,
  o: ['To criticize adult learners', 'To give practical advice and encouragement to adult learners', 'To describe research methods', 'To compare children and teenagers', 'To promote a specific podcast'], a: 1,
  e: `It gives tips (podcasts, conversation groups) and says effective communication is within reach.` },
{ t: 'Comparing statements', d: 3, k: 'bs', w: 'lbe2', q: `Decide whether each statement is True or False according to the passage.`,
  st: ['Adults may learn vocabulary faster than young children at the beginning.', 'The author believes adults can never achieve good pronunciation.', 'Amount of exposure is a key difference between child and adult learners.', 'The author suggests adults should avoid reading in the target language.'],
  a: [true, false, true, false],
  e: `(1) Stated in paragraph 1. (2) The author says perfect pronunciation "may be difficult", not impossible. (3) Paragraph 2. (4) Reading is mentioned as an adult advantage.` },

{ t: 'Purpose', d: 1, w: 'lbe3', q: `What is the main purpose of the notice?`,
  o: ['To announce new library books', 'To inform users about the library closure and temporary arrangements', 'To invite students to a party', 'To ask students to return all books immediately', 'To advertise the computer lab'], a: 1,
  e: `It informs about the renovation period and arrangements during the closure.` },
{ t: 'Detail', d: 2, w: 'lbe3', q: `A student's book is due on 10 June. When must the book be returned?`,
  o: ['10 June', '3 June', '28 June', '5 July', 'Immediately'], a: 3,
  e: `All due dates within 3–28 June are extended automatically to 5 July.` },
{ t: 'Vocabulary', d: 1, w: 'lbe3', q: `The word "extended" in paragraph 2 is closest in meaning to ...`,
  o: ['cancelled', 'shortened', 'prolonged', 'checked', 'charged'], a: 2,
  e: `Due dates are moved later, so "extended" means prolonged.` },
{ t: 'Inference', d: 3, w: 'lbe3', q: `A student needs a specific book on Thursday, 13 June, for a final project. Based on the notice, what is the latest day the student should submit the request?`,
  o: ['Monday, 10 June', 'Tuesday, 11 June', 'Wednesday, 12 June', 'Thursday, 13 June', 'Friday, 14 June'], a: 1,
  e: `Requests must be made at least two working days in advance. Two working days before Thursday is Tuesday.` },
{ t: 'Detail', d: 2, w: 'lbe3', q: `Which facility will NOT be available during the renovation?`,
  o: ['The temporary reading room', 'Book requests through the website', 'Group study rooms', 'Delivery of requested books', 'Borrowed books at home'], a: 2,
  e: `The computer lab and group study rooms will not be available.` },

{ t: 'Comparing texts', d: 2, w: 'lbe4', q: `What is the main difference between Text 1 and Text 2?`,
  o: ['Text 1 supports homework apps; Text 2 opposes them.', 'Text 1 reports concern and bans; Text 2 argues for redesigning homework instead of banning.', 'Both texts recommend banning the apps.', 'Text 1 is about teachers; Text 2 is about parents.', 'Text 2 says the apps are always harmful.'], a: 1,
  e: `Text 1 describes teachers' worries and school bans. Text 2 says bans won't work and suggests changing homework types.` },
{ t: 'Detail', d: 2, w: 'lbe4', q: `According to Text 1, what did the survey of teachers find?`,
  o: ['Test scores increased more than homework quality.', 'Homework quality rose, but test scores did not.', 'Most teachers use the apps.', 'Students stopped doing homework.', 'Schools encouraged the apps.'], a: 1,
  e: `"The quality of homework had increased while test scores had not."` },
{ t: 'Inference', d: 3, w: 'lbe4', q: `The writer of Text 2 would most likely agree with which statement?`,
  o: ['Homework should be abolished.', 'Assignments that require explanation make answer-only apps less useful.', 'Students should not own phones.', 'Apps always give wrong answers.', 'Teachers should solve homework for students.'], a: 1,
  e: `Text 2 suggests homework that asks students to explain reasoning, which reduces the usefulness of answer-only apps.` },
{ t: 'Vocabulary', d: 2, w: 'lbe4', q: `The phrase "stuck" in Text 2 most likely means ...`,
  o: ['glued to a surface', 'unable to continue solving a problem', 'very bored', 'late for school', 'punished by a teacher'], a: 1,
  e: `"Students who are stuck and have no one to ask" are unable to continue the problem.` },
{ t: 'Comparing texts', d: 3, k: 'bs', w: 'lbe4', q: `Decide whether each statement is True or False according to the texts.`,
  st: ['Both texts acknowledge that students may use the apps to get answers without understanding.', 'Text 2 claims that bans on school devices are easy to get around.', 'Text 1 says that test scores fell sharply.', 'Text 2 sees some educational value in step-by-step explanations.'],
  a: [true, true, false, true],
  e: `(1) Text 1 says so directly; Text 2 implies it by proposing homework that answer-only apps cannot do. (2) "Students can easily use them on their own phones." (3) Scores "had not" increased; no sharp fall is mentioned. (4) Stated in the last sentence.` }
];
}
{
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
}
})();
