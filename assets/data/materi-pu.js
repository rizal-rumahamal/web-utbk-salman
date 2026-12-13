/* Materi Penalaran Umum (PU) — kisi-kisi SNBT: penalaran induktif, deduktif, dan kuantitatif */
MATERI.PU = {
intro: `<p>Penalaran Umum menguji kemampuan berpikir logis: menarik simpulan dari informasi, menilai kuat-lemahnya argumen, dan memecahkan masalah kuantitatif sederhana. Mulai UTBK 2026, PU dibagi rata menjadi <b>10 soal penalaran induktif, 10 soal penalaran deduktif, dan 10 soal penalaran kuantitatif</b> dalam 30 menit (± 1 menit per soal).</p>
<div class="box tip"><b>Kunci sukses PU:</b> jawab hanya berdasarkan informasi di soal, bukan pengetahuan umum. Perhatikan kata kunci seperti <i>semua, sebagian, pasti, mungkin, paling, kecuali</i>.</div>`,
topik: [
{ id: 'induktif', judul: 'Penalaran induktif: generalisasi, analogi, sebab-akibat', ring: 'Menarik simpulan umum dari fakta khusus dan menilai seberapa kuat simpulan itu.',
html: `<h3>Apa itu penalaran induktif?</h3>
<p>Penalaran induktif bergerak dari <b>fakta-fakta khusus</b> menuju <b>simpulan umum</b>. Berbeda dengan deduktif, simpulan induktif tidak pernah 100% pasti; yang dinilai adalah <b>seberapa kuat</b> simpulan didukung data.</p>
<h4>1. Generalisasi</h4>
<p>Menyimpulkan sifat sebuah kelompok dari sampel. Generalisasi kuat bila sampel <b>cukup banyak</b>, <b>beragam/representatif</b>, dan tidak ada pengecualian penting.</p>
<div class="box">Contoh: 5 dari 5 siswa yang ikut bimbel X naik nilainya → "Bimbel X meningkatkan nilai". Simpulan ini <b>lemah</b> karena sampel kecil dan tidak ada kelompok pembanding.</div>
<h4>2. Analogi</h4>
<p>Menyimpulkan bahwa dua hal yang mirip dalam beberapa aspek juga mirip dalam aspek lain. Analogi kuat bila kemiripannya <b>relevan</b> dengan simpulan.</p>
<h4>3. Hubungan sebab-akibat (kausal)</h4>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Sebab → akibat</b></td><td>dari peristiwa diperkirakan dampaknya.</td></tr>
<tr><td><b>Akibat → sebab</b></td><td>dari kejadian dicari penyebab yang paling mungkin.</td></tr>
<tr><td><b>Akibat → akibat</b></td><td>dua akibat dari sebab yang sama.</td></tr></table></div>
<div class="box warn"><b>Jebakan korelasi:</b> dua hal yang terjadi bersamaan belum tentu sebab-akibat. Penjualan es krim dan kasus tenggelam sama-sama naik saat musim panas; penyebabnya cuaca, bukan es krim.</div>
<h3>Kualitas simpulan dalam soal UTBK</h3>
<div class="tw"><table class="t"><tr><th>Pilihan</th><th>Artinya</th></tr>
<tr><td>Pasti benar</td><td>Simpulan wajib benar menurut informasi (biasanya karena hubungan logis yang tegas).</td></tr>
<tr><td>Mungkin benar</td><td>Simpulan konsisten dengan informasi, tetapi bisa juga salah.</td></tr>
<tr><td>Pasti salah</td><td>Simpulan bertentangan dengan informasi.</td></tr>
<tr><td>Tidak relevan</td><td>Simpulan membahas hal di luar informasi.</td></tr>
<tr><td>Tidak dapat dinilai</td><td>Informasi kurang untuk menilai.</td></tr></table></div>
<h3>Strategi</h3>
<ol><li>Tandai <b>klaim</b> (simpulan) dan <b>bukti</b> (premis).</li><li>Tanyakan: apakah bukti menjamin klaim, atau hanya mendukung?</li><li>Hindari pilihan yang memakai kata mutlak (<i>selalu, semua, pasti</i>) bila teks hanya menyebut <i>dapat, berisiko, cenderung</i>.</li></ol>`,
contoh: [
{ d: 2, q: `Dalam survei terhadap 2.000 pelajar dari 34 provinsi, pelajar yang tidur minimal 8 jam per malam rata-rata memiliki nilai ujian 12 poin lebih tinggi daripada yang tidur kurang dari 6 jam.
Simpulan: "Tidur cukup menyebabkan nilai ujian lebih tinggi."
Pernyataan yang paling MEMPERLEMAH simpulan tersebut adalah ...`,
  o: ['Survei dilakukan pada pelajar SMA dan SMK.', 'Pelajar yang tidur lebih lama umumnya memiliki jadwal belajar yang lebih teratur.', 'Rata-rata nilai ujian nasional meningkat setiap tahun.', 'Sebagian pelajar tidur siang selama 1 jam.', 'Tidur cukup dianjurkan oleh dokter.'], a: 1,
  e: `Simpulan menyatakan hubungan sebab-akibat dari data korelasi. Jika pelajar yang tidur lama juga belajar lebih teratur, maka nilai tinggi bisa disebabkan oleh keteraturan belajar (faktor ketiga), bukan tidurnya. Ini melemahkan klaim kausal.` },
{ d: 1, q: `Setiap kali Pak Darto menyemprotkan pupuk cair X pada tanaman cabainya, panen meningkat. Pak Darto sudah melakukannya pada 6 musim tanam berturut-turut. Simpulan: "Pupuk cair X meningkatkan panen cabai Pak Darto."
Kualitas simpulan tersebut adalah ...`,
  o: ['Pasti benar', 'Mungkin benar', 'Pasti salah', 'Tidak relevan', 'Tidak dapat dinilai'], a: 1,
  e: `Data induktif (6 musim) mendukung simpulan, tetapi tidak menjamin; bisa saja cuaca enam musim itu memang baik. Simpulan mungkin benar.` }
],
latihan: [
{ d: 2, q: `Kota P memasang 500 lampu jalan baru di kawasan rawan. Dalam enam bulan, laporan kejahatan di kawasan itu turun 30%. Wali kota menyimpulkan lampu jalan menurunkan kejahatan.
Informasi mana yang paling MEMPERKUAT simpulan wali kota?`,
  o: ['Jumlah polisi patroli di kawasan itu tidak berubah selama enam bulan tersebut.', 'Penduduk kawasan itu bertambah 5%.', 'Lampu jalan baru memakai teknologi LED.', 'Kejahatan di kota tetangga juga turun 30%.', 'Sebagian warga merasa lampu terlalu terang.'], a: 0,
  e: `Untuk memperkuat klaim sebab-akibat, kita singkirkan penyebab lain. Jika patroli polisi tidak berubah, penurunan kejahatan lebih mungkin karena lampu. Jika kota tetangga (tanpa lampu baru) juga turun 30%, klaim justru melemah.` },
{ d: 2, q: `Sekolah A, B, dan C sama-sama menerapkan kelas pagi pukul 06.30 dan sama-sama mencatat angka keterlambatan tinggi. Sekolah D akan menerapkan kelas pagi pukul 06.30. Simpulan: angka keterlambatan di sekolah D kemungkinan akan tinggi.
Simpulan ini paling LEMAH jika ...`,
  o: ['Sekolah D berada di kota yang sama dengan sekolah A.', 'Sebagian besar siswa sekolah D tinggal di asrama di dalam kompleks sekolah.', 'Sekolah D memiliki jumlah siswa yang sama dengan sekolah B.', 'Sekolah A, B, dan C adalah sekolah negeri.', 'Kelas pagi sekolah D dimulai dengan upacara.'], a: 1,
  e: `Ini analogi. Analogi melemah bila ada perbedaan relevan. Siswa yang tinggal di asrama dalam kompleks hampir tidak punya masalah perjalanan, padahal perjalanan adalah penyebab utama keterlambatan di sekolah A–C.` },
{ d: 1, q: `Hasil pengamatan: setiap tanaman tomat di kebun yang disiram air sabun mengalami daun menguning dalam tiga hari, sedangkan yang disiram air biasa tetap hijau. Simpulan yang PALING MUNGKIN adalah ...`,
  o: ['Semua tanaman akan mati bila disiram air sabun.', 'Air sabun dapat menyebabkan daun tomat menguning.', 'Air biasa membuat tanaman tumbuh lebih cepat.', 'Daun menguning selalu disebabkan oleh sabun.', 'Tomat tidak membutuhkan air.'], a: 1,
  e: `Ada kelompok pembanding (air biasa), jadi simpulan sebab-akibat terbatas pada tomat paling didukung. Pilihan lain menggeneralisasi berlebihan (semua tanaman, selalu).` },
{ d: 3, q: `Peneliti menemukan bahwa kota-kota dengan lebih banyak toko buku memiliki tingkat literasi lebih tinggi. Peneliti menyimpulkan bahwa membuka toko buku akan meningkatkan literasi.
Manakah yang merupakan ASUMSI yang diperlukan agar simpulan itu sah?`,
  o: ['Toko buku hanya menjual buku pelajaran.', 'Tingkat literasi yang tinggi bukanlah penyebab banyaknya toko buku di kota tersebut.', 'Semua penduduk kota membeli buku.', 'Perpustakaan lebih efektif daripada toko buku.', 'Harga buku di semua kota sama.'], a: 1,
  e: `Korelasi bisa terbalik: masyarakat yang sudah literat membuat toko buku laku sehingga jumlahnya banyak. Agar simpulan "toko buku → literasi" sah, harus diasumsikan arah sebab-akibatnya tidak terbalik.` },
{ d: 2, q: `Data: 80% peserta kursus menulis daring X lulus uji kompetensi, sedangkan rata-rata nasional 55%. Iklan kursus menyatakan, "Kursus X membuat Anda lulus uji kompetensi."
Pertanyaan mana yang PALING PERLU dijawab untuk menilai klaim iklan tersebut?`,
  o: ['Berapa harga kursus X?', 'Apakah peserta kursus X sudah memiliki kemampuan menulis lebih tinggi sebelum mengikuti kursus?', 'Berapa jam durasi kursus X?', 'Siapa pendiri kursus X?', 'Apakah kursus X tersedia di semua provinsi?'], a: 1,
  e: `Jika peserta kursus X memang sudah unggul sejak awal (bias seleksi), angka 80% tidak membuktikan efek kursus. Ini pertanyaan kunci untuk menilai hubungan sebab-akibat.` }
] },

{ id: 'argumen', judul: 'Memperkuat, memperlemah, dan asumsi', ring: 'Mengidentifikasi premis tersembunyi dan informasi yang mengubah kekuatan argumen.',
html: `<h3>Struktur argumen</h3>
<p>Argumen = <b>premis</b> (alasan/bukti) + <b>simpulan</b> (klaim). Soal PU sering meminta Anda mencari pernyataan yang <b>memperkuat</b>, <b>memperlemah</b>, atau menjadi <b>asumsi</b> argumen.</p>
<div class="tw"><table class="t"><tr><th>Jenis soal</th><th>Cari pernyataan yang…</th></tr>
<tr><td>Memperkuat</td><td>menambah bukti, menutup celah, atau menyingkirkan penjelasan lain</td></tr>
<tr><td>Memperlemah</td><td>memberi penyebab lain, contoh tandingan, atau menunjukkan bukti tidak representatif</td></tr>
<tr><td>Asumsi</td><td>tidak tertulis tetapi <b>harus benar</b> agar simpulan masuk akal</td></tr>
<tr><td>Tidak relevan</td><td>tidak menyentuh hubungan premis–simpulan</td></tr></table></div>
<h4>Teknik negasi untuk asumsi</h4>
<p>Negasikan pilihan jawaban. Jika setelah dinegasikan argumen <b>runtuh</b>, itulah asumsinya.</p>
<div class="box">Argumen: "Jalan tol baru akan mengurangi kemacetan di kota, karena banyak kendaraan bisa melewati tol." Asumsi: <i>pengendara memang mau memakai jalan tol</i>. Negasinya ("pengendara tidak mau memakai tol") membuat argumen runtuh.</div>
<h4>Ciri pilihan yang menjebak</h4>
<div class="tw"><table class="t kv"><tr><th>Jebakan</th><th>Ciri</th></tr>
<tr><td><b>Tidak relevan</b></td><td>topiknya sama, tetapi tidak menyentuh <b>hubungan</b> premis–simpulan</td></tr>
<tr><td><b>Terlalu ekstrem</b></td><td>memakai "satu-satunya", "semua"</td></tr>
<tr><td><b>Mengulang premis</b></td><td>padahal yang ditanya informasi baru</td></tr></table></div>
<div class="box tip">Soal "pernyataan nomor berapa yang memperlemah" (format (1)–(5)): nilai tiap nomor satu per satu dengan tanda +, −, atau 0 sebelum melihat pilihan.</div>`,
contoh: [
{ d: 2, q: `Kepala dinas menyatakan bahwa program sarapan gratis di sekolah dasar meningkatkan konsentrasi siswa, karena setelah program berjalan nilai rata-rata ujian harian naik.
Pernyataan yang PALING MEMPERLEMAH pernyataan kepala dinas adalah ...`,
  o: ['Menu sarapan disusun oleh ahli gizi.', 'Pada periode yang sama, sekolah-sekolah itu mengganti soal ujian harian menjadi lebih mudah.', 'Siswa menyukai menu sarapan yang disediakan.', 'Program serupa berhasil di negara lain.', 'Anggaran program sarapan cukup besar.'], a: 1,
  e: `Soal ujian yang lebih mudah adalah penjelasan lain atas kenaikan nilai, sehingga kaitan antara sarapan dan konsentrasi menjadi lemah.` },
{ d: 3, q: `"Karena tingkat pengangguran lulusan SMK di Kabupaten R tinggi, pemerintah kabupaten sebaiknya menambah jumlah SMK agar lebih banyak lulusan siap kerja."
Asumsi yang mendasari argumen tersebut adalah ...`,
  o: ['Lulusan SMA di Kabupaten R juga banyak yang menganggur.', 'Penambahan SMK akan diikuti tersedianya lapangan kerja yang sesuai bagi lulusannya.', 'SMK di Kabupaten R memiliki guru yang kurang.', 'Biaya pendidikan SMK lebih murah.', 'Lulusan SMK lebih terampil daripada lulusan SMA.'], a: 1,
  e: `Argumen ini janggal: pengangguran lulusan SMK tinggi, tetapi solusinya menambah SMK. Argumen hanya masuk akal bila diasumsikan lulusan tambahan itu akan terserap lapangan kerja. Jika dinegasikan (lapangan kerja tidak tersedia), argumen runtuh.` }
],
latihan: [
{ d: 2, q: `Sebuah aplikasi belajar mengklaim, "Pengguna yang belajar 30 menit sehari di aplikasi kami meningkatkan skor UTBK rata-rata 80 poin."
Pernyataan yang MEMPERLEMAH klaim tersebut adalah ...`,
  o: ['Aplikasi memiliki lebih dari satu juta pengguna.', 'Pengguna yang konsisten belajar 30 menit sehari juga rata-rata mengikuti bimbel tatap muka.', 'Skor UTBK dihitung dengan IRT.', 'Aplikasi menyediakan video pembelajaran.', 'Sebagian pengguna belajar lebih dari 30 menit.'], a: 1,
  e: `Bimbel tatap muka adalah penyebab alternatif kenaikan skor. Pilihan lain tidak menyentuh hubungan aplikasi → skor.` },
{ d: 2, q: `Argumen: "Perpustakaan desa perlu buka hingga malam karena banyak warga baru pulang kerja setelah pukul 17.00."
Pernyataan berikut yang merupakan ASUMSI argumen adalah ...`,
  o: ['Perpustakaan desa memiliki koleksi buku yang lengkap.', 'Warga yang pulang kerja setelah pukul 17.00 ingin dan sempat mengunjungi perpustakaan.', 'Semua warga desa bekerja di kota.', 'Biaya listrik perpustakaan murah.', 'Perpustakaan kota juga buka hingga malam.'], a: 1,
  e: `Negasikan: jika warga tersebut tidak ingin atau tidak sempat datang, alasan membuka perpustakaan hingga malam hilang. Itulah asumsinya.` },
{ d: 3, q: `Peneliti: "Wilayah dengan lebih banyak ruang terbuka hijau (RTH) memiliki angka gangguan pernapasan lebih rendah. Jadi, menambah RTH akan menurunkan gangguan pernapasan."
Perhatikan pernyataan berikut.
(1) Wilayah dengan banyak RTH umumnya juga jauh dari kawasan industri.
(2) Tanaman di RTH menyerap sebagian polutan udara.
(3) Penduduk wilayah ber-RTH luas rata-rata berpenghasilan lebih tinggi dan lebih sering memeriksakan kesehatan.
(4) Di kota yang menambah RTH 20%, kasus gangguan pernapasan turun dalam dua tahun, sementara faktor lain tetap.
Pernyataan yang MEMPERLEMAH argumen peneliti adalah ...`,
  o: ['(1) dan (2)', '(1) dan (3)', '(2) dan (4)', '(3) dan (4)', '(1), (3), dan (4)'], a: 1,
  e: `(1) dan (3) memberi penyebab lain (jauh dari industri, penghasilan dan akses kesehatan) sehingga melemahkan. (2) memberi mekanisme, dan (4) memberi bukti eksperimen alami; keduanya memperkuat.` },
{ d: 2, q: `Seorang pengamat menyatakan bahwa kenaikan tarif ojek daring akan menurunkan jumlah pengguna ojek daring. Data mana yang paling MEMPERKUAT pernyataan itu?`,
  o: ['Tarif ojek pangkalan juga naik.', 'Survei menunjukkan 65% pengguna akan beralih ke angkutan umum bila tarif naik lebih dari 10%.', 'Jumlah pengemudi ojek daring bertambah.', 'Ojek daring populer di kalangan mahasiswa.', 'Pemerintah mengatur tarif batas atas.'], a: 1,
  e: `Survei niat beralih bila tarif naik langsung mendukung klaim penurunan pengguna.` },
{ d: 2, q: `"Banyak siswa gagal di soal penalaran matematika karena kurang memahami konsep pecahan. Oleh karena itu, sekolah perlu menambah jam pelajaran pecahan."
Pernyataan yang TIDAK RELEVAN terhadap argumen tersebut adalah ...`,
  o: ['Siswa yang menguasai pecahan rata-rata lebih baik dalam soal penalaran matematika.', 'Penambahan jam pelajaran tidak terbukti meningkatkan pemahaman pecahan.', 'Sekolah memiliki lapangan olahraga yang luas.', 'Sebagian besar soal penalaran matematika memuat perhitungan pecahan.', 'Guru matematika di sekolah itu kesulitan mengajarkan pecahan.'], a: 2,
  e: `Lapangan olahraga tidak berhubungan dengan pecahan, penalaran matematika, atau jam pelajaran. Pilihan lain memperkuat atau memperlemah argumen.` }
] },

{ id: 'logika', judul: 'Logika proposisi: implikasi, negasi, dan penarikan simpulan', ring: 'Modus ponens, modus tollens, silogisme, ekuivalensi, dan negasi pernyataan majemuk.',
html: `<h3>Pernyataan majemuk</h3>
<div class="tw"><table class="t"><tr><th>Bentuk</th><th>Simbol</th><th>Bernilai benar jika</th></tr>
<tr><td>Konjungsi (dan)</td><td>$p \\wedge q$</td><td>keduanya benar</td></tr>
<tr><td>Disjungsi (atau)</td><td>$p \\vee q$</td><td>minimal satu benar</td></tr>
<tr><td>Implikasi (jika…maka)</td><td>$p \\Rightarrow q$</td><td>salah hanya jika $p$ benar dan $q$ salah</td></tr>
<tr><td>Biimplikasi (jika dan hanya jika)</td><td>$p \\Leftrightarrow q$</td><td>nilai $p$ dan $q$ sama</td></tr></table></div>
<h3>Ekuivalensi penting</h3>
<div class="tw"><table class="t kv"><tr><th>Ekuivalensi</th><th>Nama</th></tr>
<tr><td><b>$p \\Rightarrow q \\equiv \\sim q \\Rightarrow \\sim p$</b></td><td>Kontraposisi</td></tr>
<tr><td><b>$p \\Rightarrow q \\equiv \\sim p \\vee q$</b></td><td>Implikasi ke disjungsi</td></tr>
<tr><td><b>$\\sim(p \\wedge q) \\equiv \\sim p \\vee \\sim q$</b></td><td>De Morgan</td></tr>
<tr><td><b>$\\sim(p \\vee q) \\equiv \\sim p \\wedge \\sim q$</b></td><td>De Morgan</td></tr>
<tr><td><b>$\\sim(p \\Rightarrow q) \\equiv p \\wedge \\sim q$</b></td><td>Ingkaran implikasi</td></tr></table></div>
<div class="box warn">Konvers ($q \\Rightarrow p$) dan invers ($\\sim p \\Rightarrow \\sim q$) <b>tidak</b> setara dengan implikasi awal. Ini jebakan paling sering.</div>
<h3>Pola penarikan simpulan</h3>
<div class="tw"><table class="t"><tr><th>Nama</th><th>Premis</th><th>Simpulan</th></tr>
<tr><td>Modus ponens</td><td>$p \\Rightarrow q$; $p$</td><td>$q$</td></tr>
<tr><td>Modus tollens</td><td>$p \\Rightarrow q$; $\\sim q$</td><td>$\\sim p$</td></tr>
<tr><td>Silogisme</td><td>$p \\Rightarrow q$; $q \\Rightarrow r$</td><td>$p \\Rightarrow r$</td></tr>
<tr><td>Silogisme disjungtif</td><td>$p \\vee q$; $\\sim p$</td><td>$q$</td></tr></table></div>
<h4>Trik merantai premis</h4>
<p>Ubah semua premis ke bentuk implikasi (pakai $\\sim p \\vee q \\equiv p \\Rightarrow q$ dan kontraposisi), lalu sambungkan ujung ke pangkal. Hasil akhir boleh ditulis ulang sebagai disjungsi.</p>
<div class="box">Premis: (1) Jika hujan, jalan licin. (2) Jalan tidak licin atau banyak kecelakaan. → (2) setara "jalan licin ⇒ banyak kecelakaan". Simpulan: jika hujan, banyak kecelakaan ≡ tidak hujan atau banyak kecelakaan.</div>`,
contoh: [
{ d: 2, q: `Premis 1: Jika Dina lolos SNBT, ia kuliah di Bandung.
Premis 2: Jika Dina kuliah di Bandung, ia tinggal di asrama.
Premis 3: Dina tidak tinggal di asrama.
Simpulan yang sah adalah ...`,
  o: ['Dina kuliah di Bandung.', 'Dina tidak lolos SNBT.', 'Dina lolos SNBT tetapi tidak kuliah di Bandung.', 'Dina tinggal di Bandung.', 'Dina lolos SNBT.'], a: 1,
  e: `Silogisme: lolos ⇒ asrama. Modus tollens dengan "tidak tinggal di asrama": Dina tidak lolos SNBT.` },
{ d: 3, q: `Negasi dari pernyataan "Jika harga naik, maka semua pedagang untung" adalah ...`,
  o: ['Jika harga tidak naik, maka semua pedagang rugi.', 'Harga naik dan ada pedagang yang tidak untung.', 'Harga tidak naik atau semua pedagang untung.', 'Harga naik dan semua pedagang tidak untung.', 'Jika ada pedagang yang tidak untung, maka harga tidak naik.'], a: 1,
  e: `$\\sim(p \\Rightarrow q) \\equiv p \\wedge \\sim q$. Negasi "semua pedagang untung" adalah "ada (beberapa) pedagang yang tidak untung". Jadi: harga naik dan ada pedagang yang tidak untung.` }
],
latihan: [
{ d: 1, q: `Pernyataan yang setara dengan "Jika siswa rajin berlatih, maka nilainya meningkat" adalah ...`,
  o: ['Jika nilai siswa meningkat, maka ia rajin berlatih.', 'Jika siswa tidak rajin berlatih, maka nilainya tidak meningkat.', 'Jika nilai siswa tidak meningkat, maka ia tidak rajin berlatih.', 'Siswa rajin berlatih dan nilainya meningkat.', 'Siswa rajin berlatih atau nilainya tidak meningkat.'], a: 2,
  e: `Kontraposisi: $\\sim q \\Rightarrow \\sim p$. Pilihan pertama adalah konvers dan pilihan kedua invers; keduanya tidak setara.` },
{ d: 2, q: `Premis 1: Toko buka atau Rani pulang.
Premis 2: Jika Rani pulang, ia memasak.
Premis 3: Rani tidak memasak.
Simpulan yang sah adalah ...`,
  o: ['Rani pulang.', 'Toko tidak buka.', 'Toko buka.', 'Rani memasak di toko.', 'Toko buka dan Rani pulang.'], a: 2,
  e: `Dari P2 dan P3 (modus tollens): Rani tidak pulang. Dari P1 (silogisme disjungtif): toko buka.` },
{ d: 3, q: `Diketahui:
• Jika A lulus, B tidak lulus.
• B lulus atau C lulus.
• Jika C lulus, D tidak lulus.
Jika D lulus, simpulan yang pasti benar adalah ...`,
  o: ['A lulus.', 'B tidak lulus.', 'A tidak lulus.', 'C lulus.', 'A dan B lulus.'], a: 2,
  e: `D lulus ⇒ C tidak lulus (kontraposisi premis 3). Dari premis 2: B lulus. Premis 1 setara "B lulus ⇒ A tidak lulus", jadi A tidak lulus.` },
{ d: 2, q: `Negasi dari "Semua peserta membawa kartu ujian dan alat tulis" adalah ...`,
  o: ['Semua peserta tidak membawa kartu ujian dan alat tulis.', 'Ada peserta yang tidak membawa kartu ujian atau tidak membawa alat tulis.', 'Ada peserta yang tidak membawa kartu ujian dan tidak membawa alat tulis.', 'Tidak ada peserta yang membawa kartu ujian.', 'Semua peserta membawa kartu ujian atau alat tulis.'], a: 1,
  e: `~(∀x: p ∧ q) ≡ ∃x: ~p ∨ ~q. "Semua" berubah menjadi "ada", dan "dan" berubah menjadi "atau" (De Morgan).` },
{ d: 3, k: 'bs', q: `Premis: "Jika lomba dibuka, maka panitia menyiapkan hadiah." dan "Panitia tidak menyiapkan hadiah atau sponsor hadir."
Tentukan apakah setiap pernyataan berikut merupakan simpulan yang SAH (Benar) atau TIDAK SAH (Salah).`,
  st: ['Jika lomba dibuka, maka sponsor hadir.', 'Lomba tidak dibuka atau sponsor hadir.', 'Jika sponsor hadir, maka lomba dibuka.', 'Jika sponsor tidak hadir, maka lomba tidak dibuka.'], a: [true, true, false, true],
  e: `Premis 2 setara "hadiah ⇒ sponsor". Rantai: lomba ⇒ hadiah ⇒ sponsor, jadi lomba ⇒ sponsor.
(1) sah; (2) setara dengan (1); (3) konvers, tidak sah; (4) kontraposisi, sah.` }
] },

{ id: 'silogisme', judul: 'Kuantor dan silogisme kategoris', ring: 'Pernyataan "semua", "sebagian", "tidak ada", dan simpulan yang sah darinya.',
html: `<h3>Empat bentuk pernyataan kategoris</h3>
<div class="tw"><table class="t"><tr><th>Bentuk</th><th>Contoh</th><th>Negasi</th></tr>
<tr><td>Semua A adalah B</td><td>Semua siswa memakai seragam</td><td>Ada A yang bukan B</td></tr>
<tr><td>Tidak ada A yang B</td><td>Tidak ada siswa yang terlambat</td><td>Ada A yang B</td></tr>
<tr><td>Sebagian A adalah B</td><td>Sebagian siswa ikut lomba</td><td>Tidak ada A yang B</td></tr>
<tr><td>Sebagian A bukan B</td><td>Sebagian siswa tidak ikut lomba</td><td>Semua A adalah B</td></tr></table></div>
<h3>Aturan silogisme</h3>
<div class="tw"><table class="t kv"><tr><th>Premis</th><th>Simpulan</th></tr>
<tr><td><b>Semua A adalah B + semua B adalah C</b></td><td>semua A adalah C</td></tr>
<tr><td><b>Semua A adalah B + sebagian C adalah A</b></td><td>sebagian C adalah B</td></tr>
<tr><td><b>Semua A adalah B + tidak ada B yang C</b></td><td>tidak ada A yang C</td></tr>
<tr><td><b>Dua premis "sebagian"</b></td><td>tidak ada simpulan pasti</td></tr>
<tr><td><b>Ada premis negatif</b></td><td>simpulan juga negatif</td></tr></table></div>
<div class="box warn"><b>Jebakan konversi:</b> "Semua A adalah B" tidak berarti "semua B adalah A". Contoh: semua dokter lulusan kedokteran, tetapi tidak semua lulusan kedokteran menjadi dokter praktik.</div>
<h4>Pakai diagram Venn</h4>
<p>Gambar lingkaran untuk setiap kelompok. Simpulan yang <b>pasti</b> benar harus berlaku di <b>semua</b> kemungkinan gambar. Jika ada satu gambar yang membuatnya salah, simpulan itu hanya "mungkin".</p>`,
contoh: [
{ d: 2, q: `Semua atlet di klub X berlatih setiap pagi. Sebagian siswa SMA Y adalah atlet di klub X.
Simpulan yang pasti benar adalah ...`,
  o: ['Semua siswa SMA Y berlatih setiap pagi.', 'Sebagian siswa SMA Y berlatih setiap pagi.', 'Semua yang berlatih setiap pagi adalah atlet klub X.', 'Sebagian atlet klub X bukan siswa SMA Y.', 'Tidak ada siswa SMA Y yang berlatih setiap pagi.'], a: 1,
  e: `Siswa SMA Y yang menjadi atlet klub X pasti berlatih setiap pagi, jadi sebagian siswa SMA Y berlatih setiap pagi. Pilihan "sebagian atlet bukan siswa SMA Y" hanya mungkin, karena bisa saja semua atlet klub X adalah siswa SMA Y.` },
{ d: 3, q: `Tidak ada peserta seleksi yang berusia di atas 21 tahun. Semua anggota tim inti adalah peserta seleksi. Sebagian anggota tim inti berasal dari Medan.
Simpulan yang pasti benar adalah ...`,
  o: ['Sebagian orang Medan berusia di atas 21 tahun.', 'Sebagian orang dari Medan berusia tidak lebih dari 21 tahun.', 'Semua peserta seleksi adalah anggota tim inti.', 'Semua orang Medan adalah peserta seleksi.', 'Tidak ada anggota tim inti yang berasal dari Medan.'], a: 1,
  e: `Anggota tim inti ⊂ peserta seleksi ⊂ usia ≤ 21. Anggota tim inti dari Medan berusia ≤ 21, sehingga sebagian orang Medan berusia tidak lebih dari 21 tahun.` }
],
latihan: [
{ d: 1, q: `Semua mahasiswa baru wajib mengikuti orientasi. Raka tidak mengikuti orientasi.
Simpulan yang tepat adalah ...`,
  o: ['Raka mahasiswa baru.', 'Raka bukan mahasiswa baru.', 'Raka mahasiswa lama yang malas.', 'Raka mungkin mahasiswa baru.', 'Tidak dapat disimpulkan.'], a: 1,
  e: `Semua mahasiswa baru ⊂ ikut orientasi. Raka di luar himpunan "ikut orientasi", jadi Raka bukan mahasiswa baru (modus tollens).` },
{ d: 2, q: `Sebagian pegawai kantor P bekerja dari rumah. Semua yang bekerja dari rumah mendapat tunjangan internet.
Pernyataan yang PASTI BENAR adalah ...`,
  o: ['Semua pegawai kantor P mendapat tunjangan internet.', 'Sebagian pegawai kantor P mendapat tunjangan internet.', 'Sebagian pegawai kantor P tidak mendapat tunjangan internet.', 'Semua yang mendapat tunjangan internet adalah pegawai kantor P.', 'Tidak ada pegawai kantor P yang bekerja di kantor.'], a: 1,
  e: `Pegawai yang bekerja dari rumah pasti mendapat tunjangan, jadi sebagian pegawai mendapat tunjangan. "Sebagian tidak mendapat" hanya mungkin, karena pegawai di kantor bisa saja juga mendapat tunjangan.` },
{ d: 2, q: `Sebagian buku di rak A berbahasa Inggris. Sebagian buku berbahasa Inggris adalah novel.
Simpulan yang PASTI BENAR adalah ...`,
  o: ['Sebagian buku di rak A adalah novel.', 'Semua novel berbahasa Inggris.', 'Tidak ada buku di rak A yang novel.', 'Tidak dapat ditarik simpulan pasti tentang hubungan buku di rak A dan novel.', 'Semua buku di rak A berbahasa Inggris.'], a: 3,
  e: `Dua premis "sebagian" tidak menghasilkan simpulan pasti: novel berbahasa Inggris bisa saja berada di rak lain.` },
{ d: 3, k: 'bs', q: `Diketahui:
• Semua peserta olimpiade fisika menguasai kalkulus.
• Tidak ada yang menguasai kalkulus yang gagal ujian matematika dasar.
• Sebagian siswa kelas XII-1 adalah peserta olimpiade fisika.
Tentukan nilai kebenaran setiap pernyataan (Benar = pasti benar; Salah = tidak pasti benar).`,
  st: ['Tidak ada peserta olimpiade fisika yang gagal ujian matematika dasar.', 'Sebagian siswa XII-1 tidak gagal ujian matematika dasar.', 'Semua siswa XII-1 menguasai kalkulus.', 'Sebagian yang menguasai kalkulus adalah siswa XII-1.'], a: [true, true, false, true],
  e: `Olimpiade ⊂ kalkulus ⊂ tidak gagal.
(1) pasti. (2) siswa XII-1 yang ikut olimpiade tidak gagal: pasti. (3) hanya sebagian yang pasti, jadi tidak pasti. (4) siswa XII-1 peserta olimpiade menguasai kalkulus, jadi sebagian penguasa kalkulus adalah siswa XII-1: pasti.` },
{ d: 2, q: `Semua pelari maraton memiliki daya tahan tinggi. Sebagian orang yang memiliki daya tahan tinggi adalah perenang. Manakah simpulan yang MUNGKIN benar tetapi TIDAK PASTI benar?`,
  o: ['Semua pelari maraton memiliki daya tahan tinggi.', 'Sebagian pelari maraton adalah perenang.', 'Tidak ada pelari maraton yang berdaya tahan rendah.', 'Sebagian yang berdaya tahan tinggi adalah pelari maraton (jika ada pelari maraton).', 'Semua perenang adalah pelari maraton dan tidak berdaya tahan tinggi.'], a: 1,
  e: `Perenang dan pelari maraton bisa beririsan di dalam kelompok berdaya tahan tinggi, tetapi bisa juga tidak. Jadi "sebagian pelari maraton adalah perenang" mungkin, tidak pasti. Pilihan terakhir pasti salah; tiga lainnya pasti benar.` }
] },

{ id: 'analitis', judul: 'Penalaran analitis: posisi, urutan, dan jadwal', ring: 'Menyusun kemungkinan dari aturan-aturan (soal duduk, antrean, jadwal).',
html: `<h3>Ciri soal analitis</h3>
<p>Diberikan sekelompok orang/benda dan beberapa aturan. Anda diminta menentukan posisi, urutan, atau kemungkinan yang memenuhi semua aturan. Satu set aturan sering dipakai untuk 2–3 soal.</p>
<h4>Langkah kerja</h4>
<ol><li>Buat <b>kerangka</b>: kotak bernomor (posisi 1–5), tabel jadwal, atau lingkaran untuk duduk melingkar.</li><li>Isi dulu aturan yang <b>pasti</b> (misalnya "C di tengah").</li><li>Lanjutkan aturan <b>berpasangan</b> ("B tepat di kiri C", "G tiga kursi di kanan J"). Tuliskan semua kemungkinannya.</li><li>Pakai aturan <b>larangan</b> ("A tidak di ujung") untuk mencoret kemungkinan.</li><li>Aturan bersyarat ("jika X, maka Y") dipakai setelah kemungkinan menyempit.</li></ol>
<div class="box tip">Jika masih ada lebih dari satu susunan, periksa pertanyaannya: kadang yang ditanya adalah hal yang <b>sama di semua kemungkinan</b> atau yang <b>tidak mungkin</b>.</div>
<h4>Kata kunci</h4>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Tepat di sebelah kiri</b></td><td>bersebelahan langsung. <b>Di sebelah kiri</b>: boleh berjarak.</td></tr>
<tr><td><b>Duduk melingkar</b></td><td>tidak ada ujung; kiri/kanan tergantung arah hadap (biasanya menghadap ke pusat).</td></tr>
<tr><td><b>Di antara</b></td><td>posisinya di antara dua orang, tetapi tidak selalu bersebelahan.</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Enam siswa (P, Q, R, S, T, U) presentasi berurutan dari ke-1 sampai ke-6 dengan aturan:
• Q presentasi tepat setelah P.
• R presentasi sebelum S, tetapi tidak berurutan langsung.
• T presentasi ke-4.
• U tidak presentasi pertama maupun terakhir.
• S presentasi terakhir.
• R presentasi sebelum P.
Siapa yang presentasi ke-1?`,
  o: ['P', 'Q', 'R', 'T', 'U'], a: 2,
  e: `S ke-6, T ke-4. Pasangan PQ butuh dua posisi berurutan dari {1, 2, 3, 5}: (1,2) atau (2,3). U tidak di 1 atau 6.
Jika PQ = (1,2): R harus sebelum P, padahal P sudah ke-1. Tidak mungkin ✗.
Jadi PQ = (2,3). Posisi 1 dan 5 untuk R dan U; U tidak boleh di 1, maka R ke-1 dan U ke-5. Cek R–S: 1 dan 6 tidak berurutan ✓.
Susunan tunggal: R, P, Q, T, U, S. Yang presentasi ke-1 adalah R.
Pelajaran: tanpa aturan "R sebelum P" ada dua susunan (P, Q, R, T, U, S juga sah). Selalu cek apakah jawabannya tunggal.` },
{ d: 2, q: `Empat teman (Andi, Beni, Cici, Dewi) duduk melingkar menghadap meja bundar. Andi berhadapan dengan Cici. Beni di sebelah kanan Andi. Siapa yang duduk di sebelah kiri Andi?`,
  o: ['Beni', 'Cici', 'Dewi', 'Tidak ada', 'Tidak dapat ditentukan'], a: 2,
  e: `Pada meja bundar 4 kursi, orang yang berhadapan dengan Andi adalah Cici, dan dua kursi lainnya bersebelahan dengan Andi. Beni di kanan Andi, maka Dewi di kiri Andi.` }
],
latihan: [
{ d: 2, q: `Lima kotak (merah, kuning, hijau, biru, ungu) disusun berderet dari kiri (1) ke kanan (5).
• Hijau tepat di tengah.
• Merah di salah satu ujung.
• Biru tepat di kanan kuning.
• Ungu tepat di kanan hijau.
Kotak apa yang paling kiri?`,
  o: ['Merah', 'Kuning', 'Hijau', 'Biru', 'Ungu'], a: 1,
  e: `Hijau di 3, maka ungu di 4. Sisa posisi 1, 2, 5 untuk merah, kuning, biru.
Pasangan kuning–biru butuh dua posisi berurutan: hanya (1,2) yang tersedia. Jadi kuning 1, biru 2, merah 5 (ujung ✓).
Susunan: Kuning, Biru, Hijau, Ungu, Merah. Paling kiri: kuning.` },
{ d: 2, q: `Jadwal piket Senin–Jumat diisi oleh Ana, Budi, Cahya, Dodi, dan Eka (satu orang per hari).
• Ana piket hari Rabu.
• Budi piket sehari sebelum Eka.
• Cahya tidak piket hari Senin.
• Dodi piket setelah Eka.
Siapa yang piket hari Senin?`,
  o: ['Ana', 'Budi', 'Cahya', 'Dodi', 'Eka'], a: 1,
  e: `Ana = Rabu. Pasangan Budi–Eka berurutan, lalu Dodi setelah Eka. Kemungkinan Budi–Eka: (Senin, Selasa) → Dodi Kamis/Jumat, Cahya sisanya ✓. (Kamis, Jumat) → Dodi tidak bisa setelah Jumat ✗.
Jadi Budi Senin, Eka Selasa.` },
{ d: 3, q: `Tujuh buku (A, B, C, D, E, F, G) disusun di rak dari kiri (1) ke kanan (7).
• D di posisi 4.
• A dan B bersebelahan.
• C tepat dua posisi di kanan E.
• G di ujung kanan.
• F di kanan D.
• B tidak di posisi 1.
Jika E di posisi 3, buku di posisi 1 adalah ...`,
  o: ['A', 'B', 'C', 'E', 'F'], a: 0,
  e: `E = 3, maka C = 5. D = 4, G = 7. Sisa posisi 1, 2, 6 untuk A, B, F.
F di kanan D, jadi F di 6 (satu-satunya posisi kosong di kanan D). A dan B menempati 1 dan 2, dan B tidak di 1, maka A di 1 dan B di 2.
Susunan: A, B, E, D, C, F, G. Buku di posisi 1 adalah A.` },
{ d: 2, q: `Lima mobil parkir berjajar dari posisi 1 sampai 5: sedan, SUV, minivan, truk, dan jip.
• Truk di posisi 1.
• Jip tepat di sebelah kanan sedan.
• SUV tidak bersebelahan dengan truk.
• Minivan di posisi 2.
• SUV tidak di ujung.
Mobil di posisi 5 adalah ...`,
  o: ['Sedan', 'SUV', 'Minivan', 'Truk', 'Jip'], a: 4,
  e: `Truk 1, minivan 2. Sisa posisi 3, 4, 5 untuk sedan, jip, dan SUV. Sedan–jip berurutan: (3,4) atau (4,5).
Jika (3,4): SUV di 5, padahal SUV tidak boleh di ujung ✗. Jika (4,5): SUV di 3, tidak bersebelahan dengan truk (posisi 1) ✓.
Susunan: truk, minivan, SUV, sedan, jip. Posisi 5: jip.` },
{ d: 3, q: `Delapan orang duduk melingkar menghadap pusat dengan jarak sama. K berhadapan dengan M. L duduk tepat di kanan K. N duduk tepat di kanan M. Berapa banyak orang yang duduk di antara L dan N (dihitung pada salah satu sisi)?`,
  o: ['1', '2', '3', '4', '5'], a: 2,
  e: `Beri nomor kursi 0–7 berlawanan arah jarum jam. Menghadap pusat, "kanan" = nomor sebelumnya (searah jarum jam). K di 0, M di 4 (berhadapan). L = kanan K = kursi 7. N = kanan M = kursi 3.
Jarak 7 ke 3: lewat 0, 1, 2 (3 orang) atau lewat 6, 5, 4 (3 orang). Kedua sisi sama-sama berisi 3 orang.` }
] },

