/* Try Out 1 — Learning Camp Salman. JANGAN diedit langsung: ubah src/to1/*.js lalu jalankan tools/build-to.sh */
(function () { const T = window.TO_DATA[1] = { W: {}, Q: {} };
{
T.Q.PU = [
{ t: 'Induktif', d: 2, q: `Negara X dikenal sebagai pusat inovasi teknologi global. Para ahli menyatakan bahwa keberhasilan ini disebabkan oleh tingginya investasi dalam riset dan pengembangan serta dukungan besar bagi wirausaha di bidang teknologi. Selain itu, mayoritas penduduknya memiliki pendidikan tinggi dan aktif dalam pengembangan teknologi terbaru.
Perhatikan pernyataan-pernyataan berikut!
(1) Universitas di negara X memiliki banyak program penelitian unggulan di bidang teknologi.
(2) Pemerintah negara X memberikan insentif pajak bagi perusahaan yang berinvestasi dalam riset teknologi.
(3) Masyarakat negara X lebih tertarik bekerja di sektor tradisional daripada di bidang teknologi.
(4) Startup teknologi di negara X sulit berkembang karena minimnya dukungan finansial.
(5) Negara X memiliki regulasi yang mendukung perusahaan rintisan berbasis teknologi.
Pernyataan yang MEMPERLEMAH pendapat para ahli tersebut ditunjukkan oleh nomor ...`,
  o: ['(1) dan (2)', '(2) dan (5)', '(3) dan (4)', '(3) dan (5)', '(1), (3), dan (4)'], a: 2,
  e: `Pendapat ahli: keberhasilan negara X ditopang (a) investasi riset, (b) dukungan bagi wirausaha teknologi, dan (c) penduduk yang aktif di bidang teknologi.
• (1), (2), dan (5) justru sejalan dengan pendapat itu, jadi memperkuat.
• (3) bertentangan dengan faktor (c): penduduk ternyata lebih tertarik ke sektor tradisional.
• (4) bertentangan dengan faktor (b): wirausaha teknologi justru kurang didukung secara finansial.
Jadi yang memperlemah adalah (3) dan (4).` },
{ t: 'Deduktif', d: 1, q: `Untuk mengikuti kompetisi debat tingkat nasional, seorang peserta harus memiliki sertifikat kelulusan pelatihan debat yang diakui oleh asosiasi debat nasional. Seorang peserta bernama Andi telah menjuarai berbagai kompetisi debat tingkat provinsi, tetapi tidak memiliki sertifikat kelulusan pelatihan debat dari asosiasi debat nasional.
Simpulan berdasarkan informasi di atas adalah Andi tidak dapat mengikuti kompetisi debat tingkat nasional.
Manakah pernyataan berikut yang menggambarkan kualitas simpulan tersebut?`,
  o: ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi yang diberikan', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'], a: 0,
  e: `Sertifikat adalah syarat wajib: ikut nasional → punya sertifikat. Andi tidak punya sertifikat, maka dengan modus tollens Andi tidak dapat ikut. Prestasi tingkat provinsi tidak mengubah syarat tersebut. Simpulan pasti benar.` },
{ t: 'Induktif', d: 1, q: `Kurang tidur dapat memengaruhi konsentrasi dan daya ingat seseorang. Selain itu, kurang tidur dalam jangka panjang dapat meningkatkan risiko berbagai masalah kesehatan, termasuk tekanan darah tinggi dan gangguan metabolisme. Oleh karena itu, menjaga pola tidur yang cukup sangat disarankan untuk mendukung kesehatan tubuh dan fungsi kognitif yang optimal.
Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI BENAR?`,
  o: ['Kurang tidur dapat meningkatkan konsentrasi dan daya ingat.', 'Tidur yang cukup membantu menjaga kesehatan tubuh dan fungsi kognitif.', 'Kurang tidur tidak berpengaruh terhadap tekanan darah seseorang.', 'Orang yang kurang tidur pasti mengalami gangguan metabolisme.', 'Semakin sedikit tidur seseorang, semakin baik fungsi kognitifnya.'], a: 1,
  e: `Kalimat terakhir teks menyatakan tidur cukup mendukung kesehatan tubuh dan fungsi kognitif, sehingga pilihan itu pasti benar. Pilihan "pasti mengalami gangguan metabolisme" terlalu mutlak karena teks hanya menyebut "meningkatkan risiko". Pilihan lain bertentangan dengan teks.` },
{ t: 'Induktif', d: 1, q: `Saat mengikuti kelas tatap muka, siswa Y lebih mudah memahami materi yang disampaikan oleh guru. Namun, ketika belajar secara daring, siswa Y merasa kesulitan dalam memahami materi. Manakah pernyataan berikut yang PALING MUNGKIN menjelaskan perbedaan kedua kondisi tersebut?`,
  o: ['Siswa Y lebih sering mengantuk saat belajar di kelas dibandingkan saat belajar daring.', 'Siswa Y lebih mudah terdistraksi oleh lingkungan sekitar saat belajar daring.', 'Siswa Y dapat mengakses lebih banyak sumber belajar saat belajar daring.', 'Siswa Y lebih suka belajar sendiri daripada mendengarkan penjelasan guru.', 'Siswa Y memiliki koneksi internet yang sangat stabil saat belajar daring.'], a: 1,
  e: `Kita mencari faktor yang membuat daring lebih sulit daripada tatap muka. Distraksi lingkungan saat daring menjelaskan perbedaan itu. Pilihan lain justru membuat daring tampak lebih mudah (akses sumber banyak, internet stabil, suka belajar sendiri) atau membuat kelas tampak lebih sulit (sering mengantuk di kelas).` },
{ t: 'Induktif', d: 2, q: `Pakar ekonomi X menyatakan, "Subsidi bahan bakar fosil perlu dikurangi agar anggaran negara dapat dialokasikan untuk sektor lain."
Pakar ekonomi Y menyatakan, "Pengurangan subsidi bahan bakar akan berdampak pada kenaikan harga kebutuhan pokok."
Data menunjukkan bahwa setelah pemerintah mengurangi subsidi bahan bakar, terjadi peningkatan inflasi yang cukup signifikan.
Manakah pernyataan berikut yang PALING TEPAT mengenai data tersebut?`,
  o: ['Memperkuat pernyataan pakar ekonomi X', 'Memperlemah pernyataan pakar ekonomi X', 'Memperkuat pernyataan pakar ekonomi Y', 'Memperlemah pernyataan pakar ekonomi Y', 'Tidak relevan dengan pernyataan pakar ekonomi X dan Y'], a: 2,
  e: `Inflasi berarti harga-harga, termasuk kebutuhan pokok, naik. Ini persis dampak yang diperkirakan pakar Y, jadi datanya memperkuat Y. Pernyataan X membahas realokasi anggaran, yang tidak diuji oleh data inflasi.` },
{ t: 'Induktif', d: 1, q: `Bayam dikenal sebagai sayuran yang kaya akan nutrisi dan bermanfaat bagi kesehatan karena mengandung zat besi yang tinggi. Namun, bayam juga mengandung oksalat dalam jumlah tinggi. Konsumsi bayam secara berlebihan dapat meningkatkan kadar oksalat dalam tubuh, yang berisiko menyebabkan terbentuknya batu ginjal. Oleh karena itu, penderita batu ginjal sebaiknya menghindari konsumsi bayam dalam jumlah berlebihan.
Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI SALAH?`,
  o: ['Bayam bermanfaat bagi kesehatan karena mengandung zat besi yang tinggi.', 'Kandungan oksalat pada bayam dapat berkontribusi terhadap pembentukan batu ginjal.', 'Konsumsi bayam yang berlebihan dapat menyebabkan gangguan kesehatan.', 'Konsumsi bayam tidak akan menyebabkan gangguan kesehatan.', 'Meskipun mengandung oksalat, bayam dapat dikonsumsi dalam jumlah yang wajar.'], a: 3,
  e: `Teks menyebut konsumsi bayam berlebihan berisiko menimbulkan batu ginjal. Maka pernyataan "konsumsi bayam tidak akan menyebabkan gangguan kesehatan" bertentangan langsung dengan teks, sehingga pasti salah.` },
{ t: 'Induktif', d: 2, q: `Banyak penelitian menunjukkan bahwa konsumsi makanan cepat saji yang berlebihan dapat menyebabkan berbagai masalah kesehatan, termasuk obesitas dan penyakit jantung. Ahli gizi menegaskan bahwa pola makan yang tidak seimbang dan tinggi lemak jenuh dapat meningkatkan risiko gangguan kesehatan jangka panjang.
Perhatikan pernyataan-pernyataan berikut!
(1) Banyak orang yang mengonsumsi makanan cepat saji tetap sehat.
(2) Pola makan tinggi lemak jenuh dapat meningkatkan risiko penyakit jantung.
(3) Beberapa restoran cepat saji kini menawarkan pilihan menu sehat.
(4) Konsumsi makanan cepat saji yang berlebihan dapat menyebabkan obesitas.
(5) Banyak orang mengalami peningkatan berat badan setelah sering makan cepat saji.
Pernyataan yang MEMPERLEMAH pendapat ahli gizi tersebut ditunjukkan oleh nomor ...`,
  o: ['(1) dan (3)', '(2) dan (4)', '(1), (3), dan (5)', '(2), (4), dan (5)', '(3) dan (5)'], a: 0,
  e: `(2), (4), dan (5) sejalan dengan pendapat ahli, jadi memperkuat.
(1) menunjukkan konsumsi makanan cepat saji tidak selalu berdampak buruk, dan (3) menunjukkan makanan cepat saji tidak selalu tinggi lemak/tidak seimbang. Keduanya mengurangi kekuatan klaim, jadi jawabannya (1) dan (3).` },
{ t: 'Deduktif', d: 2, q: `Seorang petani Q menanam padi di lahannya sendiri. Ia mendapatkan bibit dan pupuk dengan harga lebih murah karena membelinya langsung dari distributor. Namun, biaya tenaga kerja dan perawatan lahannya lebih tinggi dibandingkan petani lainnya, serta harga jual padinya tetap sama dengan petani lain.
Simpulan berdasarkan informasi di atas adalah keuntungan yang diperoleh petani Q lebih besar dibandingkan petani lainnya.
Bagaimana kualitas simpulan berdasarkan informasi yang diberikan?`,
  o: ['Simpulan pasti benar', 'Simpulan pasti salah', 'Simpulan mungkin benar', 'Simpulan tidak relevan dengan informasi yang diberikan', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'], a: 2,
  e: `Keuntungan = pendapatan − biaya. Pendapatan per hasil sama, tetapi sebagian biaya Q lebih murah (bibit, pupuk) dan sebagian lebih mahal (tenaga kerja, perawatan). Tanpa angka, keuntungan Q bisa lebih besar atau lebih kecil. Simpulan itu relevan dan bisa terjadi, tetapi tidak pasti, sehingga mungkin benar.` },
{ t: 'Induktif', d: 1, q: `Para pakar pendidikan berpendapat bahwa penggunaan media digital dalam pembelajaran dapat meningkatkan pemahaman siswa serta membuat proses belajar lebih interaktif dan menyenangkan.
Pernyataan manakah yang MEMPERKUAT pendapat para pakar tersebut?`,
  o: ['Banyak sekolah di daerah terpencil belum memiliki akses internet.', 'Siswa lebih tertarik belajar jika menggunakan video dan animasi interaktif.', 'Penggunaan media digital memerlukan perangkat yang canggih dan mahal.', 'Guru harus memiliki keterampilan khusus dalam menggunakan teknologi pendidikan.', 'Banyak sekolah yang masih menggunakan metode pembelajaran konvensional.'], a: 1,
  e: `Pendapat pakar: media digital membuat belajar lebih interaktif dan menyenangkan. Fakta bahwa siswa lebih tertarik belajar dengan video dan animasi interaktif mendukung langsung klaim tersebut. Pilihan lain membahas kendala penerapan, bukan manfaatnya.` },
{ t: 'Induktif', d: 2, q: `Keamanan pangan sangat penting untuk menjaga kesehatan masyarakat. Oleh karena itu, setiap produk makanan yang beredar harus memenuhi standar kebersihan, kualitas, dan kandungan gizi yang telah ditetapkan. Produk yang tidak sesuai dengan standar tersebut dapat membahayakan kesehatan dan tidak boleh dikonsumsi. Selain itu, pengawasan terhadap distribusi pangan juga diperlukan agar masyarakat mendapatkan makanan yang aman dan bergizi.
Simpulan yang paling BENAR dari teks tersebut adalah ...`,
  o: ['Masyarakat harus berhati-hati dalam memilih makanan agar tidak mengonsumsi pangan yang berbahaya.', 'Produsen bebas menentukan standar keamanan pangan tanpa pengawasan pihak lain.', 'Pangan yang tidak memenuhi standar tetap boleh dikonsumsi selama tidak menimbulkan keluhan kesehatan.', 'Hanya makanan impor yang perlu diawasi keamanannya, sementara makanan lokal selalu aman.', 'Keamanan pangan hanya menjadi tanggung jawab masyarakat tanpa peran pihak lain.'], a: 0,
  e: `Teks menegaskan pangan yang tidak sesuai standar dapat membahayakan dan tidak boleh dikonsumsi. Simpulan yang sejalan: masyarakat perlu berhati-hati memilih makanan. Pilihan lain bertentangan dengan teks (standar ditetapkan dan diawasi, semua produk harus memenuhi standar, ada peran pengawasan).` },
{ t: 'Deduktif', d: 2, q: `Sebagian karyawan tidak mencapai target kerja jika mereka tidak fokus dalam bekerja. Kondisi ini terjadi ketika karyawan tidak memiliki manajemen waktu yang baik.
Manakah simpulan berikut yang BENAR?`,
  o: ['Sebagian karyawan tidak mencapai target kerja apabila memiliki manajemen waktu yang baik.', 'Sebagian karyawan mencapai target kerja apabila tidak memiliki manajemen waktu yang baik.', 'Sebagian karyawan tidak mencapai target kerja apabila tidak memiliki manajemen waktu yang baik.', 'Karyawan memiliki manajemen waktu yang baik apabila sebagian karyawan mencapai target kerja.', 'Karyawan tidak memiliki manajemen waktu yang baik apabila sebagian karyawan mencapai target kerja.'], a: 2,
  e: `Rantai: tidak punya manajemen waktu baik → tidak fokus → (sebagian) tidak mencapai target. Dengan silogisme: sebagian karyawan tidak mencapai target apabila tidak memiliki manajemen waktu yang baik.` },
{ t: 'Deduktif', d: 1, q: `Jika harga bahan bakar naik, maka biaya transportasi juga akan meningkat. Hal ini dapat menyebabkan harga barang dan jasa ikut naik, sehingga daya beli masyarakat menurun.
Simpulan dari pernyataan di atas adalah ...`,
  o: ['Kenaikan harga bahan bakar menyebabkan daya beli masyarakat menurun.', 'Masyarakat tetap memiliki daya beli yang tinggi meskipun harga bahan bakar naik.', 'Harga barang dan jasa tidak terpengaruh oleh kenaikan harga bahan bakar.', 'Jika harga bahan bakar naik, maka daya beli masyarakat meningkat.', 'Kenaikan harga bahan bakar tidak berdampak pada transportasi dan ekonomi masyarakat.'], a: 0,
  e: `Silogisme berantai: BBM naik → transportasi naik → harga barang/jasa naik → daya beli turun. Jadi BBM naik → daya beli turun.` },
{ t: 'Deduktif', d: 3, q: `Diketahui pernyataan sebagai berikut.
• Jika Andi tidak pergi liburan maka dia tidak lulus ujian.
• Dia lulus ujian atau tidak memahami materi pembelajaran dengan baik.
• Andi tidak rajin belajar atau dia memahami materi dengan baik.
Kesimpulan yang BENAR adalah ...`,
  o: ['Jika Andi pergi liburan maka dia rajin.', 'Andi tidak rajin belajar atau pergi liburan.', 'Jika Andi tidak pergi liburan, maka dia rajin belajar.', 'Andi rajin belajar atau pergi liburan.', 'Jika Andi rajin belajar, maka dia tidak pergi liburan.'], a: 1,
  e: `Misalkan L = pergi liburan, U = lulus, M = memahami materi, R = rajin.
• ~L → ~U setara U → L.
• U ∨ ~M setara M → U.
• ~R ∨ M setara R → M.
Urutkan: R → M → U → L, sehingga R → L, yang setara dengan ~R ∨ L: "Andi tidak rajin belajar atau pergi liburan".` },
{ t: 'Deduktif', d: 2, q: `Jika suatu lahan dapat ditanami padi varietas unggul, tanah tersebut berwarna cokelat kehitaman, memiliki kandungan humus tinggi, dan terletak di daerah dataran rendah. Jika lahan lain berada di daerah pegunungan, berwarna merah kekuningan, dan memiliki tekstur berpasir, manakah simpulan yang benar?`,
  o: ['Tanah tersebut cocok untuk budi daya ikan air tawar.', 'Lahan tidak dapat ditanami padi varietas unggul.', 'Tanah tersebut dapat menjadi alternatif untuk perkebunan teh.', 'Tanah tersebut tidak dapat digunakan untuk pertanian sama sekali.', 'Tanah tersebut lebih cocok untuk tanaman padi daripada tanah dataran rendah.'], a: 1,
  e: `Premis: dapat ditanami padi unggul → (cokelat kehitaman ∧ humus tinggi ∧ dataran rendah). Lahan lain tidak memenuhi ciri tersebut (pegunungan, merah kekuningan). Dengan modus tollens, lahan itu tidak dapat ditanami padi varietas unggul. Pilihan lain memuat informasi yang tidak ada di premis.` },
{ t: 'Deduktif', d: 2, q: `Semua mahasiswa yang mengikuti program magang di perusahaan Y memiliki kemampuan analisis data yang baik. Beberapa mahasiswa yang memiliki kemampuan analisis data yang baik mampu menyelesaikan proyek perusahaan lebih cepat dibandingkan mahasiswa lain.
Berdasarkan informasi di atas, manakah pernyataan di bawah ini yang benar?`,
  o: ['Semua mahasiswa yang memiliki kemampuan analisis data yang baik mengikuti program magang di perusahaan Y.', 'Sebagian mahasiswa yang memiliki kemampuan analisis data yang baik dapat menyelesaikan proyek perusahaan lebih cepat.', 'Sebagian mahasiswa yang memiliki kemampuan analisis data yang baik tidak mampu menyelesaikan proyek perusahaan lebih cepat dibandingkan mahasiswa lain.', 'Sebagian mahasiswa yang dapat menyelesaikan proyek perusahaan lebih cepat bukan mahasiswa yang mengikuti program magang di perusahaan Y.', 'Sebagian mahasiswa yang mengikuti program magang di perusahaan Y mampu menyelesaikan proyek perusahaan lebih cepat dibandingkan mahasiswa lain.'], a: 1,
  e: `Premis kedua langsung menyatakan "beberapa mahasiswa yang analisis datanya baik mampu menyelesaikan proyek lebih cepat", yang sama dengan pilihan kunci.
Pilihan tentang peserta magang tidak pasti: "beberapa" yang cepat belum tentu peserta magang. Pembalikan "semua A adalah B" menjadi "semua B adalah A" juga tidak sah.` },
{ t: 'Induktif', d: 1, q: `Keberhasilan siswa dalam belajar dipengaruhi oleh lingkungan belajar dan motivasi diri. Lingkungan belajar yang kondusif akan membantu siswa lebih fokus dalam memahami materi. Motivasi diri juga mendorong siswa untuk terus berusaha memahami pelajaran dengan tekun dan penuh semangat. Jika seorang siswa memiliki motivasi yang tinggi dan lingkungan belajar yang baik, manakah di bawah ini simpulan yang mungkin benar?`,
  o: ['Siswa memiliki semangat yang tinggi dalam belajar.', 'Siswa selalu mendapatkan nilai terbaik.', 'Siswa berhasil dalam setiap ujian.', 'Siswa menjadi yang paling pintar di kelas.', 'Siswa tidak membutuhkan bantuan guru.'], a: 0,
  e: `Teks menyebut motivasi mendorong siswa belajar dengan tekun dan penuh semangat, jadi semangat tinggi adalah simpulan yang wajar. Pilihan lain memakai kata mutlak (selalu, setiap, paling, tidak membutuhkan) yang tidak didukung teks.` },
{ t: 'Deduktif', d: 1, q: `Semua pegawai yang memiliki kinerja baik akan mendapatkan promosi jabatan dan bonus tahunan. Budi adalah seorang pegawai yang memiliki kinerja baik.
Manakah simpulan berikut yang BENAR?`,
  o: ['Budi bukan pegawai yang memiliki kinerja baik.', 'Budi tidak mendapatkan promosi jabatan.', 'Tidak semua pegawai mendapatkan promosi jabatan.', 'Budi tidak menerima gaji bulanan.', 'Budi akan mendapatkan promosi jabatan dan bonus tahunan.'], a: 4,
  e: `Modus ponens: kinerja baik → promosi dan bonus. Budi berkinerja baik, maka Budi mendapat promosi jabatan dan bonus tahunan.` },
{ t: 'Induktif', d: 1, q: `Penggunaan energi terbarukan semakin banyak diterapkan untuk mengurangi dampak negatif terhadap lingkungan. Berdasarkan hasil penelitian, energi terbarukan seperti tenaga surya dan angin terbukti lebih ramah lingkungan dan dapat mengurangi ketergantungan pada bahan bakar fosil.
Manakah simpulan yang PALING DIDUKUNG oleh bacaan tersebut?`,
  o: ['Penggunaan energi terbarukan tidak dapat membantu mengurangi emisi gas rumah kaca.', 'Energi terbarukan lebih murah dibandingkan bahan bakar fosil.', 'Pembangkit listrik tenaga surya dan angin tidak memerlukan biaya pemeliharaan.', 'Penggunaan energi terbarukan mengurangi ketergantungan pada bahan bakar fosil.', 'Energi terbarukan tidak dapat memenuhi kebutuhan listrik skala besar.'], a: 3,
  e: `Bacaan menyatakan secara langsung bahwa energi terbarukan dapat mengurangi ketergantungan pada bahan bakar fosil. Harga, biaya pemeliharaan, dan skala tidak dibahas sehingga tidak didukung bacaan.` },
{ t: 'Induktif', d: 2, q: `Sampah plastik menjadi salah satu masalah lingkungan yang serius. Banyak masyarakat masih membuang sampah plastik sembarangan, sehingga menyebabkan pencemaran tanah dan air. Untuk mengatasi permasalahan ini, diperlukan upaya bersama dari berbagai pihak, termasuk pemerintah, industri, dan masyarakat. Salah satu solusi yang dapat diterapkan adalah mengurangi penggunaan plastik sekali pakai dan meningkatkan kesadaran masyarakat akan pentingnya daur ulang.
Berdasarkan paragraf tersebut, manakah yang PALING MUNGKIN menjadi asumsi yang mendasari argumen di atas?`,
  o: ['Pemerintah telah menerapkan peraturan ketat terkait penggunaan plastik.', 'Kesadaran masyarakat untuk mengelola sampah plastik masih rendah.', 'Industri tidak memiliki peran dalam pengelolaan sampah plastik.', 'Plastik sekali pakai merupakan satu-satunya penyebab pencemaran lingkungan.', 'Sampah plastik dapat terurai dengan mudah dalam waktu singkat.'], a: 1,
  e: `Solusi yang ditawarkan adalah meningkatkan kesadaran masyarakat. Solusi itu hanya masuk akal jika penulis menganggap kesadaran masyarakat saat ini masih rendah. Itulah asumsi (premis tak tertulis) argumen tersebut.` },
{ t: 'Induktif', d: 2, q: `Universitas Y merupakan salah satu universitas terbaik di negara ini. Dengan kurikulum yang inovatif, dosen berkualitas, serta fasilitas penelitian yang memadai, mahasiswa Universitas Y mampu mengembangkan keterampilan akademik dan praktis dengan baik. Selain itu, banyak lulusan Universitas Y yang diterima di perusahaan ternama atau melanjutkan studi ke jenjang lebih tinggi di universitas bergengsi dunia.
Berdasarkan paragraf di atas, manakah di bawah ini pernyataan yang PALING MUNGKIN BENAR mengenai Universitas Y?`,
  o: ['Universitas Y memiliki perpustakaan terbesar dibandingkan universitas lain di negara ini.', 'Semua mahasiswa Universitas Y mendapatkan beasiswa penuh selama studi.', 'Universitas Y secara rutin mengadakan seminar dan lokakarya akademik.', 'Lulusan Universitas Y memiliki peluang lebih besar untuk sukses dalam karier mereka.', 'Semua mahasiswa Universitas Y melanjutkan studi ke luar negeri setelah lulus.'], a: 3,
  e: `Banyak lulusan diterima di perusahaan ternama dan melanjutkan studi di kampus bergengsi. Dari situ, simpulan paling kuat adalah lulusan Y punya peluang lebih besar untuk sukses berkarier. Seminar rutin mungkin saja, tetapi tidak ada petunjuk di teks. Pilihan dengan "semua" atau "terbesar" terlalu mutlak.` },
{ t: 'Kuantitatif', d: 1, q: `Sebuah toko mencatat jumlah pelanggan yang datang setiap hari. Jumlah pelanggan pada hari pertama hingga keenam berturut-turut adalah: 25, 30, 27, 32, 29, 34. Jika pola jumlah pelanggan tersebut bersifat konstan, berapa jumlah pelanggan pada hari ke-7?`,
  o: ['28', '31', '35', '37', '40'], a: 1,
  e: `Selisih berurutan: +5, −3, +5, −3, +5. Berikutnya −3: 34 − 3 = 31.` },
{ t: 'Kuantitatif', d: 2, q: `Lima calon karyawan mengikuti tes seleksi untuk posisi analis data di perusahaan X. Penilaian didasarkan pada total nilai dalam aspek kemampuan analisis dan keterampilan teknis dengan bobot 7 : 3. Berikut adalah nilai para kandidat dalam dua aspek tersebut.
| Nama Kandidat | Kemampuan Analisis | Keterampilan Teknis |
|---|---|---|
| A | 50 | 40 |
| B | 55 | 35 |
| C | 60 | 30 |
| D | 45 | 45 |
| E | 35 | 45 |
Manakah kandidat yang memiliki total nilai tertinggi dan lolos seleksi?`,
  o: ['A', 'B', 'C', 'D', 'E'], a: 2,
  e: `Total = 7 × analisis + 3 × teknis.
A = 350 + 120 = 470; B = 385 + 105 = 490; C = 420 + 90 = 510; D = 315 + 135 = 450; E = 245 + 135 = 380.
Tertinggi C.` },
{ t: 'Kuantitatif', d: 2, q: `Jumlah mahasiswa baru di fakultas A dalam empat tahun berturut-turut adalah 50, 80, 70, dan 100 orang. Pada tahun ke-6, jumlah mahasiswa baru bertambah menjadi 120 orang. Sementara itu, di fakultas B, jumlah mahasiswa baru dalam empat tahun berturut-turut adalah 40, 30, 60, dan 50 orang. Pada tahun ke-6, jumlah mahasiswa baru bertambah menjadi 70 orang. Jika tren jumlah mahasiswa tersebut konsisten, berapakah jumlah mahasiswa baru di masing-masing fakultas pada tahun ke-5?`,
  o: ['90 dan 80', '70 dan 80', '70 dan 90', '60 dan 80', '60 dan 70'], a: 0,
  e: `Fakultas A: +30, −10, +30, maka berikutnya −10: 100 − 10 = 90, lalu +30 = 120 (cocok dengan tahun ke-6).
Fakultas B: −10, +30, −10, maka berikutnya +30: 50 + 30 = 80, lalu −10 = 70 (cocok).
Jawaban: 90 dan 80.` },
{ t: 'Kuantitatif', d: 2, img: 'assets/img/to1/pu24.png', q: `Berikut adalah diagram data jumlah produksi dan ekspor kopi dari suatu negara dalam lima tahun terakhir (dalam juta).
Berdasarkan data tersebut, pada tahun keberapa negara tersebut memiliki persentase ekspor tertinggi dibandingkan jumlah produksinya?`,
  o: ['Tahun ke-1', 'Tahun ke-2', 'Tahun ke-3', 'Tahun ke-4', 'Tahun ke-5'], a: 1,
  e: `Ekspor ÷ produksi: tahun 1 = 3/4 = 75%; tahun 2 = 5/5 = 100%; tahun 3 = 4/6 ≈ 67%; tahun 4 = 5/7 ≈ 71%; tahun 5 = 6/8 = 75%. Tertinggi tahun ke-2.` },
{ t: 'Kuantitatif', d: 2, q: `Sebuah sekolah menengah atas memiliki dua program unggulan, yaitu Program Sains dan Program Sosial. Jumlah siswa baru yang diterima setiap tahunnya dalam empat tahun terakhir mengikuti pola tertentu:
• Program Sains: 72, 108, 90, 126
• Program Sosial: 50, 40, 70, 60
Pada tahun ke-6, jumlah siswa baru yang diterima di Program Sains meningkat menjadi 144, sedangkan di Program Sosial meningkat menjadi 80.
Jika tren penerimaan siswa baru ini tetap konsisten, berapakah jumlah siswa baru yang diterima di Program Sains dan Program Sosial pada tahun ke-5?`,
  o: ['180', '210', '198', '230', '190'], a: 2,
  e: `Sains: +36, −18, +36, maka tahun ke-5 = 126 − 18 = 108 (lalu +36 = 144, cocok).
Sosial: −10, +30, −10, maka tahun ke-5 = 60 + 30 = 90 (lalu −10 = 80, cocok).
Jumlah = 108 + 90 = 198.` },
{ t: 'Kuantitatif', d: 2, q: `Lima orang (Aldo, Budi, Citra, Dian, dan Evan) duduk berurutan pada sebuah meja panjang. Posisi mereka diatur berdasarkan petunjuk berikut:
1) Aldo tidak duduk di ujung.
2) Budi duduk tepat di sebelah kiri Citra.
3) Dian tidak duduk di sebelah Aldo.
4) Evan duduk di salah satu ujung meja.
5) Citra duduk di tengah.
Siapakah yang duduk di sebelah kanan Aldo?`,
  o: ['Budi', 'Citra', 'Dian', 'Evan', 'Tidak dapat ditentukan'], a: 3,
  e: `Beri nomor kursi 1–5 dari kiri. Citra di 3, Budi di 2. Aldo bukan di ujung, dan kursi 2–3 terisi, maka Aldo di 4. Dian tidak boleh di sebelah Aldo, jadi Dian bukan di 5, sehingga Dian di 1 dan Evan di 5.
Urutan: Dian, Budi, Citra, Aldo, Evan. Di kanan Aldo adalah Evan.` },
{ t: 'Kuantitatif', d: 2, img: 'assets/img/to1/pu27.png', q: `Diagram berikut menunjukkan data biaya produksi dan pendapatan dari usaha katering "Lezat Rasa" dalam 5 tahun terakhir (dalam juta rupiah).
Berdasarkan data di atas, pada tahun keberapa usaha katering "Lezat Rasa" memperoleh persentase keuntungan terbesar?`,
  o: ['Tahun ke-1', 'Tahun ke-2', 'Tahun ke-3', 'Tahun ke-4', 'Tahun ke-5'], a: 2,
  e: `Persentase keuntungan = (pendapatan − biaya) ÷ biaya.
Tahun 1: 5/20 = 25%; tahun 2: 2/25 = 8%; tahun 3: 10/20 = 50%; tahun 4: 2/18 ≈ 11%; tahun 5: 2/22 ≈ 9%. Terbesar tahun ke-3.` },
{ t: 'Kuantitatif', d: 3, q: `Lima orang sahabat: Fajar, Gilang, Hani, Indra, dan Joko duduk berderet di lima kursi yang bernomor 1 hingga 5 dari kiri ke kanan. Posisi mereka mengikuti aturan berikut:
1) Fajar tidak duduk di ujung kiri maupun kanan.
2) Orang yang duduk di kursi nomor 1 memiliki jumlah huruf dalam namanya lebih sedikit dibandingkan orang yang duduk di kursi nomor 3.
3) Gilang duduk tepat tiga kursi di sebelah kanan Joko.
4) Hani duduk bersebelahan dengan Joko.
5) Jika Indra tidak duduk di kursi nomor 5, maka Fajar duduk di kursi nomor 3.
6) Joko tidak duduk di kursi nomor 2.
7) Salah satu dari mereka duduk di kursi yang sesuai dengan jumlah huruf dalam namanya.
Siapa yang duduk di kursi nomor 4?`,
  o: ['Fajar', 'Gilang', 'Hani', 'Indra', 'Joko'], a: 1,
  e: `Aturan 3: Gilang = Joko + 3, jadi (Joko, Gilang) = (1, 4) atau (2, 5). Aturan 6 menyingkirkan Joko di 2, sehingga Joko 1 dan Gilang 4.
Aturan 4: Hani di 2. Sisa kursi 3 dan 5 untuk Fajar dan Indra; Fajar tidak di ujung, jadi Fajar 3 dan Indra 5.
Cek: kursi 1 Joko (4 huruf) < kursi 3 Fajar (5 huruf) ✓; Indra (5 huruf) di kursi 5 ✓.
Kursi 4 ditempati Gilang.` },
{ t: 'Kuantitatif', d: 2, q: `Dari narasi soal nomor 28, siapa yang duduk di posisi paling ujung kanan?`,
  o: ['Joko', 'Hani', 'Fajar', 'Gilang', 'Indra'], a: 4,
  e: `Dari penyelesaian nomor 28, urutan kursi 1–5: Joko, Hani, Fajar, Gilang, Indra. Ujung kanan (kursi 5) adalah Indra.` },
{ t: 'Kuantitatif', d: 2, q: `Fara, Hani, Sulis, Kevin, dan Kenji merupakan calon mahasiswa yang mengikuti tes seleksi beasiswa di Universitas Y. Dalam seleksi tersebut, terdapat dua aspek penilaian, yaitu Nilai Akademik dan Skor Wawancara. Penilaian didasarkan pada total nilai dengan bobot akademik : wawancara = 4 : 3. Berikut adalah data nilai para kandidat.
| Nama Kandidat | Nilai Akademik | Skor Wawancara |
|---|---|---|
| Fara | 80 | 70 |
| Hani | 75 | 85 |
| Sulis | 90 | 60 |
| Kevin | 65 | 95 |
| Kenji | 85 | 80 |
Ada berapa kandidat yang mendapatkan total skor lebih dari 550?`,
  o: ['1', '2', '3', '4', '5'], a: 1,
  e: `Total = 4 × akademik + 3 × wawancara.
Fara 320 + 210 = 530; Hani 300 + 255 = 555; Sulis 360 + 180 = 540; Kevin 260 + 285 = 545; Kenji 340 + 240 = 580.
Lebih dari 550: Hani dan Kenji, yaitu 2 kandidat.` }
];
}
{
T.W.ppu1 = { judul: 'Westernisasi', teks: `Dengan adanya westernisasi orang lebih banyak memuja kebudayaan asing daripada kebudayaan sendiri. Ini dapat mengakibatkan lunturnya moral penduduk suatu negara yang terkena dampak westernisasi. Westernisasi masuk dalam pengaruh negatif perubahan sosial budaya, seperti modernisasi. Perubahan ini berkaitan dengan perkembangan teknologi yang memengaruhi perubahan budaya sosial.
Westernisasi adalah suatu perbuatan seseorang yang mulai kehilangan nasionalisme dengan meniru atau melakukan aktivitas kebarat-baratan. Westernisasi dilakukan di antaranya dengan cara meniru gaya hidup bangsa Barat seperti bangsa Eropa dan Amerika, misalnya gaya berpakaian yang berlebihan. Selera *fashion* atau berpakaian orang Barat memang terkenal bebas dan terbuka, sehingga sering kali berbenturan dengan adat dan kebiasaan berpakaian masyarakat Indonesia yang jauh lebih sopan. Dampak negatif westernisasi, yaitu lunturnya jiwa nasionalis dan jati diri bangsa, melunturnya semangat cinta akan bangsa dan budaya sendiri, gaya hidup yang bersifat konsumtif, serta kecenderungan mencari segala sesuatu yang instan. Tetapi, westernisasi juga membawa peningkatan standar hidup dan kemajuan ekonomi akibat gaya hidup yang mengedepankan *produktivitas* dan **efisiensi**, serta peningkatan kualitas pendidikan dan penelitian sehingga mendorong motivasi yang tinggi untuk menguasai ilmu pengetahuan dan teknologi. Jika kita dapat bijak dalam menyaring dan mengadopsi elemen budaya asing yang positif serta sesuai dengan norma di Indonesia dan nilai-nilai agama masing-masing, itu bisa menjadi bentuk adaptasi yang berkelanjutan. Penting untuk mempertahankan identitas budaya lokal sambil tetap terbuka terhadap ide-ide yang dapat memperkaya kehidupan kita tanpa mengorbankan nilai-nilai yang mendasari budaya dan agama.
(Diadaptasi dari kompasiana.com)` };
T.W.ppu2 = { judul: 'Diet keto', teks: `Diet keto adalah pola makan yang dilakukan dengan cara menerapkan pola makan rendah karbohidrat, tetapi tinggi lemak. Diet ini dianggap dapat menurunkan berat badan dengan cepat. Namun, diet keto masih menjadi **kontroversi** karena diduga bisa membahayakan kesehatan jika tidak dilakukan dengan tepat. Diet keto hampir mirip dengan diet Atkins, diet DEBM, dan diet LCHF yang dilakukan dengan cara mengurangi konsumsi karbohidrat dan meningkatkan konsumsi lemak. Tujuan konsumsi lemak dalam jumlah tinggi pada diet keto adalah agar tubuh mencapai kondisi ketosis. Dalam kondisi tersebut, tubuh akan membakar lemak sebagai sumber energi utama. Lemak juga akan diubah menjadi keton di organ hati, sehingga dapat memberi asupan energi untuk otak.
Diet keto adalah diet yang direkomendasikan untuk penderita diabetes tipe 2. Mereka dianjurkan untuk mengonsumsi lemak sehat, seperti lemak yang berasal dari ikan salmon, kacang-kacangan, dan alpukat. Asupan makanan yang rendah akan karbohidrat tetapi tinggi akan lemak sehat dipercaya dapat memperbaiki kinerja tubuh dalam menyimpan dan memproses energi. Hal itu kemudian akan meringankan gejala diabetes. Guna memantau keamanan diet keto pada penderita diabetes, penderita disarankan untuk rutin memeriksakan kadar gula darah setiap hari. Jangan sampai kadar gula darah menjadi terlalu rendah. Pengujian tingkat keton juga perlu dilakukan untuk menghindari ketoasidosis.` };
T.W.ppu3 = { judul: 'Pestisida', teks: `(1) Penggunaan pestisida dalam industri kimia telah menjadi perhatian utama karena dampaknya terhadap kesehatan manusia dan lingkungan. (2) Terdapat beberapa cara mengatasi penggunaan pestisida secara berlebihan tanpa mengorbankan produktivitas pertanian. (3) Mengutip situs dinpertanpangan.demakkab.go.id, pestisida adalah alat utama untuk mengendalikan Organisme Pengganggu Tumbuhan (OPT) yang paling umum digunakan oleh petani di Indonesia karena efektivitas, kemudahan penggunaan, dan biayanya yang terjangkau. (4) Namun, penggunaan pestisida yang tidak tepat atau berlebihan dapat menyebabkan keracunan, bahkan kematian. (5) Organisasi Kesehatan Dunia (WHO) memperkirakan setiap tahun terjadi sekitar 25 juta kasus keracunan pestisida, atau sekitar 68.493 kasus per hari. (6) Penggunaan pestisida berlebih memiliki dampak negatif, baik terhadap lingkungan, kesehatan manusia, maupun keberlanjutan pertanian. (7) Bahan kimia yang diserap oleh tanaman dan sisa-sisa tanaman yang terurai oleh mikroba tanah akan meninggalkan residu zat kimia di dalam tanah. (8) Seiring waktu, zat-zat ini dapat ..... kesuburan tanah karena membunuh mikroorganisme yang bermanfaat. (9) Resistensi adalah kemampuan OPT untuk kebal terhadap bahan tertentu, yang diperoleh melalui proses adaptasi dan evolusi bertahan hidup dari paparan zat kimia. (10) Resistensi ini hanya terjadi akibat penggunaan pestisida kimia, dan tidak terjadi pada pestisida organik. (11) Penggunaan pestisida kimia secara berlebihan dapat merusak tanaman dan mengakibatkan pertumbuhan yang tidak normal, seperti tanaman kerdil, bercak pada daun, buah yang banyak rusak, dan perubahan warna.
(Diadaptasi dari kumparan.com)` };
T.W.ppu4 = { judul: 'Akulturasi budaya', teks: `(1) Akulturasi budaya adalah percampuran dua budaya atau lebih yang saling bertemu dan saling memengaruhi. (2) Akulturasi biasanya terjadi karena adanya hubungan antara dua atau lebih negara. (3) Akulturasi tidak menghilangkan budaya asli, tetapi mencampurkan *perbedaan* kebudayaan. (4) Akulturasi berdampak positif jika terjadi perubahan pola pikir *modern* yang dapat memberikan keuntungan untuk kemajuan masyarakat. (5) Namun, dapat berdampak negatif jika masyarakat melupakan *budaya* asli dari negara asal masing-masing. Percampuran budaya negara lain dapat memengaruhi pola pikir masyarakat, misalnya menjadi lebih modern. Masyarakat menjadi mengenal adanya kemajuan teknologi dan pola pikir yang dapat menguntungkan. Dengan adanya kemajuan teknologi dan kemajuan pola pikir menjadi modern, secara tidak langsung akan meningkatkan hidup masyarakat dalam sebuah negara. Misalnya, masyarakat bisa belajar dari teknologi untuk menciptakan teknologi dan produk baru yang dibutuhkan masyarakat itu sendiri. Namun, akulturasi juga bisa menyebabkan sifat individualis. Individualis adalah orang yang mementingkan diri sendiri, atau orang yang egois. Ini tidak cocok untuk masyarakat Indonesia yang menjunjung tinggi persatuan dan gotong royong. Akulturasi budaya akan memengaruhi negara dan masyarakatnya. Namun, akan menjadi pengaruh negatif jika budaya asli menjadi hilang. Kita, sebagai anak Indonesia, harus dapat melestarikan budaya asli dari daerah masing-masing dengan tidak terlalu bertumpu pada budaya asing. Ini merupakan sikap selektif, yaitu memilih-milih budaya asing yang mana yang harus ditiru, dan harus ditinggal.
(Diadaptasi dari bobo.grid.id)` };
T.W.ppu5 = { judul: 'Merawat kulit wajah', teks: `Merawat kulit wajah dengan cara yang benar dapat mencegah timbulnya berbagai masalah kulit, seperti kulit kusam, jerawat, noda hitam, keriput, dan garis halus. Kulit bersih adalah sesuatu yang didambakan semua orang Korea. Tidak semua orang memiliki jenis kulit wajah yang sama. Seperti yang kita **tahu**, ada yang memiliki jenis kulit normal, kering, berminyak, sensitif, atau kombinasi dari beberapa jenis kulit tersebut.
Berbeda jenis kulit, berbeda pula jenis produk perawatan yang cocok digunakan. Misalnya, bagi orang yang memiliki kulit kering dan sensitif, disarankan memilih produk sabun pembersih muka berbahan kimia lembut dengan kandungan yang dapat melembapkan kulit, serta tidak mengandung alkohol dan wewangian. Salah satu cara merawat kulit wajah yang paling sederhana adalah rutin membersihkan wajah. Agar wajah tetap bersih, Anda perlu mencuci wajah 2 kali sehari, yaitu pada pagi hari dan malam hari sebelum tidur. Membersihkan wajah pada pagi hari bertujuan untuk menghilangkan kotoran dan bakteri yang mungkin menempel di wajah saat tidur.` };
T.Q.PPU = [
{ w: 'ppu1', t: 'Gagasan utama', d: 2, q: `Apa gagasan utama teks di atas?`,
  o: ['Turunnya moral penduduk suatu negara yang terkena dampak westernisasi', 'Pengaruh westernisasi terhadap budaya Indonesia', 'Westernisasi sebagai perbuatan seseorang yang mulai kehilangan nasionalisme', 'Lunturnya jiwa nasionalis dan jati diri bangsa karena westernisasi', 'Pentingnya mempertahankan identitas budaya lokal untuk mencegah westernisasi'], a: 1,
  e: `Teks membahas westernisasi dari dua sisi: dampak negatif (moral, nasionalisme, konsumtif) dan positif (produktivitas, pendidikan), lalu sikap bijak menyikapinya. Gagasan yang mencakup semuanya adalah pengaruh westernisasi terhadap budaya Indonesia. Pilihan lain hanya bagian dari teks.` },
{ w: 'ppu1', t: 'Makna kata', d: 1, q: `Berdasarkan teks di atas, makna kata *produktivitas* pada paragraf kedua adalah ...`,
  o: ['Pengembangan suatu kemampuan', 'Keberhasilan meningkatkan aspek tertentu', 'Kemampuan untuk menghasilkan sesuatu', 'Penyelesaian masalah', 'Peningkatan sumber daya'], a: 2,
  e: `Produktivitas (KBBI): kemampuan untuk menghasilkan sesuatu; daya produksi.` },
{ w: 'ppu1', t: 'Makna kata', d: 2, q: `Berikut ini adalah padanan kata yang dicetak tebal pada teks (**efisiensi**), *kecuali* ...`,
  o: ['Efektivitas', 'Ketepatan', 'Daya guna', 'Tepat guna', 'Produktif'], a: 4,
  e: `Efisiensi berarti ketepatan cara (usaha, kerja) dalam menjalankan sesuatu; daya guna; tepat guna. Dalam soal ini efektivitas dianggap padanan dekat. "Produktif" adalah kata sifat yang berarti mampu menghasilkan banyak, bukan padanan efisiensi.` },
{ w: 'ppu2', t: 'Hubungan antarparagraf', d: 2, q: `Hubungan antarparagraf yang tepat berdasarkan teks di atas adalah ...`,
  o: ['Paragraf kesatu merupakan penjelasan paragraf kedua', 'Paragraf kesatu merupakan pemerincian paragraf kedua', 'Paragraf kedua merupakan akibat paragraf kesatu', 'Paragraf kedua merupakan sebab paragraf kesatu', 'Paragraf kedua merupakan penjelasan salah satu manfaat dari topik paragraf kesatu'], a: 4,
  e: `Paragraf 1 menjelaskan apa itu diet keto dan cara kerjanya. Paragraf 2 menjelaskan satu manfaatnya, yaitu untuk penderita diabetes tipe 2.` },
{ w: 'ppu2', t: 'Gagasan utama', d: 2, q: `Ide pokok teks di atas ditunjukkan oleh kalimat ...`,
  o: ['Beragam manfaat diet keto', 'Diet keto dengan pola makan yang dilakukan dengan cara menerapkan pola makan rendah karbohidrat', 'Diet keto hampir mirip dengan diet Atkins, diet DEBM, dan diet LCHF', 'Diet keto bermanfaat untuk mengontrol gula darah pada penderita diabetes tipe 2', 'Diet keto dianggap dapat menurunkan berat badan dengan cepat'], a: 3,
  e: `Paragraf pertama mengantarkan konsep diet keto, sedangkan bagian inti yang dikembangkan adalah manfaatnya bagi penderita diabetes tipe 2 beserta cara memantau keamanannya. Teks tidak membahas "beragam" manfaat, hanya satu.` },
{ w: 'ppu2', t: 'Makna kata', d: 2, q: `Makna denotasi kata yang dicetak tebal pada teks di atas (**kontroversi**) adalah sebagai berikut, *kecuali* ...`,
  o: ['Perdebatan', 'Pertentangan', 'Perselisihan', 'Terjadinya pro dan kontra', 'Cedera pendapat'], a: 4,
  e: `Kontroversi berarti perdebatan, persengketaan, pertentangan, atau perselisihan pendapat (pro dan kontra). "Cedera" berarti luka atau cacat, sehingga "cedera pendapat" tidak bermakna kontroversi. Ungkapan yang benar adalah "silang pendapat".` },
{ w: 'ppu3', t: 'Struktur paragraf', d: 3, q: `Teks di atas merupakan dua paragraf. Paragraf kedua diawali dengan kalimat ke- ...`,
  o: ['(4)', '(5)', '(6)', '(7)', '(8)'], a: 2,
  e: `Kalimat (1)–(5) membahas pestisida sebagai alat utama petani dan bahayanya bagi kesehatan (keracunan, data WHO). Kalimat (6) membuka gagasan baru, yaitu dampak negatif pestisida berlebih terhadap lingkungan, kesehatan, dan keberlanjutan pertanian, yang kemudian dirinci oleh (7)–(11): residu di tanah, kesuburan tanah, resistensi OPT, dan kerusakan tanaman. Jadi paragraf kedua dimulai dari kalimat (6).
Catatan: kunci di bahan asli tertulis (4). Kalimat (4) diawali "Namun" dan merupakan lanjutan langsung kalimat (3), sehingga tidak tepat sebagai awal paragraf.` },
{ w: 'ppu3', t: 'Diksi', d: 1, q: `Kata yang tepat untuk melengkapi kekosongan pada kalimat ke-8 adalah ...`,
  o: ['Meningkatkan', 'Menimbulkan', 'Mengurangi', 'Memengaruhi', 'Memungkinkan'], a: 2,
  e: `Mikroorganisme bermanfaat mati, sehingga kesuburan tanah berkurang. Kata yang tepat: "mengurangi".` },
{ w: 'ppu3', t: 'Hubungan antarkalimat', d: 1, q: `Hubungan antara kalimat keempat dan kalimat ketiga adalah ...`,
  o: ['Pemerincian', 'Akibat-sebab', 'Sebab-akibat', 'Perbandingan', 'Pertentangan'], a: 4,
  e: `Kalimat (3) menyebut keunggulan pestisida, kalimat (4) diawali "Namun" dan menyebut bahayanya. Hubungannya pertentangan.` },
{ w: 'ppu4', t: 'Gagasan utama', d: 2, q: `Berdasarkan teks di atas, ide pokok terletak di kalimat ke- ...`,
  o: ['(1)', '(2)', '(3)', '(4)', '(5)'], a: 0,
  e: `Kalimat (1) memuat definisi akulturasi budaya yang menjadi topik seluruh teks; kalimat lain menjelaskan penyebab, sifat, dan dampaknya. Paragraf ini deduktif.` },
{ w: 'ppu4', t: 'Pembentukan kata', d: 2, q: `Berdasarkan teks di atas, kata *perbedaan* mengalami perubahan makna karena ...`,
  o: ['Pembentukan kata "perbedaan" merupakan contoh afiksasi dengan imbuhan prefiks "per-" dan sufiks "-an".', 'Pembentukan kata "perbedaan" merupakan contoh afiksasi dengan imbuhan prefiks "pe-".', 'Pembentukan kata "perbedaan" merupakan contoh afiksasi dengan imbuhan prefiks "peng-".', 'Pembentukan kata "perbedaan" merupakan contoh afiksasi yang hanya dengan imbuhan sufiks "-an".', 'Pembentukan kata "perbedaan" merupakan contoh afiksasi yang hanya dengan imbuhan prefiks "per-".'], a: 0,
  e: `per- + beda + -an → perbedaan (konfiks per-an), bermakna "hal berbeda". Perubahan makna terjadi karena afiksasi dengan per- dan -an.` },
{ w: 'ppu4', t: 'Makna kata', d: 2, q: `Makna kata *budaya* pada teks di atas adalah ...`,
  o: ['Sistem kompleks yang mencakup pengetahuan, kepercayaan, kesenian, moral, hukum, adat istiadat, serta segala kemampuan dan kebiasaan yang diperoleh manusia.', 'Pola atau cara hidup yang berkembang oleh sekelompok orang dan diwariskan kepada generasi selanjutnya.', 'Suatu perangkat rumit nilai-nilai yang dipolarisasikan oleh suatu citra yang mengandung pandangan atas keistimewaannya sendiri.', 'Keseluruhan sikap dan pola perilaku serta pengetahuan yang merupakan suatu kebiasaan yang diwariskan dan dimiliki oleh suatu anggota masyarakat tertentu.', 'Semua jawaban benar'], a: 4,
  e: `Keempat pilihan pertama adalah definisi budaya menurut para ahli (Tylor, Koentjaraningrat, dan lain-lain) yang semuanya sesuai konteks teks, yaitu cara hidup masyarakat yang diwariskan. Jadi semua jawaban benar.` },
{ w: 'ppu4', t: 'Makna kata', d: 2, q: `Berikut ini kata yang paling memiliki kesamaan makna dengan kata *modern* adalah ...`,
  o: ['Mutakhir', 'Terkini', 'Kontemporer', 'Futuristik', 'Canggih'], a: 0,
  e: `Modern (KBBI): terbaru; mutakhir. "Mutakhir" adalah padanan yang tercatat langsung di KBBI. Futuristik justru berorientasi ke masa depan, dan canggih lebih ke rumit atau berteknologi tinggi.` },
{ w: 'ppu5', t: 'Kepaduan paragraf', d: 2, q: `Kalimat yang kurang mendukung koherensi bacaan di atas adalah ...`,
  o: ['Ada yang memiliki jenis kulit normal, kering, berminyak, sensitif, atau kombinasi dari beberapa jenis kulit tersebut.', 'Agar wajah tetap bersih, Anda perlu mencuci wajah 2 kali sehari.', 'Kulit bersih adalah sesuatu yang didambakan semua orang Korea.', 'Membersihkan wajah pada pagi hari bertujuan untuk menghilangkan kotoran.', 'Menjelang tidur, wajah juga perlu dibersihkan dari make up.'], a: 2,
  e: `Teks membahas cara merawat kulit wajah secara umum untuk semua orang. Kalimat tentang "semua orang Korea" tiba-tiba mempersempit ke satu bangsa dan tidak berkaitan dengan kalimat sebelum atau sesudahnya.` },
{ w: 'ppu5', t: 'Kepaduan paragraf', d: 2, q: `Agar paragraf di atas menjadi logis, kalimat "Kulit bersih adalah sesuatu yang didambakan semua orang Korea." dapat diubah menjadi ...`,
  o: ['Orang Korea sangat menginginkan kulit bersih.', 'Dengan kulit wajah bersih, awet muda, dan cerah berseri, Anda bisa tampil menawan dan lebih percaya diri.', 'Orang Korea, salah satunya, tampil menawan dan lebih percaya diri dengan kulit bersih.', 'Orang Korea menjadi awet muda dan cerah berseri.', 'Dengan kulit wajah bersih, awet muda, dan cerah berseri, orang Korea bisa tampil menawan dan lebih percaya diri.'], a: 1,
  e: `Pengganti yang logis harus menyapa pembaca umum ("Anda", seperti kalimat lain di teks) dan melanjutkan manfaat merawat kulit. Pilihan yang masih menyebut orang Korea tetap tidak padu.` },
{ w: 'ppu5', t: 'Homonim', d: 2, q: `Kalimat yang menggunakan kata serupa dengan kata yang dicetak tebal pada teks (**tahu**), tetapi memiliki makna berbeda, adalah ...`,
  o: ['Adam tidak tahu-menahu kronologi pertikaian tadi malam.', 'Jeo memakan tahu pagi ini bersama kekasihnya.', '"Beri tahu aku!" ujarku dengan marah.', 'Pak Tono sudah tahu jadwal demonstrasi hari ini.', '"Tahu seperti itu, aku tidak akan memberitahumu."'], a: 1,
  e: `"Tahu" di teks bermakna mengerti/mengetahui. Pada kalimat "Jeo memakan tahu", tahu bermakna makanan dari kedelai. Bentuknya sama, maknanya berbeda (homonim). Kalimat lain tetap bermakna mengetahui.` },
{ w: 'ppu5', t: 'Struktur teks', d: 2, q: `Struktur teks paragraf pertama adalah ...`,
  o: ['Pernyataan umum/tesis', 'Rangkaian argumentasi', 'Fakta dan opini', 'Penegasan ulang', 'Kesimpulan'], a: 0,
  e: `Paragraf pertama membuka teks dengan pernyataan umum: merawat kulit dengan benar mencegah masalah kulit, dan jenis kulit berbeda-beda. Paragraf kedua baru merinci cara dan argumennya.` },
{ t: 'Bahasa buatan', d: 2, q: `Key dan Jeo berkomunikasi dengan bahasa buatan, di antaranya sebagai berikut.
Jeo minum teh: *wung sang ing*
Key minum kopi: *leng sang ong*
Besok kopi dijual: *ying ong suing*
"Besok Jeo minum kopi" diartikan sebagai ...`,
  o: ['ying wung sang ong', 'ying ong sang leng', 'leng ong ying suing', 'ying wung ong sang', 'ying sang wung ong'], a: 0,
  e: `Kata yang muncul bersama: minum = sang; kopi = ong; maka Jeo = wung, teh = ing, Key = leng, besok = ying, dijual = suing. Urutan kalimat mengikuti bahasa Indonesia: ying wung sang ong.` },
{ t: 'Bahasa buatan', d: 2, q: `Najwa dan Nada berkomunikasi dengan bahasa buatan, di antaranya sebagai berikut.
Jeruk rasanya manis diartikan sebagai *@_kinwus kilsny ncysky*
Apel rasanya enak diartikan sebagai *?nsuwn kilsny !mwinq*
Najwa makan apel diartikan sebagai *=nuebs \\*nwuna ?nsuwn*
Berdasarkan bahasa buatan di atas, "Najwa makan jeruk manis" diartikan sebagai ...`,
  o: ['=nuebs \\*nwuna ?nsuwn ncysky', '=nuebs ?nsuwn kilsny kilsny', '=nuebs \\*nwuna @_kinwus ncysky', '\\*nwuna @_kinwus ncysky =nuebs', '=nuebs kilsny ?nsuwn kilsny'], a: 2,
  e: `rasanya = kilsny; apel = ?nsuwn; jeruk = @_kinwus; manis = ncysky. Najwa makan = =nuebs *nwuna (urutan sama dengan bahasa Indonesia). Jadi: =nuebs *nwuna @_kinwus ncysky.` },
{ t: 'Bahasa buatan', d: 2, q: `Dalam bahasa buatan tertentu, PERGI diartikan sebagai 12345, JALAN diartikan sebagai 67879, dan ALERGI diartikan sebagai 782345.
Berdasarkan bahasa buatan tersebut, GILANG diartikan sebagai ...`,
  o: ['458794', '457948', '475974', '458974', '485749'], a: 0,
  e: `P=1, E=2, R=3, G=4, I=5, J=6, A=7, L=8, N=9 (cek ALERGI = 782345 ✓).
GILANG = G I L A N G = 4 5 8 7 9 4.` }
];
}
{
T.W.pbm1 = { judul: 'Torehan positif Pelita Air 2024', teks: `(1) Pelita air, salah satu anak usaha Pertamina, berhasil menutup 2024 dengan memperkuat posisinya di industri penerbangan domestik Indonesia melalui pertumbuhan signifikan dalam berbagai aspek operasional. (2) Mengoperasikan 12 armada Airbus A320, maskapai ini tercatat mengangkut 2.7 juta penumpang sepanjang 2024, meningkat sebesar 101% dibandingkan tahun sebelumnya. (3) Jumlah penerbangan juga melonjak hingga 97%, yaitu mencapai 18.796 penerbangan dengan kapasitas angkut sebesar 3,3 juta kursi. (4) Direktur Utama Pelita Air, Dendy Kurniawan, menyebutkan pada 2024 ini pihaknya telah membawa lebih banyak masyarakat Indonesia untuk merasakan pengalaman penerbangan yang nyaman dan handal.
(5) "Tren kenaikan jumlah penumpang hingga dua kali lipat ini mencerminkan kepercayaan yang semakin besar terhadap layanan kami," ujarnya dalam keterangan tertulis, Rabu (1/1). (6) Pelita Air juga mencatatkan peningkatan tingkat Seat Load Factor (SLF) menjadi 80,5%, mencerminkan efisiensi dan optimalisasi layanan yang terus ditingkatkan.
(7) Tingkat On-Time Performance (OTP) maskapai juga mencapai 94,3% pada 2024, menunjukkan komitmen maskapai terhadap ketepatan waktu dan kenyamanan pelanggan. (8) "Kami tidak hanya fokus pada pertumbuhan, … juga pada peningkatan standar keselamatan, kenyamanan dan ketepatan waktu," ujar Dendy. (9) Ia menambahkan, sebagai bagian dari strategi jangka panjang, Pelita Air terus berkomitmen menambah armada. (10) Pada 2025, pihaknya akan kembali menambah kapasitas dengan menunggu kedatangan 6 pesawat Airbus A320. (11) Di samping itu, perusahaan akan **terus mengoptimalkan** efisiensi operasional untuk memastikan ketepatan waktu penerbangan serta memberikan pengalaman terbaik bagi penumpang.
(Sumber: CNN Indonesia, 1 Januari 2025)` };
T.W.pbm2 = { judul: 'Anoreksia nervosa', teks: `(1) Anoreksia nervosa (AN) adalah gangguan makan yang ditandai dengan penolakan untuk mempertahankan berat badan yang sehat dan rasa takut yang berlebihan terhadap peningkatan berat badan akibat pencitraan diri yang menyimpang. (2) Pencitraan diri pada penderita AN dipengaruhi oleh bias kognitif (pola penyimpangan dalam menilai suatu situasi) dan mempengaruhi cara seseorang dalam berpikir serta mengevaluasi tubuh dan makanannya. (3) AN merupakan penyakit kompleks yang melibatkan komponen psikologikal, sosiologikal, dan fisiologikal. (4) Pada penderita AN ditemukan peningkatan rasio enzim hati ALT dan GGT, hingga disfungsi hati akut pada tingkat lanjut. (5) Seseorang yang menderita AN disebut sebagai anoreksik atau (lebih tidak umum) anorektik. (6) Istilah ini sering kali disebut menjadi *anorexia*, yang berarti **gejala** medis kehilangan nafsu makan. (7) AN bisa menuntun pada pemberhentian kerja organ-organ tubuh dan kematian.` };
T.W.pbm3 = { judul: 'Bendungan karet', teks: `(1) Bendungan di desa jatirogo tidak ada duanya di Indonesia. (2) Tubuh bendungan tersebut tersusun dari bantalan karet berisi air. (3) Tinggi permukaannya bisa diatur secara fleksibel, yang disebabkan oleh bahan penyusun yang terbuat dari karet. (4) Bila terjadi banjir, bantalan karet itu dikempiskan dan air bah lancar mengalir ke laut. (5) Sebaliknya, bila **volume** air sungai mengecil, tubuh bendungan diisi penuh sehingga tingginya mencapai 3 meter. (6) Sungai terbendung dan airnya dimanfaatkan sebagai air minum dan irigasi. (7) Air pasang dari laut akan terhambat dan mencemari sungai yang menjadi sumber utama air tawar masyarakat di sekitar sungai.` };
T.W.pbm4 = { judul: 'Aksi mahasiswa tolak UU TNI', teks: `(1) Sekelompok mahasiswa dari Universitas Muhammadiyah Bandung dan Universitas Islam Nusantara menggelar aksi unjuk rasa di depan Gedung DPRD Jawa Barat, Jalan Diponegoro, Kota Bandung, Senin (24/3). (2) Mengutip dari detikJabar, massa mahasiswa berorasi dengan menyuarakan agar militer dikembalikan ke barak. (3) Mereka juga membakar ban sebagai bentuk protes terhadap pengesahan UU TNI yang dilakukan rapat **paripurna** DPR pekan lalu. (4) Dalam aksinya, massa mahasiswa menuntut agar pengesahan Undang-Undang TNI dicabut karena dikhawatirkan dapat mengaktifkan kembali dwifungsi militer. (5) "Terkait pengesahan UU TNI, yang mungkin menurut kami secara terburu-buru. Mungkin revisi ini sudah ada sebelumnya dan pengesahannya terkesan terburu-buru dan membuat kami geram," kata John Wates, salah seorang mahasiswa. (6) "Sebetulnya ada beberapa aspek yang harusnya bisa didahulukan, tetapi UU TNI ini malah membuat beberapa posisi sipil itu bisa diambil sama TNI yang seharusnya hanya dilibatkan untuk perang," lanjutnya.
(Sumber: CNN Indonesia, 24 Maret 2025)` };
T.W.pbm5 = { judul: 'Deforestasi dan REDD+', teks: `(1) Dunia saat ini berpacu dengan deforestasi dan degredasi hutan sebagai upaya pengurangan emisi dalam mitigasi perubahan iklim. (2) Deforestasi dan degredasi hutan, menurut Intergovernmental Panel on Climate Change (IPCC) memberikan kontribusi global hingga mencapai 17% dari seluruh emisi gas rumah kaca yang berarti melebihi sektor transportasi dan peringkat ketiga setelah energi global (26%) dan sektor-sektor industri (19%), sedangkan lebih dari 60% dari emisi karbon di Indonesia dihasilkan dari deforestasi dan lahan gambut. (3) Tentu dengan besarnya sumbangsih degredasi hutan dan deforestasi terhadap kadar emisi gas rumah kaca merugikan seluruh umat manusia di dunia. (4) Negara-negara pemilik tutupan hutan memiliki potensi untuk berperan aktif mencegah adanya emisi gas rumah kaca melalui program pelestarian hutan dan kawasan lahan gambut yang kaya karbon. (5) Diperlukan pendekatan yang baru dan lebih efektif melalui REDD+. (6) Berbeda dengan konservasi hutan konvensional, REDD+ memberikan insentif finansial sebagai konversi penyimpanan karbon di hutan. (7) Dalam konteks Indonesia, pemerintah mempersiapkan peranti hukum nasional untuk mempersiapkan implementasi dari REDD+ di Indonesia. (8) Dalam tahap pelaksanaan REDD+ di Indonesia, saat ini telah memasuki fase kedua yang merupakan tahap kesiapan (*readiness*).
(Sumber: Wicaksono & Yurista, 2013, Jurnal Wilayah dan Lingkungan)` };
T.Q.PBM = [
{ w: 'pbm1', t: 'Ejaan (EYD V)', d: 2, q: `Pada paragraf 1 teks di atas, kalimat yang bebas dari kesalahan penulisan adalah ...`,
  o: ['Kalimat (1)', 'Kalimat (2)', 'Kalimat (3)', 'Kalimat (4)', 'Kalimat (2) dan (3)'], a: 2,
  e: `(1) "Pelita air" seharusnya "Pelita Air" (nama diri).
(2) "2.7 juta" seharusnya "2,7 juta" (desimal memakai koma).
(4) "handal" seharusnya "andal" (kata baku).
(3) tidak mengandung kesalahan.` },
{ w: 'pbm1', t: 'Konjungsi', d: 1, q: `Konjungsi yang tepat untuk melengkapi kalimat (8) teks di atas adalah ...`,
  o: ['maupun', 'tetapi', 'sehingga', 'namun', 'atau'], a: 1,
  e: `Pasangan konjungsi korelatif yang baku: "tidak hanya …, tetapi juga …". "Namun" tidak dipakai di tengah kalimat sebagai pasangan "tidak hanya".` },
{ w: 'pbm1', t: 'Frasa', d: 2, q: `Frasa **terus mengoptimalkan** pada kalimat (11) berpola sama dengan frasa ...`,
  o: ['optimalisasi layanan', 'pengalaman terbaik', 'kenyamanan pelanggan', 'kembali menambah', 'peningkatan standar'], a: 3,
  e: `"terus mengoptimalkan" = keterangan (adverbia) + verba, yaitu frasa verbal. Yang berpola sama: "kembali menambah" (adverbia + verba). Pilihan lain frasa nomina.` },
{ w: 'pbm2', t: 'Ejaan (EYD V)', d: 2, q: `Dalam teks di atas, kalimat manakah yang memuat pengimbuhan yang salah?`,
  o: ['Kalimat (1)', 'Kalimat (2)', 'Kalimat (4)', 'Kalimat (6)', 'Kalimat (7)'], a: 1,
  e: `Kalimat (2) memuat "mempengaruhi". Bentuk baku: "memengaruhi", karena fonem /p/ pada kata dasar "pengaruh" luluh saat mendapat prefiks meN-.` },
{ w: 'pbm2', t: 'Struktur kalimat', d: 3, q: `Manakah kalimat berikut ini yang berpola sama dengan kalimat (3) teks di atas?`,
  o: ['Rina menulis surat untuk ibunya dengan penuh kasih sayang.', 'Umar dan Said pergi ke luar negeri selama liburan tengah semester.', 'Puncak Jaya adalah puncak gunung tertinggi di Indonesia dengan ketinggian 4.884 meter.', 'Industri farmasi itu mendapatkan sertifikat CDOB dari BPOM.', 'Masalah Hak Asasi Manusia (HAM) itu dibahas dalam jurnal internasional.'], a: 2,
  e: `Kalimat (3): AN (S) / merupakan (P, kopula) / penyakit kompleks yang melibatkan … (Pel nomina).
Pola sama: Puncak Jaya (S) / adalah (P) / puncak gunung tertinggi di Indonesia … (Pel nomina). Kalimat lain memakai verba transitif/intransitif biasa atau pasif.` },
{ w: 'pbm2', t: 'Makna kata', d: 1, q: `Kata **gejala** dalam kalimat (6) teks di atas bermakna sama dengan kata ...`,
  o: ['penyakit', 'diagnosis', 'cedera', 'rehabilitasi', 'tanda'], a: 4,
  e: `Gejala (KBBI): keadaan yang menjadi tanda akan timbulnya sesuatu. Sinonimnya: tanda.` },
{ w: 'pbm3', t: 'Ejaan (EYD V)', d: 1, q: `Kalimat dalam teks di atas yang memuat penulisan yang salah ditunjukkan dalam ...`,
  o: ['Kalimat (1)', 'Kalimat (2)', 'Kalimat (3)', 'Kalimat (5)', 'Kalimat (6)'], a: 0,
  e: `"desa jatirogo" seharusnya "Desa Jatirogo": nama geografi dan unsur nama wilayah yang diikuti nama diri ditulis dengan huruf kapital.` },
{ w: 'pbm3', t: 'Ejaan (EYD V)', d: 2, q: `Penulisan kata yang bercetak tebal pada kalimat (5) (**volume**) seharusnya ...`,
  o: ['Digarisbawahi dan ditebalkan', 'Diawali huruf kapital', 'Ditulis dengan huruf miring', 'Tidak perlu diperbaiki', 'Digarisbawahi'], a: 3,
  e: `"Volume" sudah menjadi kata baku bahasa Indonesia (terdaftar di KBBI), bukan kata asing, dan berada di tengah kalimat. Jadi tidak perlu diperbaiki.` },
{ w: 'pbm4', t: 'Ejaan (EYD V)', d: 2, q: `Kata yang seharusnya ditulis dengan huruf miring dalam teks di atas adalah ...`,
  o: ['Universitas Muhammadiyah Bandung pada kalimat (1)', 'detikJabar pada kalimat (2)', 'dwifungsi pada kalimat (4)', 'DPR pada kalimat (3)', 'John Wates pada kalimat (5)'], a: 1,
  e: `Huruf miring dipakai untuk menuliskan judul buku, nama majalah, atau nama surat kabar/media yang dikutip. detikJabar adalah nama media. Nama lembaga, singkatan, dan nama orang tidak dimiringkan.` },
{ w: 'pbm4', t: 'Struktur kalimat', d: 2, q: `Pada kalimat (3), apa yang menjadi inti kalimat?`,
  o: ['Mereka juga membakar.', 'Mereka membakar ban.', 'Protes pengesahan UU TNI.', 'Mereka protes terhadap DPR.', 'Rapat DPR pekan lalu.'], a: 1,
  e: `Inti kalimat = unsur wajib: S (Mereka) + P (membakar) + O (ban). "membakar" verba transitif sehingga objek wajib hadir. "juga" dan keterangan "sebagai bentuk protes…" bukan inti.` },
{ w: 'pbm4', t: 'Makna kata', d: 2, q: `Kata yang bercetak tebal dalam teks di atas (**paripurna**) bersinonim dengan kata ...`,
  o: ['pleno', 'pidana', 'terbatas', 'parsial', 'sidang'], a: 0,
  e: `Rapat paripurna = rapat lengkap yang dihadiri seluruh anggota, sama dengan rapat pleno.` },
{ w: 'pbm4', t: 'Tanda baca', d: 3, q: `Penggunaan tanda koma (,) yang tidak tepat dalam teks di atas adalah ...`,
  o: ['setelah frasa Jalan Diponegoro pada kalimat (1)', 'setelah kata detikJabar pada kalimat (2)', 'setelah kata aksinya pada kalimat (4)', 'setelah frasa UU TNI pada kalimat (5)', 'setelah kata perang pada kalimat (6)'], a: 3,
  e: `"Terkait pengesahan UU TNI, yang mungkin menurut kami…" Koma itu memisahkan keterangan dari kata "yang" yang seharusnya langsung menerangkan. Koma setelah Jalan Diponegoro (unsur alamat), setelah detikJabar dan aksinya (keterangan di awal kalimat), dan sebelum petik penutup sudah tepat.` },
{ t: 'Imbuhan', d: 2, q: `Dosen kami adalah seorang pria **berkumis** yang selalu memakai kacamata.
Makna imbuhan *ber-* pada kata bercetak tebal di atas sama dengan makna imbuhan *ber-* pada kalimat ...`,
  o: ['Setiap pagi, mereka bersepeda keliling taman untuk menyegarkan badan.', 'Dia tampak bersedih setelah mendengar kabar kehilangan sahabatnya.', 'Kucing itu terlihat asyik bermain dengan gulungan benang.', 'Pohon mangga di halaman rumah itu sudah mulai berbuah.', 'Gadis bermata biru itu tampak memikat dengan senyum manisnya.'], a: 4,
  e: `berkumis = mempunyai kumis (bagian tubuh). bermata biru = mempunyai mata biru.
bersepeda = mengendarai; bersedih = dalam keadaan; bermain = melakukan; berbuah = menghasilkan.` },
{ w: 'pbm5', t: 'Pemahaman isi', d: 1, q: `Pernyataan yang tidak sesuai dengan isi teks di atas adalah ...`,
  o: ['Menurut IPCC, deforestasi dan degradasi hutan memberikan kontribusi global terhadap emisi gas rumah kaca hingga di atas 15%.', 'REDD+ menawarkan pendekatan yang berbeda dari konservasi hutan konvensional dengan memberikan insentif finansial.', 'Negara dengan tutupan hutan luas memiliki peran strategis dalam menekan emisi gas rumah kaca melalui pelestarian ekosistem hutan.', 'Dalam pelaksanaan REDD+ di Indonesia, saat ini masih berada pada tahap pertama.', 'Indonesia telah mempersiapkan peranti hukum nasional untuk mendukung implementasi REDD+.'], a: 3,
  e: `Kalimat (8) menyatakan REDD+ di Indonesia sudah memasuki fase kedua (tahap kesiapan), bukan tahap pertama.` },
{ w: 'pbm5', t: 'Tanda baca', d: 2, q: `Perbaikan yang harus dilakukan pada kalimat (2) agar sesuai dengan kaidah penulisan dalam bahasa Indonesia adalah ...`,
  o: ['Mengganti tanda baca koma sebelum kata "sedangkan" menjadi titik', 'Tulisan "Satuan Tugas dan Kelompok Kerja REDD" ditulis miring', 'Meletakkan tanda baca koma setelah "IPCC"', 'Tulisan "Intergovernmental Panel on Climate Change" ditulis miring', 'Penulisan simbol "%" ditulis menggunakan "persen"'], a: 2,
  e: `Keterangan sisipan "menurut Intergovernmental Panel on Climate Change (IPCC)" diapit koma. Koma pembuka sudah ada, tetapi koma penutup setelah "(IPCC)" belum ada. Nama lembaga asing tidak dimiringkan, dan "sedangkan" memang didahului koma.` },
{ w: 'pbm5', t: 'Kata baku', d: 1, q: `Kata yang tidak baku pada teks di atas adalah ...`,
  o: ['degredasi', 'emisi', 'konservasi', 'peranti', 'deforestasi'], a: 0,
  e: `Bentuk baku: degradasi (dari *degradation*).` },
{ w: 'pbm5', t: 'Struktur kalimat', d: 2, q: `Pada kalimat (7), apa yang menjadi inti kalimat?`,
  o: ['konteks Indonesia', 'pemerintah mempersiapkan', 'pemerintah mempersiapkan peranti', 'peranti hukum dan kebijakan', 'kebijakan implementasi REDD+'], a: 2,
  e: `S = pemerintah, P = mempersiapkan (verba transitif), O = peranti (hukum nasional). Inti kalimat: pemerintah mempersiapkan peranti. "Dalam konteks Indonesia" dan "untuk mempersiapkan…" adalah keterangan.` },
{ t: 'Kalimat efektif', d: 2, q: `Kalimat di bawah ini yang bukan merupakan kalimat efektif adalah ...`,
  o: ['Adi menepati janjinya dengan memberikan makanan kepada anak yatim.', 'Dokter memberikan diagnosis yang akurat setelah memeriksa kondisi pasien.', 'Peneliti melakukan analisis uji untuk menemukan pola yang relevan.', 'Andi menunjukkan tekad yang besar untuk menjadi atlet profesional sejak kecil.', 'Dalam persidangan hari ini membahas masalah pembagian hak asuh anak.'], a: 4,
  e: `"Dalam persidangan hari ini membahas …" tidak bersubjek karena kata depan "dalam" membuat frasa itu menjadi keterangan. Perbaikan: "Persidangan hari ini membahas …" atau "Dalam persidangan hari ini dibahas …".` },
{ t: 'Fakta & opini', d: 1, q: `Di antara kalimat berikut ini, manakah yang tidak termasuk kalimat opini?`,
  o: ['Film ini sangat menarik karena alur ceritanya penuh dengan kejutan yang tidak terduga.', 'Membaca buku setiap hari dapat membuat seseorang lebih cerdas dan kreatif.', 'Indonesia terletak di kawasan Cincin Api Pasifik, yang menyebabkan sering terjadi aktivitas vulkanik dan gempa bumi.', 'Investasi asing yang masuk ke Indonesia akan lebih bermanfaat jika diarahkan ke sektor industri.', 'Digitalisasi UMKM dapat menjadi solusi efektif untuk meningkatkan perekonomian Indonesia.'], a: 2,
  e: `Letak Indonesia di Cincin Api Pasifik adalah fakta geografis yang dapat dibuktikan. Kalimat lain berisi penilaian atau anggapan (menarik, lebih cerdas, lebih bermanfaat, solusi efektif).` },
{ t: 'Kata baku', d: 1, q: `Kalimat di bawah ini yang menggunakan kata baku adalah ...`,
  o: ['Ibu pergi ke apotik untuk membeli obat flu yang diresepkan oleh dokter.', 'Dokter tersebut diadili karena diduga melakukan malpraktek kepada pasien.', 'Laras tinggal di sebuah komplek perumahan yang asri dan ramah lingkungan.', 'Setelah impiannya tercapai, ia segera menunaikan nazar dengan berpuasa.', 'Berbuka puasa dengan kurma dan air putih dianggap lebih afdol.'], a: 3,
  e: `Bentuk baku: apotek, malapraktik, kompleks, afdal. "Nazar" sudah baku.` }
];
}
{
const DS = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const NO4 = ['(1), (2), dan (3) yang benar', '(1) dan (3) yang benar', '(2) dan (4) yang benar', 'Hanya (4) yang benar', 'Semua pernyataan benar'];
T.Q.PK = [
{ t: 'Fungsi', d: 2, q: `Fungsi $f^{-1}$ merupakan invers fungsi $f$, dengan $f(2x+7)=\\dfrac{2x+3}{7-4x}$. Nilai dari $f^{-1}(-7)$ adalah ...`,
  o: ['2', '3', '5', '7', '11'], a: 4,
  e: `$f^{-1}(-7)=t$ berarti $f(t)=-7$. Misalkan $t=2x+7$:
$\\dfrac{2x+3}{7-4x}=-7 \\Rightarrow 2x+3=-49+28x \\Rightarrow 52=26x \\Rightarrow x=2$.
Maka $t=2(2)+7=11$.` },
{ t: 'Eksponen & logaritma', d: 3, q: `Jika $a={}^9\\log 36+{}^3\\log 16\\cdot{}^4\\log\\left(\\tfrac{3}{2}\\sqrt2\\right)$, maka nilai dari $2a-8$ adalah ...`,
  o: ['$3$', '$2$', '$-2$', '$-3$', '$-4$'], a: 2,
  e: `\${}^9\\log 36={}^3\\log 6$.
\${}^3\\log 16\\cdot{}^4\\log\\left(\\tfrac32\\sqrt2\\right)=2\\cdot{}^3\\log4\\cdot{}^4\\log\\left(\\tfrac32\\sqrt2\\right)=2\\cdot{}^3\\log\\left(\\tfrac32\\sqrt2\\right)={}^3\\log\\tfrac{9}{2}$.
$a={}^3\\log\\left(6\\cdot\\tfrac92\\right)={}^3\\log27=3$, sehingga $2a-8=-2$.` },
{ t: 'Peluang', d: 2, q: `Dua mata dadu dilempar secara bersama. Peluang mata dadu berjumlah 7 dengan mata dadu kedua tidak lebih besar dari mata dadu pertama adalah ...`,
  o: ['$\\frac{7}{36}$', '$\\frac{1}{12}$', '$\\frac{1}{6}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'], a: 1,
  e: `Pasangan (dadu 1, dadu 2) berjumlah 7 dengan dadu 2 ≤ dadu 1: (4,3), (5,2), (6,1). Ada 3 dari 36 kemungkinan, jadi peluangnya $\\frac{3}{36}=\\frac1{12}$.` },
{ t: 'Barisan & deret', d: 3, q: `Diketahui suatu barisan aritmetika dengan nilai suku ke-7 adalah 41. Berapakah banyak suku pada barisan tersebut?
Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Suku ke-3 barisan tersebut adalah 17.
(2) Jumlah suku ke-2 dan suku ke-$n$ barisan tersebut adalah 100.`,
  o: DS, a: 2,
  e: `$U_7=a+6b=41$.
(1) saja: $a+2b=17$ memberi $b=6, a=5$, tetapi suku terakhir tidak diketahui, jadi banyak suku belum bisa ditentukan.
(2) saja: $U_2+U_n=100$, tetapi $a$ dan $b$ belum diketahui.
Bersama: $U_2=11$, sehingga $U_n=89=5+(n-1)6 \\Rightarrow n=15$. Keduanya bersama cukup.` },
{ t: 'Fungsi kuadrat', d: 2, q: `Diketahui grafik fungsi $f$ terbentuk dengan rumus $f(x)=x^2+9x-36$. Pernyataan yang benar ditunjukkan oleh nomor ...
(1) Titik potong terhadap sumbu $x$ adalah $(-3,0)$ dan $(12,0)$.
(2) Titik potong terhadap sumbu $y$ adalah $(0,-36)$.
(3) Sumbu simetri grafik fungsi tersebut adalah $x=7$.
(4) Nilai minimum dari grafik fungsi tersebut adalah $-\\frac{225}{4}$.`,
  o: NO4, a: 2,
  e: `$x^2+9x-36=(x+12)(x-3)$, akar $-12$ dan $3$, jadi (1) salah.
$f(0)=-36$, jadi (2) benar.
Sumbu simetri $x=-\\frac{9}{2}$, jadi (3) salah.
Nilai minimum $=-\\frac{D}{4a}=-\\frac{81+144}{4}=-\\frac{225}{4}$, jadi (4) benar.` },
{ t: 'Fungsi kuadrat', d: 2, q: `Diketahui grafik $g(x)=(x-2)^2-3$ digeser sejauh 1 satuan ke kiri dan 5 satuan ke atas menghasilkan grafik fungsi $y=f(x)$ yang memotong sumbu $y$ dengan ordinat 3. Perhatikan pernyataan berikut.
(1) Nilai minimum fungsi $f(x)$ adalah 2.
(2) Grafik fungsi $f(x)$ melalui titik $(-1,6)$.
(3) Fungsi $f(x)$ memiliki 2 akar berbeda.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: ['Benar, Benar, Benar', 'Benar, Benar, Salah', 'Benar, Salah, Salah', 'Salah, Benar, Salah', 'Salah, Salah, Benar'], a: 1,
  e: `Geser 1 ke kiri: ganti $x$ dengan $x+1$; geser 5 ke atas: tambah 5.
$f(x)=(x-1)^2+2$ (cek: $f(0)=3$ ✓).
(1) Minimum 2: benar. (2) $f(-1)=4+2=6$: benar. (3) $(x-1)^2+2>0$ selalu, tidak punya akar real: salah.` },
{ t: 'Peluang', d: 3, q: `Terdapat 2 buah kotak, yaitu kotak A dan kotak B. Kotak A berisi 7 bola putih dan 3 bola biru, sedangkan kotak B berisi 3 bola putih dan 2 bola biru. Dari setiap kotak masing-masing akan diambil satu bola secara acak.
Berdasarkan informasi di atas, berapakah banyak dari empat pernyataan berikut yang bernilai benar?
(1) Peluang terambilnya bola berwarna biru dari kedua kotak kurang dari $\\frac{2}{27}$.
(2) Peluang terambilnya bola berwarna putih dari kedua kotak kurang dari $\\frac45$.
(3) Peluang terambilnya bola berwarna sama pada kedua kotak lebih dari $\\frac38$.
(4) Peluang terambilnya bola berwarna berbeda pada kedua kotak adalah $\\frac{9}{20}$.`,
  o: ['0', '1', '2', '3', '4'], a: 2,
  e: `P(biru, biru) $=\\frac{3}{10}\\cdot\\frac25=\\frac{6}{50}=0{,}12$. Karena $\\frac{2}{27}\\approx0{,}074$, (1) salah.
P(putih, putih) $=\\frac7{10}\\cdot\\frac35=0{,}42<0{,}8$: (2) benar.
P(sama) $=0{,}12+0{,}42=0{,}54>0{,}375$: (3) benar.
P(beda) $=1-0{,}54=0{,}46\\neq0{,}45$: (4) salah.
Ada 2 pernyataan benar.` },
{ t: 'Kaidah pencacahan', d: 2, q: `Diketahui akan dibuat nomor antrean yang terdiri dari 3 angka dari bilangan asli kurang dari 8. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas P dan Q berikut yang benar?
| P | Q |
|---|---|
| Banyak nomor antrean jika bilangan yang terbentuk adalah bilangan genap | Banyak nomor antrean jika bilangan yang terbentuk kurang dari 400 |`,
  o: ['P lebih besar dari Q', 'P lebih kecil dari Q', 'P sama dengan Q', '2P sama dengan Q', 'Tidak dapat ditentukan karena informasi yang dibutuhkan tidak cukup'], a: 2,
  e: `Angka yang tersedia: 1–7 (boleh berulang, karena nomor antrean).
P: angka satuan genap (2, 4, 6): $7\\times7\\times3=147$.
Q: angka ratusan 1, 2, atau 3: $3\\times7\\times7=147$.
P = Q.` },
{ t: 'Persamaan garis', d: 2, q: `Diketahui garis $l$ dan $k$ saling tegak lurus. Garis $l$ memiliki gradien $-\\frac12$ dan berpotongan dengan garis $k$ di titik $(2,3)$. Koordinat titik berikut yang terletak pada garis $k$ ditunjukkan oleh nomor ...
(1) $(3,5)$
(2) $(-1,-3)$
(3) $(6,11)$
(4) $(2,5)$`,
  o: NO4, a: 0,
  e: `Gradien $k=2$ (tegak lurus: $m_1m_2=-1$). Garis $k$: $y-3=2(x-2)\\Rightarrow y=2x-1$.
$(3,5)$ ✓, $(-1,-3)$ ✓, $(6,11)$ ✓, $(2,5)$ ✗ (seharusnya $y=3$).` },
{ t: 'Geometri ruang', d: 3, img: 'assets/img/to1/pk10.png', q: `Sebuah kerucut dimasukkan ke dalam balok (seperti pada gambar). Luas permukaan balok diketahui sebesar 1.568 cm², sedangkan kerucut memiliki tinggi sama dengan tiga kali jari-jarinya.
Perhatikan pernyataan berikut.
(1) Panjang balok adalah 14 cm.
(2) Volume balok tersebut adalah 4.016 cm³.
(3) Volume balok tanpa kerucut adalah 3.038 cm³.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: ['Benar, Benar, Benar', 'Benar, Salah, Benar', 'Benar, Benar, Salah', 'Salah, Salah, Benar', 'Salah, Benar, Salah'], a: 1,
  e: `Alas kerucut menyinggung sisi alas balok, jadi alas balok persegi bersisi $2r$, dan tinggi balok $=3r$.
Luas permukaan $=2(2r)^2+4(2r)(3r)=32r^2=1568\\Rightarrow r=7$.
(1) Panjang $=14$ cm: benar.
(2) Volume $=14\\cdot14\\cdot21=4.116$ cm³, bukan 4.016: salah.
(3) Volume kerucut $=\\frac13\\cdot\\frac{22}{7}\\cdot49\\cdot21=1.078$; $4.116-1.078=3.038$: benar.` },
{ t: 'Pertidaksamaan', d: 2, q: `Diketahui pertidaksamaan linear sebagai berikut.
$2x+5y\\le20 \\qquad 3x+8y\\ge14$
Pertidaksamaan tersebut memiliki solusi $x$ dan $y$. Hasil jumlah seluruh bilangan bulat $x$ yang memenuhi jika $y=2$ dengan $x<y$ adalah ...`,
  o: ['$-1$', '$0$', '$1$', '$3$', '$15$'], a: 2,
  e: `Untuk $y=2$: $2x+10\\le20\\Rightarrow x\\le5$ dan $3x+16\\ge14\\Rightarrow x\\ge-\\frac23$. Ditambah $x<2$, bilangan bulatnya 0 dan 1. Jumlah = 1.` },
{ t: 'Fungsi komposisi', d: 2, q: `Jika fungsi $f$ dan $g$ didefinisikan dengan $f(x)=2x-7$ dan $g(x)=x^2+2$, maka nilai dari
$$\\frac{(g\\circ f)(3)}{(g\\circ f\\circ g\\circ f)(3)}-(f\\circ g\\circ f)(3)=\\dots$$`,
  o: ['0', '1', '2', '3', '4'], a: 2,
  e: `$f(3)=-1$, $g(-1)=3$, jadi $(g\\circ f)(3)=3$.
$(f\\circ g\\circ f)(3)=f(3)=-1$, lalu $(g\\circ f\\circ g\\circ f)(3)=g(-1)=3$.
Hasil: $\\frac33-(-1)=2$.` },
{ t: 'Operasi bilangan', d: 2, q: `Diketahui operasi ⊠ dan ⊞ yang didefinisikan sebagai berikut.
$a\\boxtimes b=3a+|a-b|-2 \\qquad c\\boxplus d=\\dfrac{c}{d}-2d$
Berdasarkan definisi operasi di atas, nilai dari $2\\boxtimes(|6\\boxplus3|)$ adalah ...`,
  o: ['2', '6', '10', '14', '18'], a: 1,
  e: `$6\\boxplus3=\\frac63-6=-4$, maka $|-4|=4$.
$2\\boxtimes4=3(2)+|2-4|-2=6+2-2=6$.` },
{ t: 'Trigonometri', d: 3, q: `Diketahui $\\sin A=\\frac34$ dengan sudut $A$ terletak di kuadran II. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas P dan Q berikut yang benar?
| P | Q |
|---|---|
| $\\cos^2 2A$ | $\\dfrac{2\\tan A}{\\sec A}$ |`,
  o: ['$P>Q$', '$P<Q$', '$P=Q$', 'Tidak dapat ditentukan karena informasi yang dibutuhkan tidak cukup'], a: 1,
  e: `$\\cos2A=1-2\\sin^2A=1-\\frac{18}{16}=-\\frac18$, sehingga $P=\\frac1{64}$.
$Q=\\dfrac{2\\tan A}{\\sec A}=2\\tan A\\cos A=2\\sin A=\\frac32$.
Jadi $P<Q$.` },
{ t: 'Statistika', d: 2, q: `Kepala posyandu melakukan pendataan terhadap berat badan 10 orang anak. Tujuh orang di antaranya memiliki berat badan 18, 16, 15, 18, 20, 22, dan 21 kg. Dari data berat badan 10 orang tersebut, nilai median terkecil yang mungkin adalah ...`,
  o: ['15', '16', '17', '18', '19'], a: 2,
  e: `Urutkan tujuh data: 15, 16, 18, 18, 20, 21, 22. Median 10 data = rata-rata data ke-5 dan ke-6. Agar median sekecil mungkin, tiga data lain dibuat lebih kecil dari 15, sehingga urutannya: x, x, x, 15, 16, 18, 18, 20, 21, 22.
Median $=\\frac{16+18}{2}=17$.` },
{ t: 'Kecukupan data', d: 3, img: 'assets/img/to1/pk16.png', q: `Perhatikan gambar berikut ini!
Diketahui persegi ABCD memuat persegi EFGH di dalamnya dengan titik sudut berada tepat di tengah sisi-sisi persegi ABCD. Kemudian, di dalamnya lagi terdapat persegi IJKL yang titik sudutnya berada di tengah sisi-sisi persegi EFGH. Berapakah luas daerah yang diarsir?
Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Luas persegi ABCD adalah 64 cm².
(2) Panjang garis JL adalah 3 cm.`,
  o: DS, a: 3,
  e: `Persegi yang titik sudutnya di tengah sisi persegi lain luasnya setengah. Jadi [EFGH] = ½[ABCD], [IJKL] = ¼[ABCD], dan luas arsir = [EFGH] − [IJKL] = ¼[ABCD] = [IJKL].
(1) saja: arsir = ¼ × 64 = 16 cm². Cukup.
(2) saja: JL diagonal IJKL, luas IJKL = ½ × 3² = 4,5 cm² = luas arsir. Cukup.
Masing-masing cukup.` },
{ t: 'Matriks', d: 2, q: `Diketahui matriks $A=\\begin{pmatrix}2&-1\\\\x&5\\end{pmatrix}$ dan $B=\\begin{pmatrix}4&-3\\\\2&-2\\end{pmatrix}$. Jika $|A^TB^{-1}|=-4$, maka nilai $x=\\dots$`,
  o: ['$3$', '$2$', '$0$', '$-2$', '$-3$'], a: 3,
  e: `$|A^TB^{-1}|=\\dfrac{|A|}{|B|}$. $|A|=10+x$, $|B|=-8+6=-2$.
$\\dfrac{10+x}{-2}=-4\\Rightarrow10+x=8\\Rightarrow x=-2$.` },
{ t: 'Logika algoritma', d: 2, img: 'assets/img/to1/pk18.png', q: `Perhatikan flowchart berikut untuk menjawab soal nomor 18–20!
Keterangan: KPK$(y,z)$ menyatakan kelipatan persekutuan terkecil $y$ dan $z$. Nilai $m$ dan $n$ merupakan bilangan asli yang memenuhi kedua kondisi berikut.
• Jika input $x=2$, maka nilai $w=4$.
• Jika input $x=6$, maka nilai $w=30$.
Jika nilai yang diinput $x=2$, maka nilai $n$ adalah ...`,
  o: ['1', '2', '3', '4', '5'], a: 1,
  e: `$x=2\\Rightarrow y=7$, tidak habis dibagi 3, maka $w=\\frac{2y-3x}{n}=\\frac{14-6}{n}=\\frac8n=4$, sehingga $n=2$.` },
{ t: 'Logika algoritma', d: 3, img: 'assets/img/to1/pk18.png', q: `(Gunakan flowchart soal nomor 18.) Jika nilai yang diinput $x=6$, maka nilai $m$ adalah ...`,
  o: ['2', '3', '6', '8', '10'], a: 3,
  e: `$x=6\\Rightarrow y=15$, habis dibagi 3, maka $z=\\frac{2(15)}{3}-m=10-m$ dan $w=\\text{KPK}(15,z)=30$.
$z$ harus pembagi 30 yang membuat KPK dengan 15 sama dengan 30: $z\\in\\{2,6,10,30\\}$, sehingga $m\\in\\{8,4,0,-20\\}$. Bilangan asli di pilihan jawaban: $m=8$ (cek: $z=2$, KPK(15, 2) = 30 ✓).` },
{ t: 'Logika algoritma', d: 2, img: 'assets/img/to1/pk18.png', q: `(Gunakan flowchart soal nomor 18.) Jika nilai yang diinput $x=8$, maka nilai $w$ adalah ...`,
  o: ['4', '5', '6', '7', '8'], a: 3,
  e: `$x=8\\Rightarrow y=19$, tidak habis dibagi 3, maka $w=\\frac{2(19)-3(8)}{n}=\\frac{14}{2}=7$ (dengan $n=2$ dari soal 18).` }
];
}
{
T.W.lbi1 = { judul: 'Daya saing pendidikan tinggi', teks: `Pemerintah Indonesia melalui Peraturan Menteri Pendidikan dan Kebudayaan (Permendikbud) No 10/2021 tentang Norma, Standar, Prosedur, dan Kriteria Perizinan Berusaha Berbasis Risiko untuk Satuan Pendidikan Formal di Kawasan Ekonomi Khusus, telah mengatur secara jelas tentang prosedur pembukaan PTLN di Indonesia. Aturan ini sendiri sudah mengalami beberapa kali revisi sejak pertama kali dikeluarkan pada tahun 2018. Dalam peraturan tersebut, disebutkan bahwa ada beberapa persyaratan yang harus dipenuhi oleh universitas luar negeri yang ingin membuka cabang di Indonesia, seperti peringkat universitas atau program studi yang ditawarkan.
Meskipun perlu waktu untuk mengetahui apakah PTLN ini akan sukses atau tidak, saya melihatnya sebagai sebuah peluang yang sangat baik. Hal ini memberikan kesempatan bagi masyarakat Indonesia untuk belajar di kampus-kampus terbaik dunia tanpa harus pergi jauh ke luar negeri.
Fenomena internasionalisasi atau globalisasi pendidikan yang kini menjadi **tren** global memang sangat penting bagi dunia pendidikan internasional. Kehadiran PTLN di Indonesia tentunya akan menambah nilai lebih bagi mahasiswa Indonesia yang ingin merasakan pengalaman belajar di universitas dengan reputasi internasional. Namun, jika dibandingkan dengan negara-negara tetangga seperti Singapura dan Malaysia, Indonesia tampaknya sedikit tertinggal dalam hal ini. Kedua negara tersebut sudah lama memiliki kampus asing yang beroperasi di wilayah mereka.
Pendidikan tinggi di Singapura dan Malaysia telah berkembang menjadi industri besar yang menarik banyak perhatian, bahkan mahasiswa asing, termasuk dari Indonesia, dengan sangat mudah dapat ditemui di kampus-kampus mereka dan menjadikan Singapura dan Malaysia menjadi tujuan belajar mahasiswa asing.
Indonesia sebenarnya sudah melakukan berbagai terobosan dalam beberapa tahun terakhir untuk mendorong internasionalisasi pendidikan, seperti program mobilitas mahasiswa, program *visiting professor*, serta pemberian beasiswa bagi mahasiswa asing yang ingin belajar bahasa Indonesia. Namun, jumlahnya masih tergolong sedikit jika dibandingkan dengan negara seperti Singapura atau Malaysia. Oleh karena itu, Indonesia masih memerlukan inovasi dan terobosan lebih lanjut untuk menarik mahasiswa asing agar mau belajar di Indonesia.
(Sumber: cnbcindonesia.com, opini)` };
T.W.lbi2 = { judul: 'Kepuasan publik 100 hari pemerintahan', teks: `Tiga bulan sudah Prabowo-Gibran memimpin negeri ini, sejumlah kebijakan yang ditelurkan dari kabinet yang mereka bangun memunculkan sejumlah efek besar kepada masyarakat. Bukan **isapan jempol** belaka, oleh berbagai peraturan serta stimulus yang ada, masyarakat memberikan skor kepuasan yang cukup tinggi bagi mereka.
Berdasarkan hasil Survei Litbang Kompas terbaru, kinerja Prabowo-Gibran di 100 hari pertama mendapatkan skor 80,9%. Mengutip detikNews, derajat kepuasan terhadap 100 hari kinerja pemerintahan Prabowo-Gibran berdasarkan status sosial ekonomi responden bervariasi. Namun dari hasil yang ada, dapat dilihat jika semakin tinggi status sosial ekonomi seseorang, semakin rendah tingkat kepuasan mereka. Detail tersebut antara lain sebagai berikut:
| Status Sosial | Puas | Tidak Puas |
|---|---|---|
| Kalangan bawah | 84,7% | 15,3% |
| Kalangan menengah bawah | 81,4% | 18,6% |
| Kalangan menengah atas | 75,3% | 24,7% |
| Kalangan atas | 67,9% | 32,1% |
Seperti diketahui, dalam tiga bulan terakhir sejumlah kebijakan digelontorkan oleh pemerintah. Dalam bidang ekonomi, sejumlah pihak menyambut gembira dengan adanya kenaikan Upah Minimum Provinsi (UMP) sebanyak 6.5% di awal mereka menjabat. Sebulan kemudian, Prabowo kembali memperoleh sambutan meriah usai membatalkan kenaikan PPN untuk sejumlah barang dan tetap menaikkan untuk obyek barang mewah yang memang tidak terjangkau oleh kalangan bawah.
Masih berkaitan dengan kebijakan ekonomi, pemerintah baru-baru ini mencanangkan program Makan Bergizi Gratis (MBG). Meski dicita-citakan sebagai program yang baik, MBG ternyata dilihat sebagai isu berbahaya oleh sejumlah pihak. Hal ini ditunjukkan dengan melesetnya perhitungan anggaran yang digadang-gadang bisa meningkat hingga 100 triliun rupiah. Mengutip detikFinance, hal ini diungkapkan oleh Kepala Badan Gizi Nasional (BGN) Dadan Hindayana. Ia menjelaskan rencana penambahan anggaran dilakukan karena Presiden Prabowo Subianto ingin agar program Makan Bergizi segera bisa dijalankan sesuai target untuk memberi makan 82,9 juta penerima. Menurutnya anggaran Rp 71 triliun yang ditetapkan sepanjang 2025 ini hanya cukup untuk membiayai pemberian MBG untuk 17 jutaan penerima saja, masih jauh dari target yang ditetapkan.
(Sumber: news.detik.com)` };
T.W.lbi3 = { judul: 'Penggalan novel Filosofi Kopi (Dee)', teks: `Tempat kami tidak besar dan sederhana dibandingkan kafe-kafe lain di Jakarta. Namun di sini, setiap inci dipersiapkan dengan intensitas. Ben memilih setiap kursi dan meja yang semuanya berbeda-beda dengan mengetesnya satu-satu, paling tidak seperempat jam per barang. Ia mencobanya sambil menghirup kopi, dan merasa-rasa dengan instingnya, apakah *furniture* itu cukup 'sejiwa' dengan pengalaman minum kopi. Begitu juga dengan gelas, cangkir, *bush kettle*, poci, dan lain-lain. Tidak ada yang tidak melalui tes kompatibilitas Ben terlebih dulu. Dengan ia menjadi pusat, dikelilingi mereka yang duduk di susunan rapat meja-kursi beraneka model, aku seolah menyaksikan sebuah perhelatan pribadi. Pesta minum kopi, kecil dan akrab, dengan Ben sebagai tuan rumah.
Tapi, yang benar-benar membuat tempat ini istimewa adalah pengalaman ngopi-ngopi yang diciptakan Ben. Ia tidak sekadar meramu, mengecap rasa, tapi juga merenungkan kopi yang ia buat. Ben menarik arti, membuat analogi, hingga terciptalah satu filosofi untuk setiap jenis ramuan kopi.
'Itu yang membuat saya mencintai minuman ini. Kopi itu sangat berkarakter.' Kudengar sayup-sayup Ben berkata pada salah satu pengunjung perempuan yang duduk di bar.
'Seperti pilihan Anda ini, *cappuccino*. Ini untuk orang yang menyukai kelembutan sekaligus keindahan.' Ben tersenyum seraya menyorongkan cangkir. 'Anda tahu, *cappuccino* ini kopi paling genit?'
Perempuan itu tertawa kecil.
(Novel *Filosofi Kopi* karya Dee)` };
T.W.lbi4 = { judul: 'Gelombang laut kotak-kotak', teks: `Betapa terkejut para pemancing ini saat mereka dikelilingi fenomena aneh gelombang laut persegi yang berbahaya. Kejadian aneh itu difilmkan di Laut Aegea di lepas pantai Turki. Gelombang persegi, berbentuk kotak-kotak akibat 2 sistem gelombang yang bergerak dalam kecepatan dan lintasan yang berbeda. Sistem gelombang itu bertemu di permukaan menyerupai papan catur.
Dilansir detikInet dari *The Sun*, para peselancar dan pelaut berpengalaman tahu harus segera keluar dari wilayah itu begitu melihat pola gelombang yang cukup langka itu. Gelombang kotak-kotak itu dilaporkan telah menyebabkan banyak kapal karam dan menimbulkan ancaman bagi siapa pun yang berenang di air pada saat itu.
Gelombang yang berbeda-beda dari arah yang berlawanan dapat membuat kita merasa seperti sedang bertarung melawan dua arus yang saling bertentangan. Perenang berisiko tersapu sedangkan pelaut bisa mengalami masalah navigasi. Para pelaut disarankan tetap berada di perairan dangkal jika mereka menghadapi gelombang persegi di laut.
Bukan hanya di Turki, fenomena ini juga ditemukan di Isle de Re dekat La Rochelle dan wisatawan dapat melihatnya dengan aman dari mercusuar. Gelombang persegi atau ada juga yang menyebut gelombang silang itu juga dilaporkan terlihat di Lisbon, Portugal, serta di Hawaii.
"Saat tumbuh besar di Hawaii, kami selalu diajarkan untuk selalu waspada terhadap 'kotak-kotak'. Kisi-kisi itu dapat menarik Anda maju mundur sejauh ratusan meter dan membuat Anda sulit untuk tetap tenang," kata salah satu netizen mengomentari video.
(Sumber: detik.com)` };
T.W.lbi5 = { judul: 'Efek rokok setelah berhenti merokok', teks: `Sudah lama diketahui soal bahaya merokok untuk kesehatan. Meski demikian sampai saat ini peneliti masih mencoba menemukan potensi bahaya lainnya. Dalam studi terbarunya, peneliti mencari tahu bagaimana merokok terus membahayakan kesehatan masyarakat bahkan bertahun-tahun setelah mereka berhenti. Peneliti pun mengungkap efek jangka panjang tembakau terhadap sistem kekebalan tubuh. Data WHO menyebut bahwa tembakau 'membunuh' lebih dari delapan juta orang di seluruh dunia setiap tahunnya.
Studi baru yang diterbitkan dalam jurnal *Nature*, menemukan bahwa merokok bisa mengubah sistem kekebalan tubuh, yang melindungi tubuh dari infeksi, jauh lebih lama dari perkiraan sebelumnya. Hal ini terutama menyoroti perubahan pada imunitas adaptif. Imunitas ini dibangun seiring berjalannya waktu ketika sel-sel khusus tubuh mengingat cara melawan patogen asing yang pernah mereka temui sebelumnya. Temuan ini didasarkan pada analisis darah dan sampel lain yang diambil dari 1.000 orang sehat di Prancis lebih dari satu dekade lalu. Merokok disebut memiliki pengaruh lebih besar terhadap kekebalan adaptif dibandingkan faktor lain seperti jumlah tidur atau aktivitas fisik, kata para peneliti.
Penelitian ini juga mengonfirmasi penelitian sebelumnya yang menunjukkan efek merokok pada "kekebalan bawaan," yang merupakan garis pertahanan pertama tubuh terhadap serangan patogen. Meskipun imunitas bawaan pulih segera setelah orang berhenti merokok, imunitas adaptif tetap berpengaruh selama bertahun-tahun, bahkan puluhan tahun setelah berhenti merokok, kata studi tersebut. Hanya saja, peneliti dari Prancis ini menyebut bahwa ukuran sampel terlalu kecil untuk memberikan petunjuk soal berapa lama perubahan ini berlangsung. Para peneliti menekankan bahwa efeknya akan hilang jadi semakin cepat orang berhenti, semakin baik.
Studi lain, yang diterbitkan minggu lalu di jurnal *NEJM Evidence*, bertujuan untuk mengetahui seberapa besar hubungan berhenti merokok dengan rendahnya risiko penyakit dan kematian dini. Program ini mencakup 1,5 juta orang di Amerika Serikat, Kanada, Norwegia, dan Inggris, beberapa di antaranya adalah perokok aktif, beberapa belum pernah memulainya.
Ketika orang berhenti merokok, dibutuhkan waktu 10 tahun agar rata-rata harapan hidup mereka kembali ke tingkat yang sama dengan bukan perokok. Sekali lagi, para peneliti menekankan pentingnya berhenti merokok sesegera mungkin; beberapa manfaat sudah terlihat sejak tiga tahun setelah menghentikan kebiasaan tersebut. Efeknya terlihat jelas berapa pun usia orang yang berhenti merokok, namun manfaatnya lebih terasa pada mereka yang berusia di bawah 40 tahun.
(Sumber: cnnindonesia.com)` };
T.W.lbi6 = { judul: 'Adopsi aplikasi pembelajaran digital', teks: `Aplikasi pembelajaran digital (APD) merupakan media yang dirancang untuk mendukung proses pembelajaran secara digital. Penyedia APD, Sekolah Enuma, merilis hasil survei persepsi orang tua dan wali murid terkait pendampingan belajar melalui APD dalam kegiatan pembelajaran anak-anak di Tanah Air.
Survei menunjukkan, secara tren adopsi APD mulai tumbuh saat pandemi Covid-19 atau periode 2020-2021. Saat itu, terdapat 24,55% responden yang menggunakan APD. Kemudian, angka penggunaannya melonjak menjadi 45,09% pada 2022-2023. Ini menjadi yang tertinggi bila dibandingkan dengan periode tahun-tahun sebelumnya.
"Pandemi COVID-19 menjadi momentum yang mengubah perilaku responden untuk mempercepat adopsi APD," tulis Sekolah Enuma dalam laporan bertajuk *Persepsi Pendamping Belajar Terhadap Adopsi Aplikasi Pembelajaran Digital Sebagai Alat Bantu Pembelajaran*.
Laporan ini menyebut, keadaan dan regulasi turut memaksa responden untuk mengadaptasi model pembelajaran digital sebagai upaya penyesuaian dengan pola pembelajaran selama pandemi.
Sebaliknya, pada pasca-pandemi Covid-19, proporsi adopsi APD turun menjadi 20,54% pada 2024. Meskipun terlihat turun, angka ini masih lebih tinggi dibandingkan periode pra-pandemi atau sebelum 2020, ketika proporsi adopsi APD baru 9,82%.
Survei juga merekam sejumlah alasan responden menggunakan APD. Hasilnya mayoritas atau 48,66% responden merasa penggunaan APD dapat membuat pembelajaran lebih interaktif dan menyenangkan. Lalu disusul alasan mendapatkan materi ajar yang berkualitas (25%) dan dapat mempermudah penyampaian materi (20,09%).
Di sisi lain, tim riset menilai masih ada beberapa tantangan untuk pemerataan adopsi APD. Mereka merekomendasikan agar para pemangku kebijakan dapat mendorong insentif pembangunan infrastruktur di wilayah 3T.
(Sumber: databoks.katadata.co.id)` };
T.W.lbi7 = { judul: 'Jajak pendapat praktik gelar profesor', teks: `| Upaya pemerintah menurut publik | Nilai (%) |
|---|---|
| Memberikan sanksi ke perguruan tinggi | 24,1 |
| Membenahi sistem pendidikan | 22,8 |
| Menegakkan aturan pemberian gelar | 19,6 |
| Menegakkan marwah perguruan tinggi | 18,6 |
| Meningkatkan revolusi mental | 13,6 |
| Tidak tahu | 1,3 |
Tantangan menjadi profesor sangat tinggi. Beberapa orang memanfaatkan praktik culas untuk mendapatkan gelar tertinggi dalam dunia akademik itu, salah satunya melalui jasa joki. Jasa joki ini berupa pembuatan karya ilmiah sebagai syarat kelulusan akademis.
Melihat hal tersebut, Litbang Kompas **menyigi** pendapat publik terkait hal yang dapat dilakukan pemerintah untuk mengatasi praktik pemberian gelar profesor yang tidak mengikuti prosedur. Sebanyak 24,1% responden menilai, upaya utama yang harus dilakukan pemerintah adalah memberi sanksi kepada perguruan tinggi yang memberikan gelar tersebut. Hal yang perlu diupayakan berikutnya adalah membenahi sistem pendidikan tinggi, dinyatakan oleh 22,8% responden. Disusul 19,6% responden menilai pemerintah harus menegakkan aturan terkait pemberian gelar atau jabatan profesor. Kemudian 18,6% responden menyatakan perlu adanya upaya menegakkan norma atau marwah perguruan tinggi agar tidak dapat "dibeli". Lalu 13,6% responden berharap pemerintah meningkatkan kembali revolusi mental.
Litbang Kompas menilai, ketegasan pemerintah dalam menegakkan aturan yang telah dibuat sangat diperlukan.
"Yang tak kalah penting adalah meningkatkan kembali revolusi mental. Dengan mental yang baik, akal-akalan untuk dapat menyandang predikat profesor atau guru besar bisa diredam," tulis Peneliti Litbang Kompas dalam laporannya, Minggu (11/8/2024).
Jajak pendapat Litbang Kompas ini melibatkan 530 responden di 38 provinsi Indonesia yang dipilih secara acak dan proporsional.
(Sumber: databoks.katadata.co.id)` };
T.W.lbi8 = { judul: 'Kisah Shahid Khan', teks: `(1) Pengusaha muslim Amerika Serikat, Shahid Khan, membuktikan bahwa menjadi sukses hingga kaya raya tak semudah membalikkan telapak tangan. Sukses perlu digapai lewat kerja keras, konsistensi, dan proses yang panjang. Miliarder muslim *berdarah* Pakistan ini pernah merasakan pekerjaan dengan level sangat rendah, yaitu menjadi tukang cuci piring.
(2) Mengutip SuccessStory, Shahid Khan lahir 18 Juli 1950 di Lahore, Pakistan. Sejak kecil dirinya punya mimpi jadi seorang arsitek. Untuk mewujudkan mimpinya itu, dia nekat merantau ke Negeri Paman Sam saat berusia 16 tahun.
(3) Setibanya di Amerika, Shahid Khan bekerja sebagai pencuci piring di salah satu restoran dengan bayaran US\\$ 1,20 per jam. Berkat kerja kerasnya, Shahid Khan akhirnya berhasil menyelesaikan gelar B.Sc jurusan teknik industri dari University of Illinois at Urbana-Champaign (UIUC) pada 1971. Shahid Khan akhirnya menjadi warga negara AS pada 1991.
(4) Saat masih duduk di bangku kuliah, Shahid Khan sudah mulai mewujudkan mimpinya yang ingin menjadi orang sukses. Ia pertama kali berkarier di Flex-N-Gate. Setelah lulus kuliah, dirinya terpilih menjadi Direktur Teknis di perusahaan tersebut. Dia merupakan pelopor pembuatan bumper mobil untuk truk pick-up dan bengkel perbaikan.
(5) Sukses menjadi pengusaha bumper mobil dan bengkel, Shahid Khan tak langsung berpuas diri. Ia kemudian berupaya membuat kekayaan yang dimiliki tumbuh dengan menanam saham di dunia olahraga.
(6) Pria berkumis tebal ini berusaha untuk memiliki tim NFL pada 2010. Kesepakatan untuk mengakuisisi 60% St Louis Rams sempat dibuat. Namun, pemegang saham minoritas Stan Kroenke membatalkan perjanjian tersebut karena terbentur oleh klausul. Akan tetapi, Shahid Khan tidak menyerah begitu saja. Dirinya kemudian membeli Jacksonville Jaguar, salah satu tim American Football pada tahun 2011. Dirinya pun semakin kecanduan dengan menanam saham di dunia olah raga. Sekitar dua tahun setelah membeli tim football, dia membeli klub sepak bola Fulham yang berbasis di Inggris. Kemudian, Shahid Khan membeli Flex-N-Gate pada 1980 dan hanya dalam waktu 9 tahun menjadikan perusahaan itu sebagai satu-satunya pemasok suku cadang Toyota di AS.
(7) Shahid Khan menikah dengan kekasihnya sejak kuliah, yaitu Ann Khan pada 1977. Kini dirinya sudah menikah selama lebih dari 30 tahun dan dikaruniai dua anak yaitu Tony dan Shanna. Saat ini, Shahid Khan dan keluarganya tinggal di Naples, Florida.
(8) Melansir Forbes, kini Shahid Khan memiliki harta senilai US\\$ 12,2 miliar atau sekitar Rp 195 triliun (kurs Rp 16.000). Jumlah itu menempatkannya menjadi orang terkaya dunia nomor 162.
(Sumber: finance.detik.com)` };
T.Q.LBI = [
{ w: 'lbi1', t: 'Informasi tersurat', d: 2, q: `Indonesia masih tertinggal dari Singapura dan Malaysia dalam program internasionalisasi pendidikan. Berikut merupakan alasan ketertinggalan tersebut, *kecuali* ...`,
  o: ['Singapura dan Malaysia sudah lama memiliki kampus asing di wilayah mereka', 'Pendidikan tinggi di Singapura dan Malaysia telah berkembang menjadi industri besar yang menarik perhatian', 'Program visiting professor di perguruan tinggi Singapura dan Malaysia jumlahnya lebih banyak daripada Indonesia', 'Pemerintah Indonesia kurang memperhatikan program internasionalisasi pendidikan', 'Program mobilitas dan pemberian beasiswa Indonesia jumlahnya tergolong sedikit dibandingkan Singapura dan Malaysia'], a: 3,
  e: `Teks justru menyebut pemerintah sudah membuat aturan (Permendikbud) dan berbagai terobosan. Jadi tidak ada informasi bahwa pemerintah kurang memperhatikan internasionalisasi. Pilihan lain disebut di paragraf 3–5.` },
{ w: 'lbi1', t: 'Kebahasaan', d: 2, q: `Kata **tren** yang bercetak tebal pada paragraf ketiga merupakan salah satu kata serapan dari bahasa asing. Proses penyerapan seperti apa yang dilakukan pada kata *tren* sehingga masuk dalam KBBI?`,
  o: ['Adopsi', 'Adaptasi', 'Penerjemahan', 'Kreasi', 'Manasuka'], a: 1,
  e: `*trend* → tren: ejaan dan lafalnya disesuaikan dengan kaidah bahasa Indonesia (huruf d dihilangkan). Proses ini disebut adaptasi. Adopsi berarti diserap utuh tanpa perubahan (misalnya *mall*).` },
{ w: 'lbi1', t: 'Hubungan antarparagraf', d: 3, q: `Berdasarkan teks, apa hubungan antara paragraf 4 dan 5?`,
  o: ['Paragraf kelima menyanggah pernyataan dalam paragraf keempat tentang perkembangan pendidikan tinggi di Singapura dan Malaysia', 'Paragraf kelima membandingkan internasionalisasi pendidikan tinggi di Indonesia dengan informasi terkait perkembangan pendidikan tinggi di Singapura dan Malaysia dalam paragraf 4', 'Paragraf kelima memberikan informasi yang sama dengan paragraf keempat dengan beberapa detail informasi tambahan', 'Paragraf kelima memberikan ilustrasi spesifik tentang informasi umum yang disampaikan pada paragraf keempat', 'Paragraf kelima mengulangi informasi yang sudah disampaikan pada paragraf keempat'], a: 1,
  e: `Paragraf 4 membahas kemajuan pendidikan tinggi Singapura dan Malaysia. Paragraf 5 membahas upaya Indonesia lalu menyatakan "jumlahnya masih tergolong sedikit jika dibandingkan dengan negara seperti Singapura atau Malaysia". Hubungannya perbandingan.` },
{ w: 'lbi1', t: 'Fakta & opini', d: 1, q: `Manakah pernyataan berikut yang merupakan opini?`,
  o: ['Permendikbud No 10/2021 tentang Norma, Standar, Prosedur, dan Kriteria Perizinan Berusaha Berbasis Risiko untuk Satuan Pendidikan Formal di Kawasan Ekonomi Khusus mengatur tentang prosedur pembukaan PTLN di Indonesia', 'Aturan ini sendiri sudah mengalami beberapa kali revisi sejak pertama kali dikeluarkan pada tahun 2018', 'Dalam peraturan tersebut, disebutkan bahwa ada beberapa persyaratan yang harus dipenuhi oleh universitas luar negeri yang ingin membuka cabang di Indonesia', 'Singapura dan Malaysia sudah lama memiliki kampus asing yang beroperasi di wilayah mereka', 'Meskipun perlu waktu untuk mengetahui apakah PTLN ini akan sukses atau tidak, saya melihatnya sebagai sebuah peluang yang sangat baik'], a: 4,
  e: `"Saya melihatnya sebagai sebuah peluang yang sangat baik" adalah penilaian pribadi penulis (ditandai "saya melihat", "sangat baik"). Pilihan lain dapat dibuktikan kebenarannya.` },
{ w: 'lbi2', t: 'Membaca data', d: 2, q: `Perhatikan pernyataan berikut ini!
(1) Berdasarkan survei Litbang Kompas, kinerja Prabowo-Gibran di 100 hari pertama mendapatkan skor 81,9%
(2) Kalangan dengan status sosial ekonomi menengah ke atas yang paling puas dengan kinerja Prabowo-Gibran
(3) Sebanyak 84,1% kalangan bawah merasa puas dengan kinerja Prabowo-Gibran
(4) Semakin tinggi status sosial ekonomi seseorang, semakin rendah tingkat kepuasan mereka terhadap kinerja Prabowo-Gibran
(5) Sebanyak 18,6% kalangan menengah ke bawah merasa tidak puas pada kinerja Prabowo-Gibran
Manakah di antara pernyataan di atas yang relevan dengan informasi di dalam teks?`,
  o: ['(1), (2), (3), (4), dan (5)', '(1), (3), dan (5)', '(2) dan (4)', '(3) dan (5)', '(4) dan (5)'], a: 4,
  e: `(1) salah: skornya 80,9%. (2) salah: yang paling puas kalangan bawah. (3) salah: 84,7%. (4) sesuai teks dan tabel. (5) sesuai tabel (18,6%).` },
{ w: 'lbi2', t: 'Gagasan utama', d: 2, q: `Apa gagasan pokok teks di atas?`,
  o: ['Kebijakan ekonomi yang ditetapkan Prabowo-Gibran pada 100 hari masa jabatannya', 'Survei tingkat kepuasan masyarakat terhadap 100 hari awal jabatan Prabowo-Gibran', 'Ketidakpuasan masyarakat pada kinerja 100 hari awal kepemimpinan Prabowo-Gibran', 'Pro-kontra kebijakan program Makan Bergizi Gratis (MBG) yang ditetapkan Prabowo-Gibran', 'Melesatnya anggaran program Makan Bergizi Gratis (MBG) yang dicanangkan Prabowo-Gibran'], a: 1,
  e: `Seluruh teks berporos pada hasil survei kepuasan publik terhadap 100 hari pemerintahan; kebijakan ekonomi dan MBG disebut sebagai latar dari kepuasan itu.` },
{ w: 'lbi2', t: 'Makna kata', d: 1, q: `Berdasarkan konteks bacaan, makna ungkapan yang bercetak tebal pada paragraf pertama (**isapan jempol**) adalah ...`,
  o: ['Omong kosong', 'Fakta', 'Fitnah', 'Menghisap ibu jari', 'Mengadu domba'], a: 0,
  e: `Isapan jempol (idiom) = kabar bohong, omong kosong. "Bukan isapan jempol belaka" berarti benar-benar terjadi.` },
{ w: 'lbi2', t: 'Informasi tersurat', d: 1, q: `Sejak menjabat, Prabowo-Gibran telah menggelontorkan berbagai kebijakan dalam bidang ekonomi. Berdasarkan informasi yang disajikan, apa saja kebijakan tersebut?`,
  o: ['Kenaikan Upah Minimum Provinsi (UMP) sebanyak 6,4%, membatalkan kenaikan PPN untuk sejumlah barang, dan mencanangkan program Makan Bergizi Gratis (MBG)', 'Membatalkan kenaikan PPN untuk sejumlah barang, menghapus pajak bagi rakyat, dan menaikkan Upah Minimum Provinsi (UMP) sebanyak 6,4%', 'Membatalkan kenaikan PPN untuk sejumlah barang, mencanangkan program Makan Bergizi Gratis (MBG), dan menaikkan Upah Minimum Provinsi (UMP) sebanyak 6,5%', 'Membatalkan kenaikan PPN untuk sejumlah barang dan membatalkan kenaikan Upah Minimum Provinsi (UMP) sebanyak 6,5%', 'Hanya program Makan Bergizi Gratis (MBG) saja'], a: 2,
  e: `Paragraf 3–4: UMP naik 6,5%, kenaikan PPN dibatalkan untuk sejumlah barang, dan program MBG dicanangkan. Perhatikan angka 6,5%, bukan 6,4%.` },
{ w: 'lbi3', t: 'Teks sastra', d: 1, q: `Apa nilai positif yang dapat diteladani dari tokoh Ben dalam berwirausaha berdasarkan penggalan novel di atas?`,
  o: ['Memberikan diskon agar pelanggan puas', 'Mencintai pekerjaan dan kreatif', 'Kreatif, tetapi kurang memperhatikan kepuasan pelanggan', 'Tidak perlu mencintai pekerjaan karena yang terpenting selalu disiplin', 'Memilih rekan kerja yang kreatif'], a: 1,
  e: `Ben menguji setiap perabot dengan teliti, meramu dan merenungkan kopi sampai menciptakan filosofi ("Itu yang membuat saya mencintai minuman ini"). Ini menunjukkan cinta pada pekerjaan dan kreativitas.` },
{ w: 'lbi3', t: 'Teks sastra', d: 1, q: `Berdasarkan teks, apa yang membuat kafe yang dikelola oleh Ben begitu istimewa?`,
  o: ['Jenis kopi yang disajikan berbeda dari kafe-kafe besar lainnya di Jakarta', 'Lokasi kafe yang dikelola Ben sangat strategis', 'Kursi dan meja yang dipilih satu per satu oleh Ben begitu mewah', 'Pengalaman ngopi yang diciptakan Ben', 'Ben seolah menjadi tuan rumah dalam pesta minum kopi'], a: 3,
  e: `Tersurat di paragraf 2: "yang benar-benar membuat tempat ini istimewa adalah pengalaman ngopi-ngopi yang diciptakan Ben."` },
{ w: 'lbi3', t: 'Hubungan antarkalimat', d: 2, q: `Pada paragraf pertama penggalan novel tersebut, kalimat kedua dan kalimat ketiga memiliki hubungan ...`,
  o: ['Penguatan', 'Penegasan', 'Penjelasan', 'Pertentangan', 'Perlawanan'], a: 2,
  e: `Kalimat 2: setiap inci dipersiapkan dengan intensitas. Kalimat 3 menjelaskan wujud intensitas itu: Ben menguji setiap kursi dan meja satu per satu. Hubungannya penjelasan.` },
{ w: 'lbi4', t: 'Tujuan penulis', d: 2, q: `Setelah membaca teks di atas yang menginformasikan fenomena gelombang persegi, apa tujuan utama penulis dalam membuat teks tersebut?`,
  o: ['Mengedukasi pembaca agar waspada jika melihat fenomena gelombang persegi di pantai', 'Mengarahkan masyarakat agar berbondong-bondong melihat fenomena gelombang persegi', 'Memberikan informasi kepada pembaca agar melihat fenomena gelombang persegi di mercusuar', 'Menyajikan data statistik tentang jumlah korban yang meninggal akibat fenomena gelombang persegi', 'Menyampaikan kritik pada pemerintah karena lalai menangani fenomena gelombang persegi'], a: 0,
  e: `Teks menjelaskan penyebab, bahaya (kapal karam, perenang tersapu), saran bagi pelaut, dan kesaksian "selalu waspada". Tujuannya mengedukasi agar pembaca waspada.` },
{ w: 'lbi4', t: 'Informasi tersurat', d: 1, q: `Berdasarkan informasi dalam teks, apa dampak yang ditimbulkan akibat adanya fenomena gelombang persegi di pantai?`,
  o: ['Banyak wisatawan yang tertarik melihat fenomena gelombang persegi di mercusuar', 'Banyak pemancing di pantai Turki merasa terkejut dan heran', 'Banyak ahli yang melakukan penelitian tentang fenomena gelombang persegi', 'Banyak pelaut yang kehilangan mata pencahariannya', 'Banyak kapal karam dan menimbulkan ancaman bagi siapa pun yang berenang di air pada saat itu'], a: 4,
  e: `Paragraf 2: "Gelombang kotak-kotak itu dilaporkan telah menyebabkan banyak kapal karam dan menimbulkan ancaman bagi siapa pun yang berenang."` },
{ w: 'lbi4', t: 'Judul', d: 2, q: `Apa judul yang tepat untuk bacaan di atas?`,
  o: ['Fenomena Langka Gelombang Persegi yang Hanya Ditemukan di Pantai Turki', 'Fenomena Gelombang Persegi yang Mematikan', 'Tips Tenang Menghadapi Gelombang Persegi', 'Sederet Mitos dan Fakta Gelombang Persegi', 'Fenomena Gelombang Persegi Misterius di Pantai Turki'], a: 1,
  e: `Isi teks menekankan bahaya gelombang persegi di banyak tempat. "Hanya di Turki" bertentangan dengan paragraf 4, dan teks tidak membahas mitos atau tips tenang.` },
{ w: 'lbi4', t: 'Simpulan', d: 2, q: `Manakah pernyataan berikut yang menjadi simpulan tepat untuk teks bacaan di atas?`,
  o: ['Fenomena gelombang persegi tidak hanya terjadi di Turki saja, melainkan ditemukan juga di Lisbon, Portugal, serta Hawaii.', 'Fenomena gelombang persegi terjadi ketika gelombang berbentuk kotak-kotak akibat 2 sistem gelombang yang bergerak dalam kecepatan dan lintasan yang berbeda.', 'Fenomena gelombang persegi seperti papan catur yang terjadi di Turki dan beberapa negara lain punya dampak mematikan sehingga pelaut dan masyarakat harus waspada.', 'Para perenang dan pelaut profesional mengetahui betapa berbahayanya fenomena gelombang persegi.', 'Jika menghadapi gelombang persegi, usahakan untuk menghindarinya.'], a: 2,
  e: `Simpulan harus merangkum keseluruhan teks: bentuk fenomena, lokasi, bahaya, dan imbauan waspada. Pilihan lain hanya mengambil satu bagian.` },
{ w: 'lbi5', t: 'Memperkuat argumen', d: 2, q: `Manakah pernyataan berikut yang dapat memperkuat argumen bahwa rokok memiliki dampak buruk dalam jangka panjang meski telah berhenti merokok?`,
  o: ['Program ini mencakup 1,5 juta orang di Amerika Serikat, Kanada, Norwegia, dan Inggris, beberapa di antaranya adalah perokok aktif, beberapa belum pernah memulainya', 'Peneliti dari Prancis ini menyebut bahwa ukuran sampel terlalu kecil untuk memberikan petunjuk soal berapa lama perubahan ini berlangsung', 'Namun manfaatnya lebih terasa pada mereka yang berusia di bawah 40 tahun', 'Studi di jurnal Nature menemukan bahwa merokok bisa mengubah sistem kekebalan tubuh, yang melindungi tubuh dari infeksi, jauh lebih lama dari perkiraan sebelumnya', 'Meski demikian sampai saat ini peneliti masih mencoba menemukan potensi bahaya lainnya'], a: 3,
  e: `Temuan bahwa merokok mengubah sistem kekebalan "jauh lebih lama dari perkiraan" langsung mendukung argumen dampak jangka panjang. Pernyataan tentang sampel terlalu kecil justru melemahkan.` },
{ w: 'lbi5', t: 'Hubungan antarparagraf', d: 2, q: `Apa fungsi paragraf ketiga terhadap paragraf kedua?`,
  o: ['Paragraf ketiga menguatkan pernyataan pada paragraf kedua tentang dampak merokok terhadap sistem kekebalan tubuh', 'Paragraf ketiga berfungsi untuk menyanggah pernyataan pada paragraf kedua tentang dampak merokok terhadap sistem kekebalan tubuh', 'Paragraf ketiga berfungsi membandingkan penelitian dalam jurnal NEJM Evidence dengan jurnal Nature dalam paragraf kedua', 'Paragraf ketiga memiliki fungsi menyatakan akibat dari pernyataan paragraf kedua tentang dampak merokok pada kekebalan tubuh', 'Paragraf ketiga berfungsi memberikan pemaparan contoh terhadap pernyataan pada paragraf kedua'], a: 0,
  e: `Paragraf 3 diawali "Penelitian ini juga mengonfirmasi…" dan menambahkan bahwa imunitas adaptif terpengaruh bertahun-tahun. Ini menguatkan paragraf 2. NEJM Evidence baru dibahas di paragraf 4.` },
{ w: 'lbi5', t: 'Gagasan utama', d: 2, q: `Topik apa yang dibahas dalam teks tersebut?`,
  o: ['Bahaya rokok terhadap sistem kekebalan tubuh', 'Efek jangka panjang rokok meski sudah berhenti merokok', 'Penelitian bahaya rokok bagi usia di bawah 40 tahun', 'Proses bahan berbahaya rokok merusak kekebalan tubuh', 'Waktu yang tepat untuk berhenti merokok'], a: 1,
  e: `Paragraf pembuka menyebut tujuan studi: "bagaimana merokok terus membahayakan kesehatan … bahkan bertahun-tahun setelah mereka berhenti." Dua studi yang dibahas mendukung topik itu. Sistem kekebalan hanya salah satu aspeknya.` },
{ w: 'lbi5', t: 'Informasi tersurat', d: 1, q: `Pernyataan berikut ini yang tidak sesuai dengan informasi yang terdapat di dalam teks adalah ...`,
  o: ['Para peneliti menekankan pentingnya berhenti merokok sesegera mungkin; beberapa manfaat sudah terlihat sejak tiga tahun setelah menghentikan kebiasaan tersebut', 'Penelitian NEJM Evidence melibatkan 1,5 juta orang di Amerika Serikat, Kanada, Norwegia, dan Inggris, beberapa di antaranya perokok aktif dan beberapa lainnya belum pernah memulainya', "Data WHO menyebut bahwa tembakau 'membunuh' lebih dari sembilan juta orang di seluruh dunia setiap tahunnya", 'Ketika orang berhenti merokok, dibutuhkan waktu 10 tahun agar rata-rata harapan hidup mereka kembali ke tingkat yang sama dengan bukan perokok', 'Studi di jurnal Nature menemukan bahwa merokok bisa mengubah sistem kekebalan tubuh, yang melindungi tubuh dari infeksi, jauh lebih lama dari perkiraan sebelumnya'], a: 2,
  e: `Teks menyebut lebih dari **delapan** juta orang, bukan sembilan juta.` },
{ w: 'lbi6', t: 'Informasi tersurat', d: 1, q: `Jika melihat hasil survei di atas, apa alasan yang membuat mayoritas responden menggunakan Aplikasi Pembelajaran Digital (APD)?`,
  o: ['Responden terpaksa menggunakan APD karena menjadi aturan wajib dari sekolah', 'APD dapat digunakan secara fleksibel saat di rumah', 'Biaya menggunakan APD cukup terjangkau', 'Responden merasa penggunaan APD menuntut kreativitas pembelajaran', 'Responden merasa penggunaan APD membuat pembelajaran lebih interaktif dan menyenangkan'], a: 4,
  e: `Mayoritas (48,66%) responden merasa APD membuat pembelajaran lebih interaktif dan menyenangkan.` },
{ w: 'lbi6', t: 'Informasi tersirat', d: 3, q: `Secara implisit, mengapa pemerataan adopsi APD ke wilayah 3T masih menemui kesulitan?`,
  o: ['Wilayah 3T sulit beradaptasi dengan pembelajaran berbasis digital', 'Wilayah 3T tidak termasuk dalam responden yang merasa senang menggunakan APD', 'Kurangnya antusias wilayah 3T terhadap penggunaan APD', 'Kurangnya dukungan insentif dari pemangku kebijakan untuk pembangunan infrastruktur wilayah 3T', 'Para guru di wilayah 3T memilih menghindar dari perubahan pembelajaran biasa ke digital'], a: 3,
  e: `Tim riset merekomendasikan agar pemangku kebijakan mendorong insentif pembangunan infrastruktur di wilayah 3T. Rekomendasi itu menyiratkan bahwa insentif dan infrastruktur tersebut saat ini masih kurang.` },
{ w: 'lbi6', t: 'Simpulan', d: 2, q: `Simpulan yang tepat untuk bacaan di atas adalah ...`,
  o: ['APD mulai tumbuh sejak masa pandemi Covid-19 yang dinilai mampu membuat pembelajaran lebih interaktif dan menyenangkan. Namun, masih ada kendala dalam pemerataannya ke wilayah 3T.', 'Berdasarkan hasil survei, penggunaan APD dinilai membuat pembelajaran lebih interaktif dan menyenangkan. Namun, beberapa wilayah 3T masih enggan mengadaptasinya.', 'Proporsi adopsi APD turun menjadi 20,54% pada 2024. Namun, angka ini masih lebih tinggi dibandingkan periode pra-pandemi atau sebelum 2020, ketika proporsi adopsi APD baru 9,82%.', 'APD mulai menjadi tren sejak masa pandemi Covid-19 dan mulai menurun setelah pandemi sudah selesai.', 'Pemerataan APD masih menemui kendala karena pemangku kebijakan belum mendorong insentif pembangunan infrastruktur wilayah 3T.'], a: 0,
  e: `Simpulan yang lengkap mencakup tren adopsi sejak pandemi, alasan utama penggunaan, dan tantangan pemerataan. "Enggan mengadaptasi" tidak didukung teks; pilihan lain hanya sebagian isi.` },
{ w: 'lbi7', t: 'Makna kata', d: 2, q: `Makna kata **menyigi** dalam paragraf kedua teks di atas adalah ...`,
  o: ['Menyuluh dengan sigi', 'Suluh atau kayu bakar', 'Menerangi', 'Menyelidiki dengan teliti', 'Berpendapat'], a: 3,
  e: `Menyigi (KBBI) punya arti "menyuluh dengan sigi" dan arti kiasan "memeriksa/menyelidiki dengan teliti". Dalam konteks jajak pendapat Litbang Kompas, maknanya menyelidiki dengan teliti.` },
{ w: 'lbi7', t: 'Kata baku', d: 3, q: `Berikut ini merupakan kata baku yang terdapat di dalam teks, *kecuali* ...`,
  o: ['Praktik', 'Responden', 'Marwah', 'Profesor', 'Sanksi'], a: 2,
  e: `Dalam KBBI, "marwah" adalah bentuk tidak baku dari "muruah" (kehormatan, harga diri). Praktik, responden, profesor, dan sanksi sudah baku.` },
{ w: 'lbi7', t: 'Membaca data', d: 1, q: `Ada beberapa upaya yang bisa dilakukan pemerintah untuk memberantas praktik culas pemberian gelar profesor. Berdasarkan hasil survei Litbang Kompas tentang pendapat publik, apa tiga langkah awal yang bisa dilakukan pemerintah?`,
  o: ['Memberi sanksi kepada perguruan tinggi yang memberikan gelar, membenahi sistem pendidikan, dan menjaga marwah perguruan tinggi', 'Memberi sanksi kepada perguruan tinggi yang memberikan gelar, membenahi sistem pendidikan, dan menerapkan aturan pemberian gelar profesor', 'Menjaga marwah perguruan tinggi, memberantas praktik joki karya ilmiah, dan membenahi sistem pendidikan', 'Menjaga marwah perguruan tinggi, membenahi sistem pendidikan, dan mempermudah aturan mendapatkan gelar profesor', 'Memberantas jasa joki karya ilmiah, memberi sanksi kepada perguruan tinggi yang memberi gelar, dan menerapkan aturan pemberian gelar profesor'], a: 1,
  e: `Tiga persentase tertinggi: sanksi (24,1%), membenahi sistem pendidikan (22,8%), menegakkan aturan pemberian gelar (19,6%).` },
{ w: 'lbi7', t: 'Informasi tersurat', d: 1, q: `Berdasarkan teks, alasan yang mendasari peneliti Litbang Kompas menulis bahwa meningkatkan revolusi mental tak kalah penting dalam upaya memberantas praktik culas pemberian gelar profesor adalah ...`,
  o: ['Revolusi mental menjadi salah satu upaya yang disarankan publik', 'Dengan mental yang baik, akal-akalan untuk dapat menyandang predikat profesor atau guru besar bisa diredam', 'Dengan mental yang baik, seseorang tidak akan menginginkan gelar profesor atau menjadi seorang yang disebut guru besar', 'Revolusi mental mendapatkan angka yang cukup besar dari responden, yaitu tepatnya sebesar 13,6%', 'Revolusi mental menjadi salah satu langkah menuju mental yang sehat'], a: 1,
  e: `Kutipan peneliti: "Dengan mental yang baik, akal-akalan untuk dapat menyandang predikat profesor atau guru besar bisa diredam."` },
{ w: 'lbi8', t: 'Kepaduan teks', d: 2, q: `Informasi pada paragraf mana yang dinilai kurang relevan dengan topik yang dibahas dalam teks?`,
  o: ['Paragraf (2)', 'Paragraf (4)', 'Paragraf (6)', 'Paragraf (7)', 'Paragraf (8)'], a: 3,
  e: `Topik teks: perjalanan karier dan kesuksesan Shahid Khan. Paragraf (7) membahas pernikahan dan keluarganya, tidak berkaitan dengan perjalanan suksesnya.` },
{ w: 'lbi8', t: 'Nilai teks', d: 1, q: `Berdasarkan kisah inspiratif dari Shahid Khan, apa nilai positif yang dapat diteladani?`,
  o: ['Berani menghalalkan segala cara untuk mewujudkan mimpi', 'Mulailah mengembangkan karier dengan merantau ke Negeri Paman Sam', 'Jangan mudah menyerah saat salah satu rencana tak berjalan sebagaimana keinginan', 'Jadilah Direktur Teknis Flex-N-Gate agar mimpi menjadi miliarder menjadi lebih mudah', 'Berusahalah untuk masuk ke universitas luar negeri ternama agar peluang karier lebih terbuka'], a: 2,
  e: `Paragraf (6): akuisisi St Louis Rams batal, tetapi "Shahid Khan tidak menyerah begitu saja" dan membeli Jacksonville Jaguar. Nilai yang bisa diteladani: pantang menyerah. Pilihan lain bersifat khusus atau negatif.` },
{ w: 'lbi8', t: 'Informasi tersurat', d: 1, q: `Berikut ini deretan karier yang pernah dilakoni oleh Shahid Khan, *kecuali* ...`,
  o: ['Pencuci piring dan Direktur Teknis Flex-N-Gate', 'Pencuci piring dan Direktur Forbes', 'Pengusaha bumper dan bengkel', 'Pengusaha bumper dan Direktur Teknis Flex-N-Gate', 'Direktur Teknis Flex-N-Gate dan pengusaha bengkel'], a: 1,
  e: `Forbes hanya disebut sebagai sumber data kekayaan, bukan tempat Shahid Khan bekerja.` },
{ w: 'lbi8', t: 'Makna kata', d: 1, q: `Makna kata *berdarah* pada paragraf pertama teks di atas adalah ...`,
  o: ['Berbakat', 'Mengeluarkan darah', 'Mengandung darah', 'Berketurunan', 'Ada darahnya'], a: 3,
  e: `"Berdarah Pakistan" berarti berketurunan atau memiliki garis keturunan Pakistan.` }
];
}
{
T.W.lbe1 = { judul: 'Thread: Healthy Lifestyle', teks: `| Member | Post |
|---|---|
| **Emily Carter** (March 5, 2024) | What are some simple yet effective ways to stay healthy in daily life? |
| **Liam Roberts** (March 6, 2024) | Drink plenty of water every day. Many people don't realize how much dehydration affects their energy levels, skin, and digestion. Staying hydrated is the easiest step to maintaining good health. |
| **Sophia Martinez** (March 7, 2024) | Sleep is just as important as diet and exercise. Poor sleep weakens the immune system and causes stress. Try to get at least 7–8 hours of sleep every night. |
| **Daniel Wong** (March 10, 2024) | Move your body! Whether it's walking, stretching, or working out, physical activity improves blood circulation and keeps you fit. Even 30 minutes of exercise a day makes a big difference. |
| **Hannah Lee** (March 12, 2024) | Avoid processed foods and eat fresh, natural ingredients instead. Many packaged foods contain hidden sugars and unhealthy fats that can lead to long-term health problems. |
| **Michael Scott** (March 15, 2024) | Take time to relax and manage stress. Mental health is just as important as physical health. Meditation, journaling, or spending time in nature can help reduce stress levels and improve overall well-being. |` };
T.W.lbe2 = { judul: 'Galápagos yellow warblers and traffic noise', teks: `**TEXT 1**
Recent research has found that Galápagos yellow warblers (*Setophaga petechia aureola*) are altering their behavior due to exposure to traffic noise. Conducted by experts from Anglia Ruskin University and the University of Vienna, the study focused on how noise pollution affects the birds' territorial aggression and vocalization patterns. The findings indicate that birds living near roads tend to be more aggressive, while those farther away show less aggressive behavior.
In addition to changes in aggression, the study also observed modifications in the birds' songs. Warblers exposed to traffic noise increased the duration of their songs and raised their minimum frequency to reduce interference from low-frequency vehicle sounds. These adaptations suggest that birds adjust their communication strategies based on environmental noise conditions.
The research highlights the broader impact of human activities on wildlife, even in relatively remote locations like the Galápagos Islands. The increasing human population and tourism have contributed to more vehicles, which, in turn, influence bird behavior. Understanding these behavioral adaptations is essential for conservation efforts aimed at minimizing the effects of noise pollution on wildlife.
(Source: sciencedaily.com)

**TEXT 2**
A recent study has discovered that Galápagos yellow warblers (*Setophaga petechia aureola*) are adapting their behavior due to traffic noise exposure. This research, published in the journal *Animal Behaviour* and conducted by Anglia Ruskin University and the Konrad Lorenz Research Centre at the University of Vienna, examined the impact of vehicle noise pollution on these birds in the Galápagos Islands. The researchers played bird songs through speakers at different locations, with some sites near roads and others farther away. They found that birds living closer to roads exhibited increased aggression, while those in quieter areas showed reduced aggression.
Additionally, the study revealed that warblers adjusted their vocalizations in response to noise pollution. Birds living in high-traffic areas increased the duration and minimum frequency of their songs to minimize overlap with low-frequency vehicle sounds. This suggests that they are adapting their communication strategies to ensure their songs are heard despite environmental noise. Even in locations with minimal traffic, such as Floreana Island, birds exposed to occasional noise displayed altered behavior, indicating that even limited exposure can influence their responses.
The findings emphasize the broader impact of human activities on wildlife behavior. The Galápagos Islands, known for their unique ecosystems, have experienced increased human population growth and tourism, leading to a rise in vehicles. This study highlights the importance of behavioral plasticity in animals and suggests that conservation efforts should consider noise pollution as a significant environmental factor. By understanding these behavioral adaptations, researchers can develop strategies to mitigate the effects of human activities on wildlife in protected areas.
(Source: aru.ac.uk)` };
T.W.lbe3 = { judul: 'Thread: Economic Strategies', teks: `| Member | Post |
|---|---|
| **Morgan Carter** (January 12, 2024) | Should we have some practical ways to improve personal financial stability? |
| **Lisa Monroe** (January 15, 2024) | One of the best ways is to create a monthly budget and stick to it. Know your income and expenses, so you don't spend more than you earn. |
| **David Chang** (January 20, 2024) | Investing early is key. Even small investments in stocks or mutual funds can grow over time. The earlier you start, the more you can benefit from compound interest. |
| **Sophia Bennett** (February 2, 2024) | Avoid debt as much as possible. Credit card debt can pile up quickly due to high interest rates. If you must use a credit card, pay the full balance each month. |
| **Jason Reed** (February 10, 2024) | Don't just save—diversify your income. Relying on a single job is risky. Try freelancing, renting out a property, or selling things online. Having multiple income streams can protect you in uncertain times. |
| **Mark Sullivan** (February 15, 2024) | A simple rule: Spend less than you earn and invest the difference. It sounds basic, but many people fail to follow this principle. |` };
T.W.lbe4 = { judul: 'Coots and plastic nests', teks: `[1] One man's trash is a common coot's treasure, at least when it comes to plastic. In Amsterdam, the birds have been constructing nests out of plastic food wrappers, masks and other waste for at least 30 years, researchers report in the February *Ecology*. The revelation shows not only how much plastic now litters the environment but also the power of using human-made products to learn about the natural world. "It's ironic to think that many of these plastic single-use items have just been used for minutes by people, yet these coots have used them for decades," says Auke-Florian Hiemstra, a biologist at the Naturalis Biodiversity Center in Leiden, Netherlands.
[2] Hiemstra has been studying nesting materials used by city birds for years. He's documented coots adding face masks to their nests during the height of the COVID-19 pandemic — a building material that coots and other birds still use — and found rebellious magpies and crows that built their homes out of antibird spikes. Many birds these days use human trash as nest-building material, Hiemstra says.
[3] In 2021, Hiemstra and colleagues excavated a common coot (*Fulica atra*) nest built on a wooden beam poking out of Rokin canal in Amsterdam. The nest had multiple layers of plastic waste, especially food packages. By analyzing the expiration dates on the coots' collection, Hiemstra used the plastic the way an archaeologist would use fossils, to build a history of the nest layer by layer. Coots typically build their nests out of plant material that quickly decays, so the birds can't reuse nests year after year. With the incorporation of plastics, however, the nests become much more stable, so the coots can return to old nests and build upon their solid foundations.
[4] In total, Hiemstra's team found 15 nests that had plastic dating to multiple years, indicating the birds had been reusing them. Using expiration dates to understand nest history can be imprecise. Since plastic lasts so long, old pieces of it can find their way into recent nest layers. For instance, Hiemstra found a bag of paprika chips from a 1970s brand toward the top of one nest. But when packages with similar expirations are bunched together, Hiemstra says, it builds confidence that that part of the nest was constructed around that time.
(Source: sciencenews.org)` };
T.W.lbe5 = { judul: 'Agricultural challenges', teks: `**Text 1: Challenges in Indonesia's Agricultural Sector**
Indonesia's agricultural sector plays a crucial role in the nation's economy, contributing significantly to GDP and employing nearly 29% of the workforce. Despite its importance, the sector continues to struggle with numerous challenges that hinder its development. As the second-largest contributor to GDP (13%) after manufacturing, agriculture remains vital for national food security and rural livelihoods. However, systemic issues, such as inconsistent agricultural import policies, low farmer welfare, and fragmented land ownership, create significant obstacles to sustainable growth. Without major policy improvements, the sector may continue to face difficulties in achieving long-term progress.
One of the critical problems in Indonesian agriculture is the low level of education among farmers. Statistics show that 73% of Indonesian farmers have only completed elementary school, which limits their ability to adopt modern farming techniques and innovative agricultural practices. This lack of education contributes to low productivity and inefficiencies in farm management. Moreover, financial struggles are a persistent issue, as the average monthly income for rice farmers is only IDR 1.4 million. In many regions, including Banjarnegara, this figure falls below the minimum wage, making farming an unsustainable livelihood for many rural families. The combination of low income and limited access to education further weakens the agricultural sector's potential for development.
Additionally, land fragmentation is a major constraint in improving agricultural efficiency. Although Indonesia has a larger total agricultural area than Thailand and Vietnam, the average farm size per farmer is only 0.5 hectares, making it the smallest among the three countries. In contrast, Thai farmers have an average farm size of 4 hectares, allowing for more efficient and profitable farming. Small farm sizes in Indonesia make it difficult for farmers to benefit from economies of scale, limiting their ability to invest in mechanization and advanced agricultural technologies. If land reform and agricultural policies remain stagnant, Indonesia's agricultural sector may continue to struggle, ultimately affecting the country's food security and economic stability.

**Text 2: A Comparative Analysis of Agricultural Challenges in Southeast Asia**
While Indonesia's agricultural sector is an essential contributor to the economy, it faces different challenges compared to other Southeast Asian countries. Neighboring countries like Thailand and Vietnam have successfully implemented strategies to improve their agricultural productivity and farmer welfare. Thailand, for instance, benefits from its larger average farm size of 4 hectares per farmer, allowing for more efficient land use and higher productivity. Vietnam, on the other hand, has made significant advancements in agricultural policies, focusing on increasing farmer income through technological innovation and market-driven strategies. In contrast, Indonesia struggles with fragmented farmland, policy inconsistencies, and a lack of modernization in farming techniques.
One of Indonesia's key issues is the lack of long-term planning in its agricultural policies. The government often relies on short-term solutions, such as sudden import policies, to stabilize food supply and prices. However, these inconsistent import policies frequently disrupt local markets, affecting farmers' incomes and discouraging local production. In contrast, Vietnam has emphasized sustainable agricultural practices and technological advancements, leading to increased productivity and higher farmer welfare. By focusing on mechanization, efficient irrigation systems, and research-driven farming techniques, Vietnam has managed to position itself as a strong competitor in the global agricultural market.
Although Indonesia remains competitive in terms of yield per hectare, its agricultural sector struggles to balance economic sustainability with farmer prosperity. The lack of government incentives for modernizing small farms, coupled with limited access to agricultural financing, makes it difficult for farmers to improve their productivity. If Indonesia aims to compete with Thailand and Vietnam, policymakers must focus on long-term agricultural reforms, such as land consolidation, investment in agricultural education, and the adoption of smart farming technologies. Without these reforms, Indonesia risks falling further behind its regional counterparts in agricultural development and economic resilience.` };
T.Q.LBE = [
{ w: 'lbe1', t: 'Detail', d: 1, q: `Who emphasizes the importance of mental health in maintaining overall well-being?`,
  o: ['Liam Roberts', 'Sophia Martinez', 'Daniel Wong', 'Michael Scott', 'Hannah Lee'], a: 3,
  e: `Michael Scott: "Mental health is just as important as physical health."` },
{ w: 'lbe1', t: 'Vocabulary', d: 1, q: `The word "hydrated" in Liam Roberts' post is closest in meaning to ...`,
  o: ['Well-supplied with water', 'Refreshed', 'Moisturized', 'Nourished', 'Energized'], a: 0,
  e: `Hydrated = having enough water in the body. The context ("Drink plenty of water", "dehydration") confirms it.` },
{ w: 'lbe1', t: 'Detail', d: 1, q: `Which statement is **not** included in the discussion?`,
  o: ['Drinking enough water helps maintain energy levels', 'Processed foods contain hidden unhealthy ingredients', 'Meditation can help reduce stress', 'Taking vitamins daily is essential for good health', 'Getting enough sleep strengthens the immune system'], a: 3,
  e: `No member mentions vitamins. The other statements come from Liam, Hannah, Michael, and Sophia.` },
{ w: 'lbe1', t: 'Tone', d: 1, q: `What is the tone of the discussion?`,
  o: ['Encouraging', 'Indifferent', 'Pessimistic', 'Judgmental', 'Critical'], a: 0,
  e: `Members give positive, practical tips ("Move your body!", "makes a big difference"). The tone is encouraging.` },
{ w: 'lbe2', t: 'Comparing texts', d: 2, q: `What is the relationship between both texts?`,
  o: ['The first text provides a detailed study, while the second text gives only a summary.', 'The first text provides a general overview, while the second text elaborates on the research methodology, findings, and implications.', 'The first and second texts discuss different topics with no connection.', 'The first text discusses the impact of noise pollution on all bird species, while the second focuses only on the Galápagos yellow warbler.', 'The two texts are unrelated because they discuss different aspects of the Galápagos ecosystem.'], a: 1,
  e: `Both cover the same study. Text 2 adds details: the journal, the method (playing songs through speakers at different sites), Floreana Island, and behavioral plasticity for conservation.` },
{ w: 'lbe2', t: 'Paraphrase', d: 1, q: `Paraphrase the following sentence:
"The findings emphasize the broader impact of human activities on wildlife behavior."`,
  o: ['The study emphasizes that wildlife behavior has no connection to human activities.', 'The results highlight the significant influence of human actions on the behavior of wild animals.', 'The findings reveal that only Galápagos yellow warblers are affected by human activities.', 'The study proves that all bird species change their behavior due to traffic noise.', 'The research suggests that birds adapt their songs to compete with other species.'], a: 1,
  e: `findings → results; emphasize → highlight; broader impact → significant influence; human activities → human actions; wildlife behavior → behavior of wild animals.` },
{ w: 'lbe2', t: 'Detail', d: 1, q: `Fill in the blanks with the correct words from the passage: "The study found that Galápagos yellow warblers exposed to ______ noise showed increased ______, while those in quieter areas displayed ______ aggression."`,
  o: ['industrial – calmness – significant', 'ocean – intelligence – minor', 'traffic – aggression – reduced', 'construction – passiveness – extreme', 'road – activity – severe'], a: 2,
  e: `Text 2: "birds living closer to roads exhibited increased aggression, while those in quieter areas showed reduced aggression" (caused by traffic noise).` },
{ w: 'lbe2', t: 'Inference', d: 2, q: `What can we infer from the second text?`,
  o: ['The Galápagos yellow warblers have developed long-term adaptations to noise pollution.', 'Human activities, such as tourism and vehicle use, indirectly impact wildlife behavior.', 'The increase in vehicle noise has no effect on the aggression of birds.', 'Birds in high-traffic areas struggle to survive due to excessive noise pollution.', 'The study suggests that noise pollution is not a major concern for conservation efforts.'], a: 1,
  e: `Tourism and population growth → more vehicles → more noise → changed bird behavior. The impact is indirect. "Long-term adaptations" and "struggle to survive" are not stated.` },
{ w: 'lbe3', t: 'Detail', d: 1, q: `Who suggests having more than one source of income?`,
  o: ['Lisa Monroe', 'David Chang', 'Sophia Bennett', 'Jason Reed', 'Mark Sullivan'], a: 3,
  e: `Jason Reed: "diversify your income … Having multiple income streams can protect you."` },
{ w: 'lbe3', t: 'Vocabulary', d: 1, q: `The phrase "pile up" in Sophia Bennett's post is closest in meaning to ...`,
  o: ['disappear', 'accumulate', 'decrease', 'stabilize', 'transfer'], a: 1,
  e: `Debt "piles up quickly due to high interest rates", meaning it grows or accumulates.` },
{ w: 'lbe3', t: 'Detail', d: 1, q: `Which statement is **not** mentioned in the thread?`,
  o: ['Creating a monthly budget helps people avoid spending more than they earn.', 'Starting to invest early allows people to benefit from compound interest.', 'Paying the full credit card balance each month helps avoid debt.', 'Buying insurance is the safest way to protect personal finances.', 'Having multiple income streams offers protection in uncertain times.'], a: 3,
  e: `Insurance is never mentioned in the thread.` },
{ w: 'lbe3', t: 'Comparing ideas', d: 2, q: `Which two participants share the most similar idea?`,
  o: ['Lisa Monroe and Mark Sullivan', 'David Chang and Sophia Bennett', 'Jason Reed and Lisa Monroe', 'Sophia Bennett and Jason Reed', 'Morgan Carter and David Chang'], a: 0,
  e: `Lisa: "don't spend more than you earn". Mark: "Spend less than you earn". Both share the same core principle.` },
{ w: 'lbe4', t: 'Text organization', d: 2, q: `What is the correlation between paragraphs [2] and [3] in the text?`,
  o: ['Paragraph [2] presents the conclusion, while paragraph [3] introduces the topic.', "Paragraph [2] describes Hiemstra's earlier observations of birds using human waste, while paragraph [3] presents a specific study showing how plastic helps coots reuse their nests.", 'Paragraph [2] presents a counterargument, while paragraph [3] refutes it.', 'Paragraph [2] provides historical context, while paragraph [3] discusses modern advancements.', 'Paragraphs [2] and [3] are unrelated.'], a: 1,
  e: `[2] gives Hiemstra's general observations (masks, antibird spikes). [3] describes one specific excavation in 2021 and explains that plastic makes nests stable enough to reuse.` },
{ w: 'lbe4', t: 'Vocabulary', d: 1, q: `Which word is closest in meaning to "excavated" in paragraph [3]?`,
  o: ['Built', 'Dug up', 'Destroyed', 'Cleaned', 'Photographed'], a: 1,
  e: `Excavate = dig up or uncover, as archaeologists do. The text even compares Hiemstra to "an archaeologist".` },
{ w: 'lbe4', t: 'Inference', d: 3, q: `What can be inferred about the author's opinion on the topic?`,
  o: ["The author is concerned about plastic pollution but finds the birds' adaptation fascinating.", 'The author believes plastic waste is beneficial for bird nesting.', 'The author thinks plastic in nests should be encouraged as a conservation effort.', 'The author suggests that plastic use in bird nests has no ecological impact.', 'The author is neutral and does not express an opinion.'], a: 0,
  e: `"shows … how much plastic now litters the environment" signals concern, while "the power of using human-made products to learn about the natural world" and the archaeology comparison signal fascination.` },
{ w: 'lbe4', t: 'Tone', d: 2, q: `What is the tone of the author in this text?`,
  o: ['Neutral', 'Concerned yet intrigued', 'Analytical', 'Sarcastic', 'Critical'], a: 1,
  e: `Same evidence as the previous question: worry about plastic litter combined with interest in what the nests reveal. "Concerned yet intrigued".` },
{ w: 'lbe5', t: 'Detail', d: 1, q: `According to Text 1, what percentage of Indonesian farmers have only completed elementary school?`,
  o: ['13%', '29%', '60%', '73%', '80%'], a: 3,
  e: `"Statistics show that 73% of Indonesian farmers have only completed elementary school." (13% is the GDP share; 29% is the workforce share.)` },
{ w: 'lbe5', t: 'Comparing texts', d: 2, q: `Which statement is supported by both texts?`,
  o: ['Thai farmers have a larger average farm size than Indonesian farmers.', 'Vietnamese farmers earn less than Indonesian farmers.', 'Indonesia has the smallest total agricultural area among the three countries.', "Indonesia's yield per hectare is the lowest in the region.", "Agriculture is the largest contributor to Indonesia's GDP."], a: 0,
  e: `Text 1: Thai 4 ha vs Indonesia 0.5 ha. Text 2: Thailand's "larger average farm size of 4 hectares" and Indonesia's "fragmented farmland". Other options contradict at least one text.` },
{ w: 'lbe5', t: 'Comparing texts', d: 2, q: `How does Text 2 differ from Text 1?`,
  o: ['Text 2 rejects the problems described in Text 1.', 'Text 2 discusses the manufacturing sector, while Text 1 discusses agriculture.', "Text 2 compares Indonesia with Thailand and Vietnam and recommends long-term reforms, while Text 1 focuses mainly on Indonesia's internal problems.", 'Text 2 only repeats the statistics presented in Text 1.', "Text 2 argues that Indonesia's agricultural sector needs no reform."], a: 2,
  e: `Text 1 analyzes Indonesia's own problems (education, income, land). Text 2 is a regional comparison and ends with policy recommendations.` },
{ w: 'lbe5', t: 'Vocabulary', d: 1, q: `The word "fragmented" in the phrase "fragmented land ownership" (Text 1, paragraph 1) is closest in meaning to ...`,
  o: ['fully protected', 'divided into small parts', 'newly purchased', 'widely irrigated', 'legally registered'], a: 1,
  e: `Fragmented = broken into small pieces. Paragraph 3 explains it: the average farm is only 0.5 hectares.` }
];
}
{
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
}
})();