{ id: 'kuantitatif', judul: 'Penalaran kuantitatif: pola, data, dan perbandingan', ring: 'Pola bilangan, tabel/grafik, persentase, rata-rata tertimbang dalam konteks.',
html: `<h3>Pola bilangan</h3>
<p>Cari pola dengan urutan berikut:</p>
<ol><li><b>Selisih</b> antarsuku (tingkat 1, lalu tingkat 2 bila perlu).</li><li><b>Rasio</b> (dikali/dibagi).</li><li><b>Pola selang-seling</b>: suku ganjil dan genap membentuk barisan sendiri.</li><li><b>Pola berulang</b> pada selisih, misalnya +5, −3, +5, −3.</li><li>Kombinasi: ×2 lalu +1, kuadrat, bilangan prima.</li></ol>
<div class="box">Contoh: 2, 3, 6, 11, 18, … selisih 1, 3, 5, 7 (ganjil) → suku berikut 18 + 9 = 27.</div>
<h3>Data tabel &amp; grafik</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / catatan</th></tr>
<tr><td><b>Persentase perubahan</b></td><td>$\\dfrac{\\text{baru}-\\text{lama}}{\\text{lama}}\\times100\\%$</td></tr>
<tr><td><b>Proporsi</b></td><td>bagian ÷ total. Kenaikan terbesar dalam angka belum tentu terbesar dalam persen.</td></tr>
<tr><td><b>Persentase keuntungan</b></td><td>dihitung dari <b>modal/biaya</b>, bukan dari pendapatan</td></tr></table></div>
<h3>Rata-rata tertimbang</h3>
<p>Nilai akhir = $\\dfrac{w_1x_1+w_2x_2}{w_1+w_2}$. Untuk membandingkan peringkat, cukup hitung $w_1x_1+w_2x_2$ (penyebut sama).</p>
<div class="box tip">Hemat waktu: bandingkan dulu dengan estimasi kasar. Hitung tepat hanya bila dua pilihan berdekatan.</div>`,
contoh: [
{ d: 2, q: `Barisan: 3, 4, 8, 17, 33, ... Suku berikutnya adalah ...`,
  o: ['49', '52', '56', '58', '65'], a: 3,
  e: `Selisih: 1, 4, 9, 16 = $1^2, 2^2, 3^2, 4^2$. Berikutnya $5^2=25$: 33 + 25 = 58.` },
{ d: 2, q: `| Toko | Penjualan Jan | Penjualan Feb |
|---|---|---|
| A | 120 | 150 |
| B | 80 | 112 |
| C | 200 | 230 |
| D | 50 | 60 |
Toko dengan persentase kenaikan penjualan TERBESAR adalah ...`,
  o: ['A', 'B', 'C', 'D', 'A dan B sama'], a: 1,
  e: `A: 30/120 = 25%. B: 32/80 = 40%. C: 30/200 = 15%. D: 10/50 = 20%. Terbesar B.` }
],
latihan: [
{ d: 1, q: `Barisan: 5, 7, 10, 14, 19, ... Suku ke-7 adalah ...`,
  o: ['25', '28', '30', '32', '35'], a: 3,
  e: `Selisih 2, 3, 4, 5, lalu 6 dan 7. Suku ke-6 = 25, suku ke-7 = 32.` },
{ d: 2, q: `Barisan: 2, 10, 4, 20, 8, 40, 16, ... Suku berikutnya adalah ...`,
  o: ['32', '60', '80', '64', '48'], a: 2,
  e: `Suku ganjil: 2, 4, 8, 16 (×2). Suku genap: 10, 20, 40, … (×2). Suku ke-8 (genap) = 80.` },
{ d: 2, q: `Nilai seleksi = 60% tes tulis + 40% wawancara.
| Calon | Tes tulis | Wawancara |
|---|---|---|
| P | 80 | 70 |
| Q | 75 | 82 |
| R | 85 | 62 |
| S | 70 | 90 |
Urutan nilai dari tertinggi adalah ...`,
  o: ['P, Q, S, R', 'Q, P, S, R', 'Q, S, P, R', 'S, Q, P, R', 'P, S, Q, R'], a: 3,
  e: `P = 48 + 28 = 76; Q = 45 + 32,8 = 77,8; R = 51 + 24,8 = 75,8; S = 42 + 36 = 78.
Urutan: S (78), Q (77,8), P (76), R (75,8). Perhatikan Q dan S berdekatan; hitung tepat, jangan hanya menaksir.` },
{ d: 3, q: `Produksi sebuah pabrik naik 20% pada tahun kedua, lalu turun 20% pada tahun ketiga. Dibandingkan tahun pertama, produksi tahun ketiga ...`,
  o: ['sama', 'naik 4%', 'turun 4%', 'turun 2%', 'naik 2%'], a: 2,
  e: `1,2 × 0,8 = 0,96, berarti turun 4%. Naik dan turun dengan persen yang sama tidak saling menghapus, karena basisnya berbeda.` },
{ d: 3, k: 'is', q: `Rata-rata nilai 30 siswa kelas A adalah 72 dan rata-rata 20 siswa kelas B adalah 80. Jika kedua kelas digabung, rata-ratanya adalah ... (tulis angka saja)`,
  a: 75.2,
  e: `Rata-rata gabungan = (30 × 72 + 20 × 80) / 50 = (2.160 + 1.600) / 50 = 3.760 / 50 = 75,2.` }
] }
]};
