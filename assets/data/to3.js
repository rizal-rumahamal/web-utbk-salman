/* Try Out 3 — Learning Camp Salman. JANGAN diedit langsung: ubah src/to3/*.js lalu jalankan tools/build-to.sh */
(function () { const T = window.TO_DATA[3] = { W: {}, Q: {} };
{
const KS = ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'];
T.Q.PU = [
{ t: 'Induktif', d: 2, q: `Sebuah perusahaan rintisan mengklaim aplikasi pengingat minum obat buatannya meningkatkan kepatuhan pasien hipertensi dalam meminum obat.
Data yang paling MEMPERKUAT klaim tersebut adalah ...`,
  o: ['Aplikasi itu telah diunduh lebih dari satu juta kali.', 'Dalam uji coba, 400 pasien dibagi acak menjadi dua kelompok; kepatuhan kelompok pengguna aplikasi 85%, sedangkan kelompok tanpa aplikasi 60%.', 'Banyak dokter merekomendasikan aplikasi kesehatan.', 'Pasien hipertensi sering lupa minum obat.', 'Aplikasi itu memiliki tampilan yang menarik.'], a: 1,
  e: `Uji acak dengan kelompok pembanding menyingkirkan faktor lain, sehingga perbedaan kepatuhan paling mungkin disebabkan aplikasi.` },
{ t: 'Induktif', d: 2, q: `Setelah memasang kamera pengawas (CCTV) di 20 persimpangan, jumlah pelanggaran lalu lintas di persimpangan tersebut turun 30%. Wali kota menyimpulkan bahwa CCTV efektif menekan pelanggaran.
Pernyataan yang paling MELEMAHKAN simpulan wali kota adalah ...`,
  o: ['Harga CCTV semakin murah.', 'Pada periode yang sama, jumlah polisi lalu lintas di 20 persimpangan itu ditambah dua kali lipat.', 'Sebagian warga tidak tahu ada CCTV.', 'CCTV juga dipasang di pusat perbelanjaan.', 'Pelanggaran lalu lintas sering terjadi pada malam hari.'], a: 1,
  e: `Penambahan polisi di lokasi yang sama adalah penjelasan lain atas penurunan pelanggaran.` },
{ t: 'Induktif', d: 2, q: `Survei di lima kampus menunjukkan mahasiswa yang tidur kurang dari 6 jam per malam memiliki IPK rata-rata 0,4 lebih rendah dibanding mahasiswa yang tidur 7–8 jam.
Simpulan yang paling tepat adalah ...`,
  o: ['Kurang tidur pasti menurunkan IPK.', 'IPK rendah menyebabkan mahasiswa sulit tidur.', 'Terdapat hubungan antara durasi tidur dan IPK pada mahasiswa yang disurvei.', 'Semua mahasiswa yang tidur 8 jam memiliki IPK tinggi.', 'Durasi tidur tidak berhubungan dengan prestasi.'], a: 2,
  e: `Survei hanya menunjukkan hubungan (korelasi) pada sampel. Arah sebab-akibat belum dapat dipastikan.` },
{ t: 'Induktif', d: 2, q: `BENIH : POHON = ...`,
  o: ['kayu : meja', 'bata : tembok', 'kepompong : kupu-kupu', 'susu : keju', 'awan : hujan'], a: 2,
  e: `Benih tumbuh secara alami menjadi pohon (tahap awal makhluk hidup menjadi bentuk dewasa). Kepompong berkembang menjadi kupu-kupu. Kayu, bata, dan susu diolah manusia.` },
{ t: 'Induktif', d: 2, q: `1, 4, 3, 8, 5, 12, 7, ...
Bilangan berikutnya adalah ...`,
  o: ['9', '14', '15', '16', '20'], a: 3,
  e: `Suku ganjil: 1, 3, 5, 7 (+2). Suku genap: 4, 8, 12, 16 (+4). Suku ke-8 adalah 16.` },
{ t: 'Induktif', d: 2, q: `AZ, BY, CX, DW, ...
Pasangan huruf berikutnya adalah ...`,
  o: ['EU', 'EV', 'FV', 'EW', 'FU'], a: 1,
  e: `Huruf pertama maju (A, B, C, D, E); huruf kedua mundur dari Z (Z, Y, X, W, V).` },
{ t: 'Induktif', d: 3, q: `Tiga sekolah menerapkan larangan membawa ponsel ke kelas. Dalam setahun, nilai rata-rata dua sekolah naik, sedangkan satu sekolah tidak berubah.
Simpulan yang paling dapat dipertanggungjawabkan adalah ...`,
  o: ['Larangan ponsel pasti menaikkan nilai.', 'Larangan ponsel tidak berpengaruh sama sekali.', 'Larangan ponsel mungkin berkaitan dengan kenaikan nilai, tetapi buktinya belum konsisten.', 'Sekolah ketiga melanggar aturan.', 'Semua sekolah harus melarang ponsel.'], a: 2,
  e: `Hasil campuran pada sampel kecil hanya mendukung simpulan hati-hati.` },
{ t: 'Induktif', d: 3, q: `Angka kematian pasien di Rumah Sakit A dua kali lebih tinggi daripada di Rumah Sakit B. Sebuah media menyimpulkan bahwa pelayanan Rumah Sakit A lebih buruk.
Pernyataan yang merupakan PENJELASAN ALTERNATIF paling kuat adalah ...`,
  o: ['Rumah Sakit A lebih besar.', 'Rumah Sakit A adalah rumah sakit rujukan yang menerima pasien dengan kondisi paling berat dari daerah lain.', 'Rumah Sakit B memiliki taman yang luas.', 'Biaya di Rumah Sakit A lebih mahal.', 'Rumah Sakit B baru dibangun.'], a: 1,
  e: `Jika A menangani pasien paling parah, angka kematian lebih tinggi wajar terjadi meskipun pelayanannya baik.` },
{ t: 'Induktif', d: 3, k: 'bs', q: `| Produk | Diskon | Kenaikan penjualan |
|---|---|---|
| A | 10% | 5% |
| B | 20% | 18% |
| C | 30% | 20% |
| D | 40% | 22% |
Tentukan apakah setiap pernyataan DAPAT disimpulkan dari data (Benar) atau TIDAK (Salah).`,
  st: ['Semakin besar diskon, kenaikan penjualan cenderung semakin besar.', 'Pada diskon di atas 20%, tambahan diskon 10% hanya diikuti tambahan kenaikan penjualan yang kecil.', 'Diskon 50% pasti menaikkan penjualan lebih dari 22%.', 'Produk D memberikan keuntungan paling besar.'],
  a: [true, true, false, false],
  e: `(1) Pola naik. (2) Dari B ke C dan C ke D hanya +2 poin. (3) Ekstrapolasi tidak pasti. (4) Data keuntungan tidak tersedia; diskon besar bisa mengurangi keuntungan.` },
{ t: 'Induktif', d: 2, q: `Bimbingan belajar X mengiklankan bahwa seluruh 20 siswanya tahun lalu lolos PTN, sehingga bimbel X "menjamin kelulusan".
Pernyataan yang paling MELEMAHKAN klaim tersebut adalah ...`,
  o: ['Bimbel X memiliki ruang kelas ber-AC.', 'Bimbel X hanya menerima siswa yang lolos tes masuk dengan nilai sangat tinggi.', 'Biaya bimbel X cukup mahal.', 'Sebagian siswa bimbel X berasal dari luar kota.', 'Bimbel X sudah berdiri sepuluh tahun.'], a: 1,
  e: `Jika siswa sudah unggul sejak awal, kelulusan mereka mungkin bukan karena bimbel. Selain itu, sampel 20 orang terlalu kecil untuk "menjamin".` },

{ t: 'Deduktif', d: 1, q: `Semua mahasiswa kedokteran wajib mengikuti praktikum anatomi.
Sebagian peserta seminar adalah mahasiswa kedokteran.
Simpulan yang tepat adalah ...`,
  o: ['Semua peserta seminar wajib mengikuti praktikum anatomi.', 'Sebagian peserta seminar wajib mengikuti praktikum anatomi.', 'Semua yang mengikuti praktikum anatomi adalah peserta seminar.', 'Tidak ada peserta seminar yang mengikuti praktikum anatomi.', 'Sebagian mahasiswa kedokteran tidak mengikuti seminar.'], a: 1,
  e: `Peserta seminar yang mahasiswa kedokteran pasti wajib praktikum.` },
{ t: 'Deduktif', d: 2, q: `Jika Arif lulus seleksi, ia akan kuliah di Bandung.
Jika Arif kuliah di Bandung, ia akan tinggal bersama pamannya.
Arif tidak tinggal bersama pamannya.
Simpulan yang sah adalah ...`,
  o: ['Arif lulus seleksi.', 'Arif kuliah di Bandung.', 'Arif tidak lulus seleksi.', 'Arif tinggal di asrama.', 'Paman Arif tidak tinggal di Bandung.'], a: 2,
  e: `Silogisme: lulus ⇒ tinggal bersama paman. Modus tollens: tidak tinggal bersama paman ⇒ tidak lulus.` },
{ t: 'Deduktif', d: 2, q: `Ingkaran dari "Jika harga BBM naik, maka harga sembako naik" adalah ...`,
  o: ['Jika harga BBM tidak naik, maka harga sembako tidak naik.', 'Harga BBM naik dan harga sembako tidak naik.', 'Harga BBM tidak naik atau harga sembako naik.', 'Jika harga sembako naik, maka harga BBM naik.', 'Harga BBM tidak naik dan harga sembako naik.'], a: 1,
  e: `¬(p ⇒ q) ≡ p ∧ ¬q.` },
{ t: 'Deduktif', d: 2, q: `Pernyataan yang setara dengan "Semua peserta yang hadir mendapat konsumsi" adalah ...`,
  o: ['Semua yang mendapat konsumsi adalah peserta yang hadir.', 'Tidak ada peserta hadir yang tidak mendapat konsumsi.', 'Ada peserta hadir yang tidak mendapat konsumsi.', 'Peserta yang tidak hadir tidak mendapat konsumsi.', 'Sebagian peserta yang hadir mendapat konsumsi.'], a: 1,
  e: `∀x (H ⇒ K) ≡ ¬∃x (H ∧ ¬K). Pilihan A konvers, C ingkaran, D invers.` },
{ t: 'Deduktif', d: 3, q: `Lima kelompok (K, L, M, N, O) presentasi satu kelompok per hari dari Senin sampai Jumat.
• M presentasi hari Rabu.
• N presentasi tepat sehari setelah K.
• O tidak presentasi hari Senin.
• L presentasi setelah O (tidak harus berurutan).
Kelompok yang presentasi hari Kamis adalah ...`,
  o: ['K', 'L', 'M', 'N', 'O'], a: 4,
  e: `Pasangan K–N: (Senin, Selasa) atau (Kamis, Jumat).
Jika (Kamis, Jumat): L dan O di Senin–Selasa; O tidak Senin, jadi O Selasa, L Senin, padahal L harus setelah O ✗.
Jadi K Senin, N Selasa. O dan L di Kamis–Jumat dengan L setelah O: O Kamis, L Jumat.` },
{ t: 'Deduktif', d: 2, q: `P lebih tinggi daripada Q. R lebih pendek daripada Q. S lebih tinggi daripada P. Tinggi T berada di antara Q dan P.
Orang dengan tinggi urutan ketiga dari yang tertinggi adalah ...`,
  o: ['P', 'Q', 'R', 'S', 'T'], a: 4,
  e: `Urutan: S > P > T > Q > R. Urutan ketiga adalah T.` },
{ t: 'Deduktif', d: 2, q: `Semua buah yang dijual di toko itu adalah buah impor.
Sebagian buah impor harganya mahal.
Simpulan: Sebagian buah yang dijual di toko itu harganya mahal.
Kualitas simpulan tersebut adalah ...`,
  o: KS, a: 1,
  e: `Buah impor yang mahal belum tentu dijual di toko itu. Simpulan bisa benar, bisa tidak: mungkin benar.` },
{ t: 'Deduktif', d: 2, q: `Rani memilih peminatan kimia atau biologi.
Jika memilih biologi, ia wajib praktikum setiap Sabtu.
Rani tidak dapat praktikum pada hari Sabtu.
Simpulan yang sah adalah ...`,
  o: ['Rani memilih biologi.', 'Rani memilih kimia.', 'Rani memilih kimia dan biologi.', 'Rani tidak memilih peminatan apa pun.', 'Rani praktikum hari Minggu.'], a: 1,
  e: `Tidak dapat praktikum Sabtu ⇒ tidak memilih biologi (modus tollens). Kimia atau biologi, bukan biologi, maka kimia.` },
{ t: 'Deduktif', d: 3, q: `Semua peserta yang lulus tahap 1 mengikuti tahap 2.
Semua peserta tahap 2 diwawancarai.
Dina tidak mengikuti tahap 2.
Pernyataan yang PASTI benar adalah ...`,
  o: ['Dina diwawancarai.', 'Dina tidak lulus tahap 1.', 'Dina tidak diwawancarai.', 'Dina lulus tahap 1.', 'Semua yang diwawancarai lulus tahap 1.'], a: 1,
  e: `Kontraposisi premis 1: tidak ikut tahap 2 ⇒ tidak lulus tahap 1. Apakah Dina diwawancarai tidak dapat dipastikan, karena wawancara mungkin juga untuk orang lain.` },
{ t: 'Deduktif', d: 3, k: 'bs', q: `Jika rapat dimulai tepat waktu, semua materi selesai dibahas.
Jika semua materi selesai dibahas, notulen dibagikan pada hari itu.
Notulen tidak dibagikan pada hari itu.
Tentukan apakah setiap pernyataan PASTI BENAR (Benar) atau TIDAK PASTI BENAR (Salah).`,
  st: ['Rapat tidak dimulai tepat waktu.', 'Tidak semua materi selesai dibahas.', 'Rapat dimulai terlambat lebih dari satu jam.', 'Jika notulen dibagikan pada hari itu, rapat dimulai tepat waktu.'],
  a: [true, true, false, false],
  e: `Modus tollens dua kali memberi (2) lalu (1). (3) Besarnya keterlambatan tidak diketahui. (4) Konvers dari rantai implikasi, tidak sah.` },

{ t: 'Kuantitatif', d: 1, q: `Jika $2^{x+1}=32$, maka nilai $x^2$ adalah ...`,
  o: ['9', '16', '25', '36', '64'], a: 1,
  e: `$2^{x+1}=2^5$, jadi $x=4$ dan $x^2=16$.` },
{ t: 'Kuantitatif', d: 1, q: `Nilai $\\frac34$ dari $\\frac23$ dari 120 adalah ...`,
  o: ['45', '50', '60', '72', '80'], a: 2,
  e: `$\\frac23\\times120=80$, lalu $\\frac34\\times80=60$.` },
{ t: 'Kuantitatif', d: 2, q: `100, 95, 85, 70, 50, ...
Bilangan berikutnya adalah ...`,
  o: ['20', '25', '30', '35', '40'], a: 1,
  e: `Selisih −5, −10, −15, −20, lalu −25: $50-25=25$.` },
{ t: 'Kuantitatif', d: 2, q: `Andi dapat mengecat pagar dalam 4 jam, sedangkan Beni dalam 12 jam. Jika bekerja bersama, pagar selesai dicat dalam ...`,
  o: ['2 jam', '3 jam', '4 jam', '6 jam', '8 jam'], a: 1,
  e: `$\\frac14+\\frac1{12}=\\frac4{12}=\\frac13$ per jam, sehingga 3 jam.` },
{ t: 'Kuantitatif', d: 2, q: `Sebuah mobil berangkat dengan kecepatan 60 km/jam selama 2 jam. Pada perjalanan pulang melalui jalan yang sama, mobil memerlukan waktu 3 jam. Kecepatan rata-rata saat pulang adalah ...`,
  o: ['30 km/jam', '36 km/jam', '40 km/jam', '45 km/jam', '50 km/jam'], a: 2,
  e: `Jarak 120 km. $120:3=40$ km/jam.` },
{ t: 'Kuantitatif', d: 2, q: `P = jumlah besar sudut dalam segi lima
Q = $5\\times100^\\circ$
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 0,
  e: `Jumlah sudut dalam segi-$n$ $=(n-2)\\times180^\\circ$. Segi lima: $540^\\circ>500^\\circ$.` },
{ t: 'Kuantitatif', d: 3, q: `Di sebuah sekolah, 30% siswa adalah laki-laki. Sebanyak 40% siswa laki-laki dan 60% siswa perempuan mengikuti pramuka. Persentase seluruh siswa yang mengikuti pramuka adalah ...`,
  o: ['48%', '50%', '52%', '54%', '56%'], a: 3,
  e: `$0{,}3\\times0{,}4+0{,}7\\times0{,}6=0{,}12+0{,}42=0{,}54$.` },
{ t: 'Kuantitatif', d: 1, q: `Jika $\\dfrac xy=\\dfrac34$ dan $y=20$, maka $x+y=$ ...`,
  o: ['25', '30', '35', '40', '45'], a: 2,
  e: `$x=15$, sehingga $x+y=35$.` },
{ t: 'Kuantitatif', d: 2, q: `Bilangan bulat positif terkecil yang habis dibagi 4, 6, dan 9 adalah ...`,
  o: ['18', '24', '36', '54', '72'], a: 2,
  e: `KPK(4, 6, 9) $=2^2\\cdot3^2=36$.` },
{ t: 'Kuantitatif', d: 3, k: 'is', q: `Nilai dari $1+3+5+\\dots+39$ adalah ...`,
  a: 400,
  e: `Ada 20 bilangan ganjil. Jumlah $n$ bilangan ganjil pertama $=n^2=400$.` }
];
}
{
T.W.ppu1 = { judul: 'Kota Spons', teks: `(1) Banjir perkotaan kerap dianggap semata-mata akibat curah hujan ekstrem. (2) Padahal, masalah utamanya sering terletak pada permukaan kota yang **kedap** air. (3) Aspal, beton, dan atap bangunan membuat air hujan tidak dapat meresap ke tanah sehingga seluruhnya mengalir ke saluran. (4) Konsep kota spons berupaya membalik keadaan itu. (5) Taman cekung, trotoar **berpori**, dan atap hijau dirancang untuk menahan air hujan, lalu melepaskannya perlahan. (6) Di sejumlah kota di Tiongkok yang menerapkan konsep ini, genangan pada musim hujan berkurang secara signifikan. (7) Meski begitu, kota spons bukan **obat mujarab**; saluran drainase yang memadai tetap diperlukan untuk hujan berintensitas sangat tinggi.` };
T.W.ppu2 = { judul: 'Bahasa Daerah', teks: `(1) Dari sekitar 718 bahasa daerah di Indonesia, banyak yang jumlah penuturnya terus berkurang. (2) Sebuah bahasa dinyatakan terancam punah apabila tidak lagi diwariskan kepada anak-anak. (3) .... (4) Akibatnya, bahasa daerah hanya dikuasai generasi tua. (5) Upaya **revitalisasi** dilakukan dengan memasukkan bahasa daerah ke muatan lokal sekolah dan mendokumentasikan cerita rakyat. (6) Namun, para ahli menegaskan bahwa kunci utama pelestarian tetap berada di rumah: bahasa harus dipakai dalam percakapan sehari-hari keluarga.` };
T.W.ppu4 = { judul: 'Waktu Layar Anak', teks: `Organisasi Kesehatan Dunia merekomendasikan agar anak usia 2–5 tahun tidak menatap layar lebih dari satu jam per hari. Namun, sebuah survei di Indonesia menemukan rata-rata balita di perkotaan menghabiskan tiga jam per hari di depan layar.
Paparan layar yang berlebihan dikaitkan dengan keterlambatan bicara. Saat menonton video, anak menerima bahasa secara pasif; tidak ada interaksi **timbal balik** yang merangsang anak untuk merespons dan berbicara.
Meski demikian, tidak semua waktu layar sama buruknya. Panggilan video dengan kakek dan nenek, misalnya, melibatkan percakapan dua arah. Oleh karena itu, orang tua perlu memperhatikan kualitas interaksi, bukan semata-mata durasi.` };
T.Q.PPU = [
{ t: 'Makna kata', d: 1, w: 'ppu1', q: `Makna kata **kedap** pada kalimat (2) adalah ...`,
  o: ['mudah basah', 'tidak dapat ditembus', 'licin', 'berlubang', 'mudah rusak'], a: 1,
  e: `Kalimat (3) menjelaskan bahwa air tidak dapat meresap. <i>Kedap air</i> berarti tidak dapat ditembus air.` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu1', q: `Hubungan kalimat (3) terhadap kalimat (2) adalah ...`,
  o: ['kalimat (3) membantah kalimat (2)', 'kalimat (3) merinci maksud permukaan kota yang kedap air', 'kalimat (3) menyimpulkan kalimat (2)', 'kalimat (3) memberi solusi atas kalimat (2)', 'kalimat (3) tidak berhubungan dengan kalimat (2)'], a: 1,
  e: `Kalimat (3) menyebut contoh permukaan kedap (aspal, beton, atap) dan akibatnya, sehingga merinci kalimat (2).` },
{ t: 'Ungkapan', d: 2, w: 'ppu1', q: `Ungkapan **obat mujarab** pada kalimat (7) bermakna ...`,
  o: ['obat yang mahal', 'solusi yang pasti ampuh untuk segala keadaan', 'cara pengobatan tradisional', 'kebijakan pemerintah', 'jalan keluar sementara'], a: 1,
  e: `Kalimat (7) menyatakan kota spons tidak cukup untuk hujan sangat tinggi. Jadi <i>bukan obat mujarab</i> berarti bukan solusi yang pasti ampuh untuk segala keadaan.` },
{ t: 'Gagasan utama', d: 2, w: 'ppu1', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Curah hujan ekstrem adalah penyebab tunggal banjir kota.', 'Kota spons membantu mengurangi banjir dengan menahan air hujan, meski tetap perlu didukung drainase.', 'Kota-kota di Tiongkok bebas banjir.', 'Aspal dan beton harus dilarang.', 'Atap hijau mempercantik kota.'], a: 1,
  e: `Teks menjelaskan masalah permukaan kedap, konsep kota spons, hasilnya, dan batasannya.` },
{ t: 'Makna kata', d: 2, w: 'ppu1', q: `Kata **berpori** pada kalimat (5) paling tepat bermakna ...`,
  o: ['berwarna gelap', 'memiliki lubang-lubang kecil yang dapat dilalui air', 'licin dan rata', 'terbuat dari kayu', 'lebih lebar dari biasanya'], a: 1,
  e: `Trotoar berpori dirancang agar air meresap, sehingga memiliki lubang-lubang kecil.` },

{ t: 'Kepaduan paragraf', d: 3, w: 'ppu2', q: `Kalimat yang paling tepat untuk mengisi bagian (3) adalah ...`,
  o: ['Bahasa Indonesia adalah bahasa persatuan.', 'Banyak orang tua di perkotaan memilih berbicara dalam bahasa Indonesia dengan anaknya agar anak tidak kesulitan di sekolah.', 'Cerita rakyat banyak mengandung nilai moral.', 'Jumlah penduduk Indonesia terus bertambah.', 'Bahasa daerah memiliki banyak dialek.'], a: 1,
  e: `Kalimat (3) harus menjadi sebab dari kalimat (4) ("Akibatnya, bahasa hanya dikuasai generasi tua") dan sejalan dengan kalimat (2) tentang tidak diwariskannya bahasa.` },
{ t: 'Makna kata', d: 2, w: 'ppu2', q: `Makna kata **revitalisasi** pada kalimat (5) adalah ...`,
  o: ['penghapusan', 'upaya menghidupkan kembali', 'penerjemahan', 'pembatasan', 'perbandingan'], a: 1,
  e: `Revitalisasi berarti proses atau upaya menghidupkan atau menggiatkan kembali.` },
{ t: 'Hubungan antarkalimat', d: 3, w: 'ppu2', q: `Hubungan kalimat (6) dengan kalimat (5) adalah ...`,
  o: ['Kalimat (6) memberi contoh upaya di kalimat (5).', 'Kalimat (6) menegaskan bahwa upaya di kalimat (5) belum cukup tanpa penggunaan bahasa di rumah.', 'Kalimat (6) menjelaskan penyebab kalimat (5).', 'Kalimat (6) menolak seluruh upaya di kalimat (5).', 'Kalimat (6) mengulang kalimat (5).'], a: 1,
  e: `<i>Namun</i> menandai pertentangan, tetapi isinya tidak menolak upaya sekolah; kalimat (6) menyatakan kunci utamanya ada di rumah.` },
{ t: 'Pembentukan kata', d: 2, w: 'ppu2', q: `Makna imbuhan pada kata <i>penuturnya</i> dalam kalimat (1) sama dengan makna imbuhan pada kata ...`,
  o: ['penggaris', 'pendaki', 'penginapan', 'pemanis', 'pendidikan'], a: 1,
  e: `<i>Penutur</i> = orang yang bertutur (pelaku). <i>Pendaki</i> = orang yang mendaki. Penggaris dan pemanis bermakna alat/bahan, penginapan tempat, pendidikan proses.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu2', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan isi teks (Benar) atau TIDAK (Salah).`,
  st: ['Indonesia memiliki sekitar 718 bahasa daerah.', 'Semua bahasa daerah di Indonesia sudah punah.', 'Pewarisan kepada anak-anak menjadi ukuran terancam tidaknya sebuah bahasa.', 'Menurut para ahli, sekolah adalah kunci utama pelestarian bahasa daerah.'],
  a: [true, false, true, false],
  e: `(1) Tersurat. (2) Teks hanya menyebut penutur berkurang. (3) Kalimat (2). (4) Para ahli menyebut kunci utama di rumah.` },

{ t: 'Antonim', d: 2, q: `Para ilmuwan masih **skeptis** terhadap klaim bahwa suplemen itu dapat menyembuhkan segala penyakit.
Antonim kata bercetak tebal adalah ...`,
  o: ['ragu', 'yakin', 'curiga', 'kritis', 'bimbang'], a: 1,
  e: `<i>Skeptis</i> berarti kurang percaya atau ragu. Lawannya adalah <i>yakin</i>.` },
{ t: 'Polisemi', d: 3, q: `Kata **jatuh** pada kalimat berikut yang maknanya SAMA dengan kata <i>jatuh</i> dalam "Harga saham perusahaan itu jatuh setelah laporan keuangannya diumumkan" adalah ...`,
  o: ['Adik jatuh dari sepeda.', 'Hari raya tahun ini jatuh pada hari Senin.', 'Nilai tukar rupiah jatuh tajam pekan lalu.', 'Ia jatuh cinta pada pandangan pertama.', 'Pilihannya jatuh pada baju merah.'], a: 2,
  e: `Makna yang dicari adalah turun drastis (nilai/harga). Pilihan C bermakna sama. Pilihan lain: terjatuh secara fisik, bertepatan, mulai mencintai, dan terpilih.` },
{ t: 'Bahasa buatan', d: 2, q: `Dalam suatu bahasa:
*nu pa ki* = saya melihat kucing
*nu pa lo* = saya melihat burung
*se pa ki* = dia melihat kucing
*se mi lo* = dia memberi makan burung
Terjemahan "saya memberi makan kucing" adalah ...`,
  o: ['nu mi lo', 'se mi ki', 'nu mi ki', 'nu pa mi', 'ki mi nu'], a: 2,
  e: `<i>nu</i> = saya, <i>se</i> = dia, <i>pa</i> = melihat, <i>mi</i> = memberi makan, <i>ki</i> = kucing, <i>lo</i> = burung. Jadi <i>nu mi ki</i>.` },
{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*tori bas* = air dingin
*tori ka bas* = air tidak dingin
*mela bas* = susu dingin
*mela vun* = susu panas
Terjemahan "air tidak panas" adalah ...`,
  o: ['tori vun', 'tori ka vun', 'ka tori vun', 'mela ka vun', 'tori vun ka'], a: 1,
  e: `<i>tori</i> = air, <i>mela</i> = susu, <i>bas</i> = dingin, <i>vun</i> = panas, <i>ka</i> = tidak dan diletakkan sebelum kata sifat. Jadi <i>tori ka vun</i>.` },
{ t: 'Kata serapan', d: 2, q: `Penulisan kata serapan yang BAKU adalah ...`,
  o: ['aktifitas', 'kreatifitas', 'produktivitas', 'efektifitas', 'sensitifitas'], a: 2,
  e: `Kata serapan dari <i>-ivity</i> ditulis <i>-ivitas</i>: aktivitas, kreativitas, produktivitas, efektivitas, sensitivitas.` },

{ t: 'Gagasan utama', d: 2, w: 'ppu4', q: `Gagasan utama paragraf kedua adalah ...`,
  o: ['Anak sebaiknya tidak menonton video.', 'Paparan layar berlebihan dikaitkan dengan keterlambatan bicara karena minimnya interaksi dua arah.', 'Video anak tidak mengandung bahasa.', 'Anak belajar bicara dari televisi.', 'Orang tua kurang memperhatikan anak.'], a: 1,
  e: `Paragraf kedua menyebut dampak (keterlambatan bicara) dan alasannya (bahasa diterima pasif tanpa timbal balik).` },
{ t: 'Hubungan antarparagraf', d: 3, w: 'ppu4', q: `Hubungan paragraf ketiga dengan paragraf kedua adalah ...`,
  o: ['Paragraf ketiga membantah seluruh isi paragraf kedua.', 'Paragraf ketiga memberi pengecualian dan memperhalus simpulan paragraf kedua.', 'Paragraf ketiga memberi data tambahan tentang keterlambatan bicara.', 'Paragraf ketiga menjelaskan penyebab paragraf kedua.', 'Paragraf ketiga mengulang paragraf kedua.'], a: 1,
  e: `<i>Meski demikian</i> menandai pengecualian: tidak semua waktu layar buruk, misalnya panggilan video dua arah.` },
{ t: 'Makna kata', d: 1, w: 'ppu4', q: `Makna ungkapan **timbal balik** pada paragraf kedua adalah ...`,
  o: ['berulang-ulang', 'saling atau dua arah', 'satu arah', 'cepat', 'berlawanan'], a: 1,
  e: `<i>Timbal balik</i> berarti saling berbalas, dua arah.` },
{ t: 'Simpulan', d: 3, w: 'ppu4', q: `Simpulan yang paling sesuai dengan teks adalah ...`,
  o: ['Semua anak yang menonton video akan terlambat bicara.', 'Panggilan video lebih buruk daripada menonton kartun.', 'Selain membatasi durasi, orang tua perlu mengutamakan waktu layar yang melibatkan interaksi dua arah.', 'Rekomendasi WHO tidak berlaku di Indonesia.', 'Balita di desa tidak menggunakan layar.'], a: 2,
  e: `Paragraf terakhir menekankan kualitas interaksi, dan paragraf pertama menyinggung durasi.` },
{ t: 'Kepaduan paragraf', d: 3, w: 'ppu4', q: `Kalimat yang paling tepat ditambahkan di akhir paragraf ketiga adalah ...`,
  o: ['WHO berkantor pusat di Jenewa.', 'Orang tua dapat menemani anak menonton dan mengajaknya bercakap tentang apa yang dilihat.', 'Harga gawai semakin murah.', 'Anak-anak menyukai video berwarna cerah.', 'Survei dilakukan di lima kota besar.'], a: 1,
  e: `Paragraf ketiga membahas kualitas interaksi. Pilihan B memberi contoh cara meningkatkan interaksi, sehingga padu.` }
];
}
{
T.W.pbm1 = { judul: 'Teks 1', teks: `(1) Para peneliti dari Institut Teknologi Bandung berhasil mengembangkan baterai berbahan dasar natrium. (2) Natrium jauh lebih **melimpah** dan murah dibandingkan dengan litium. (3) .... baterai ini diklaim lebih aman karena tidak mudah terbakar. (4) Meskipun demikian kapasitas penyimpanannya masih sekitar 20% lebih rendah dibandingkan dengan baterai litium. (5) Tim peneliti menargetkan agar supaya produksi skala industri dapat dimulai pada 2027. (6) Pemerintah menyatakan siap mendukung riset tersebut melalui hibah penelitian.` };
T.W.pbm2 = { judul: 'Teks 2', teks: `(1) Menteri pendidikan meresmikan gedung perpustakaan baru di Universitas Mulawarman. (2) Gedung lima lantai itu dilengkapi ruang baca 24 jam dan fasilitas bagi penyandang difabel. (3) Koleksi perpustakaan ini mencapai 200.000 judul, termasuk naskah kuno berbahasa kutai. (4) Mahasiswa dapat meminjam buku secara daring melalui aplikasi. (5) Pengelola berharap perpustakaan itu menjadi pusat kegiatan akademik se-Kalimantan Timur. (6) Peresmian ditandai dengan penandatanganan **prasasti** oleh menteri dan rektor.` };
T.W.pbm3 = { judul: 'Teks 3', teks: `(1) Dalam penelitian ini menggunakan metode survei terhadap 500 responden. (2) Responden dipilih secara acak dari lima kabupaten. (3) Data dikumpulkan melalui kuesioner daring dan wawancara tatap muka. (4) Hasil penelitian menunjukkan bahwa sebagian besar responden memilih berbelanja di pasar tradisional. (5) Alasannya adalah karena harga lebih murah dan dapat ditawar. (6) Para responden-responden juga menyebut keakraban dengan pedagang sebagai alasan lain.` };
T.W.pbm4 = { judul: 'Teks 4', teks: `(1) Indonesia memiliki potensi energi panas bumi terbesar kedua di dunia. (2) .... pemanfaatannya baru sekitar 10% dari potensi tersebut. (3) Hambatan utamanya adalah biaya eksplorasi yang tinggi. (4) .... lokasi sumber panas bumi umumnya berada di kawasan hutan lindung sehingga perizinannya rumit. (5) .... pemerintah perlu memberikan insentif dan menyederhanakan perizinan bagi investor. (6) .... energi panas bumi dapat menjadi **tulang punggung** transisi energi nasional.` };
T.Q.PBM = [
{ t: 'Tanda baca', d: 2, w: 'pbm1', q: `Perbaikan yang tepat untuk kalimat (4) adalah ...`,
  o: ['menambahkan koma setelah <i>Meskipun demikian</i>', 'mengganti <i>Meskipun demikian</i> dengan <i>Meskipun</i>', 'menghapus kata <i>masih</i>', 'menambahkan koma setelah <i>kapasitas</i>', 'mengganti <i>dibandingkan dengan</i> dengan <i>daripada</i>'], a: 0,
  e: `<i>Meskipun demikian</i> adalah ungkapan penghubung antarkalimat, sehingga diikuti koma.` },
{ t: 'Kalimat efektif', d: 2, w: 'pbm1', q: `Kalimat (5) tidak efektif karena ...`,
  o: ['tidak memiliki subjek', 'menggunakan kata bersinonim secara berurutan (<i>agar supaya</i>)', 'tidak memiliki predikat', 'salah menulis angka tahun', 'menggunakan kata tidak baku <i>industri</i>'], a: 1,
  e: `<i>Agar</i> dan <i>supaya</i> bermakna sama, sehingga cukup salah satu.` },
{ t: 'Konjungsi', d: 2, w: 'pbm1', q: `Kata atau ungkapan yang paling tepat untuk mengisi bagian rumpang pada kalimat (3) adalah ...`,
  o: ['Sehingga', 'Selain itu,', 'Namun,', 'Karena itu,', 'Sebaliknya,'], a: 1,
  e: `Kalimat (2) menyebut keunggulan bahan (murah, melimpah); kalimat (3) menambahkan keunggulan lain (aman). Hubungannya penambahan: <i>Selain itu,</i>.` },
{ t: 'Penyuntingan', d: 3, w: 'pbm1', q: `Kalimat yang TIDAK memerlukan perbaikan adalah ...`,
  o: ['kalimat (4)', 'kalimat (5)', 'kalimat (6)', 'kalimat (4) dan (5)', 'kalimat (5) dan (6)'], a: 2,
  e: `(4) kurang koma dan (5) mengandung <i>agar supaya</i>. Kalimat (6) sudah tepat.` },
{ t: 'Makna kata', d: 1, w: 'pbm1', q: `Kata **melimpah** pada kalimat (2) bermakna ...`,
  o: ['langka', 'sangat banyak', 'mahal', 'berbahaya', 'mudah larut'], a: 1,
  e: `<i>Melimpah</i> berarti sangat banyak, sejalan dengan kata <i>murah</i> setelahnya.` },

{ t: 'Ejaan (EYD V)', d: 2, w: 'pbm2', q: `Kesalahan penulisan huruf kapital terdapat pada kalimat ...`,
  o: ['(2) dan (4)', '(1) dan (3)', '(4) dan (6)', '(5) saja', '(2) dan (6)'], a: 1,
  e: `(1) <i>Menteri Pendidikan</i> ditulis kapital karena merujuk pada jabatan dengan nama kementerian tertentu. (3) Nama bahasa: <i>bahasa Kutai</i>. Pada (6), <i>menteri</i> dan <i>rektor</i> tidak diikuti nama, jadi huruf kecil benar.` },
{ t: 'Ejaan (EYD V)', d: 2, w: 'pbm2', q: `Penulisan unsur <i>se-</i> yang benar sesuai kaidah adalah ...`,
  o: ['se-Kalimantan Timur', 'sekalimantan timur', 'se Kalimantan Timur', 'Se-kalimantan Timur', 'seKalimantan Timur'], a: 0,
  e: `Tanda hubung dipakai di antara <i>se-</i> dan kata yang diawali huruf kapital: <i>se-Kalimantan Timur</i>. Kalimat (5) sudah benar.` },
{ t: 'Ejaan (EYD V)', d: 3, k: 'bs', w: 'pbm2', q: `Tentukan apakah setiap pernyataan tentang teks tersebut Benar atau Salah.`,
  st: ['Kata <i>daring</i> pada kalimat (4) harus ditulis miring.', 'Penulisan angka <i>200.000</i> pada kalimat (3) sudah tepat.', 'Kata <i>menteri</i> pada kalimat (6) seharusnya diawali huruf kapital.', 'Kata <i>difabel</i> pada kalimat (2) adalah kata baku.'],
  a: [false, true, false, true],
  e: `(1) <i>Daring</i> adalah kata bahasa Indonesia, tidak dimiringkan. (2) Benar, titik pemisah ribuan. (3) Tidak diikuti nama orang atau instansi, jadi huruf kecil. (4) <i>Difabel</i> tercantum dalam KBBI.` },
{ t: 'Makna kata', d: 1, w: 'pbm2', q: `Makna kata **prasasti** pada kalimat (6) adalah ...`,
  o: ['pita peresmian', 'piagam atau tulisan peringatan yang biasanya dipahat pada batu', 'surat keputusan', 'gunting', 'naskah pidato'], a: 1,
  e: `Prasasti adalah piagam atau tulisan peringatan, biasanya pada batu atau logam.` },
{ t: 'Penyuntingan', d: 2, w: 'pbm2', q: `Kalimat yang penulisannya sudah tepat seluruhnya adalah ...`,
  o: ['kalimat (1)', 'kalimat (3)', 'kalimat (5)', 'kalimat (1) dan (3)', 'kalimat (3) dan (5)'], a: 2,
  e: `Kalimat (1) dan (3) memuat kesalahan huruf kapital. Kalimat (5) sudah tepat, termasuk penulisan <i>se-Kalimantan Timur</i>.` },

{ t: 'Kalimat efektif', d: 2, w: 'pbm3', q: `Perbaikan yang tepat untuk kalimat (1) adalah ...`,
  o: ['Dalam penelitian ini, menggunakan metode survei terhadap 500 responden.', 'Penelitian ini menggunakan metode survei terhadap 500 responden.', 'Di dalam penelitian ini menggunakan metode survei terhadap 500 responden.', 'Dalam penelitian ini menggunakan metode survei kepada 500 responden.', 'Penelitian ini, menggunakan metode survei terhadap 500 responden.'], a: 1,
  e: `Kata depan <i>dalam</i> membuat kalimat tidak bersubjek. Hapus <i>dalam</i> sehingga <i>penelitian ini</i> menjadi subjek. Pilihan E salah karena memisahkan subjek dan predikat dengan koma.` },
{ t: 'Kalimat efektif', d: 2, w: 'pbm3', q: `Perbaikan yang tepat untuk kalimat (6) adalah ...`,
  o: ['Para responden juga menyebut keakraban dengan pedagang sebagai alasan lain.', 'Responden-responden para juga menyebut keakraban dengan pedagang.', 'Para-para responden juga menyebut keakraban dengan pedagang sebagai alasan lain.', 'Para responden-responden juga menyebutkan keakraban dengan pedagang.', 'Para responden juga, menyebut keakraban dengan pedagang sebagai alasan lain.'], a: 0,
  e: `<i>Para</i> sudah menyatakan jamak, sehingga kata ulang <i>responden-responden</i> mubazir.` },
{ t: 'Kalimat efektif', d: 2, w: 'pbm3', q: `Kalimat (5) tidak efektif karena ...`,
  o: ['tidak memiliki subjek', 'menggunakan kata mubazir <i>adalah karena</i>', 'kalimatnya terlalu pendek', 'kata <i>ditawar</i> tidak baku', 'tidak menggunakan tanda koma sebelum <i>dan</i>'], a: 1,
  e: `<i>Alasannya</i> sudah menyatakan sebab, sehingga <i>karena</i> mubazir. Perbaikan: <i>Alasannya adalah harga lebih murah dan dapat ditawar.</i>` },
{ t: 'Kalimat efektif', d: 3, w: 'pbm3', q: `Kalimat yang sudah EFEKTIF adalah ...`,
  o: ['kalimat (1)', 'kalimat (3)', 'kalimat (5)', 'kalimat (6)', 'kalimat (1) dan (6)'], a: 1,
  e: `Kalimat (3) memiliki subjek dan predikat jelas, tanpa kata mubazir. Kalimat (1), (5), dan (6) bermasalah.` },
{ t: 'Kata baku', d: 1, w: 'pbm3', q: `Penulisan yang BAKU adalah ...`,
  o: ['kuisioner', 'kwesioner', 'kuesioner', 'questioner', 'kuesionir'], a: 2,
  e: `Bentuk baku menurut KBBI adalah <i>kuesioner</i>.` },

{ t: 'Konjungsi', d: 2, w: 'pbm4', q: `Ungkapan yang paling tepat untuk mengisi bagian rumpang pada kalimat (2) adalah ...`,
  o: ['Oleh karena itu,', 'Akan tetapi,', 'Selain itu,', 'Dengan demikian,', 'Misalnya,'], a: 1,
  e: `Potensi terbesar kedua (1) berlawanan dengan pemanfaatan yang baru 10% (2). Hubungan pertentangan: <i>Akan tetapi,</i>.` },
{ t: 'Konjungsi', d: 2, w: 'pbm4', q: `Ungkapan yang paling tepat untuk mengisi bagian rumpang pada kalimat (4) adalah ...`,
  o: ['Sebaliknya,', 'Selain itu,', 'Akibatnya,', 'Meskipun begitu,', 'Pertama,'], a: 1,
  e: `Kalimat (3) menyebut hambatan biaya; kalimat (4) menambahkan hambatan lain (lokasi dan perizinan).` },
{ t: 'Konjungsi', d: 2, w: 'pbm4', q: `Ungkapan yang paling tepat untuk mengisi bagian rumpang pada kalimat (5) adalah ...`,
  o: ['Oleh karena itu,', 'Padahal,', 'Sementara itu,', 'Bahkan,', 'Sebaliknya,'], a: 0,
  e: `Kalimat (5) adalah tindak lanjut atas hambatan di kalimat (3) dan (4): hubungan sebab-akibat.` },
{ t: 'Konjungsi', d: 3, w: 'pbm4', q: `Ungkapan yang paling tepat untuk mengisi bagian rumpang pada kalimat (6) adalah ...`,
  o: ['Sebaliknya,', 'Dengan dukungan tersebut,', 'Meskipun begitu,', 'Padahal,', 'Sementara itu,'], a: 1,
  e: `Kalimat (6) menyatakan hasil yang diharapkan bila insentif pada kalimat (5) diberikan.` },
{ t: 'Makna kata', d: 1, w: 'pbm4', q: `Ungkapan **tulang punggung** pada kalimat (6) bermakna ...`,
  o: ['bagian tubuh', 'andalan utama', 'beban berat', 'hambatan', 'cadangan'], a: 1,
  e: `<i>Tulang punggung</i> sebagai ungkapan berarti andalan atau penopang utama.` }
];
}
{
const KD5 = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const PQ4 = ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas'];
T.Q.PK = [
{ t: 'Eksponen', d: 3, q: `Nilai $x$ yang memenuhi $4^x-3\\cdot2^x-4=0$ adalah ...`,
  o: ['0', '1', '2', '3', '4'], a: 2,
  e: `Misal $y=2^x>0$: $y^2-3y-4=0\\Rightarrow(y-4)(y+1)=0$. $y=4$ (karena $y>0$), sehingga $x=2$.` },
{ t: 'Logaritma', d: 2, q: `Jika $\\log2=a$ dan $\\log3=b$, maka $\\log12=$ ...`,
  o: ['$a+b$', '$2a+b$', '$a+2b$', '$2ab$', '$a^2b$'], a: 1,
  e: `$\\log12=\\log(2^2\\cdot3)=2a+b$.` },
{ t: 'Bentuk akar', d: 2, k: 'is', q: `Nilai dari $(\\sqrt5+\\sqrt3)^2+(\\sqrt5-\\sqrt3)^2$ adalah ...`,
  a: 16,
  e: `$(8+2\\sqrt{15})+(8-2\\sqrt{15})=16$.` },
{ t: 'SPLTV', d: 2, q: `Jika $x+y=5$, $y+z=7$, dan $x+z=6$, maka nilai $xyz$ adalah ...`,
  o: ['12', '18', '24', '30', '36'], a: 2,
  e: `Jumlahkan: $2(x+y+z)=18$, sehingga $x+y+z=9$. $z=4$, $x=2$, $y=3$. $xyz=24$.` },
{ t: 'Persamaan kuadrat', d: 3, q: `Akar-akar $x^2-3x-1=0$ adalah $\\alpha$ dan $\\beta$. Persamaan kuadrat yang akar-akarnya $\\alpha+1$ dan $\\beta+1$ adalah ...`,
  o: ['$x^2-5x+3=0$', '$x^2-5x-3=0$', '$x^2-4x+3=0$', '$x^2+5x+3=0$', '$x^2-3x+3=0$'], a: 0,
  e: `Jumlah akar baru $(\\alpha+\\beta)+2=5$. Hasil kali $\\alpha\\beta+(\\alpha+\\beta)+1=-1+3+1=3$. Jadi $x^2-5x+3=0$.` },
{ t: 'Diskriminan', d: 2, q: `Persamaan $x^2+(m-2)x+4=0$ memiliki akar kembar. Nilai $m$ yang positif adalah ...`,
  o: ['2', '4', '6', '8', '10'], a: 2,
  e: `$D=(m-2)^2-16=0\\Rightarrow m-2=\\pm4$, $m=6$ atau $m=-2$. Yang positif $m=6$.` },
{ t: 'Pertidaksamaan', d: 3, q: `Banyak bilangan bulat $x$ yang memenuhi $\\dfrac{x+3}{x-2}\\le0$ adalah ...`,
  o: ['4', '5', '6', '7', '8'], a: 1,
  e: `Penyelesaian $-3\\le x<2$ ($x=2$ dikecualikan karena penyebut nol). Bilangan bulat: $-3,-2,-1,0,1$, ada 5.` },
{ t: 'Fungsi', d: 2, q: `Jika $f(2x-1)=4x+3$, maka $f(3)=$ ...`,
  o: ['9', '10', '11', '13', '15'], a: 2,
  e: `$2x-1=3\\Rightarrow x=2$. $f(3)=4(2)+3=11$.` },
{ t: 'Fungsi invers', d: 3, q: `Diketahui $f(x)=3x+2$ dan $g(x)=x-1$. Nilai $(f\\circ g)^{-1}(8)$ adalah ...`,
  o: ['2', '3', '4', '5', '23'], a: 1,
  e: `$(f\\circ g)(x)=3(x-1)+2=3x-1$. Cari $x$ dengan $3x-1=8$: $x=3$.` },
{ t: 'Barisan geometri', d: 2, q: `Suku ke-3 dan ke-6 barisan geometri berturut-turut 12 dan 96. Suku ke-8 barisan tersebut adalah ...`,
  o: ['192', '256', '384', '512', '768'], a: 2,
  e: `$r^3=8$, $r=2$, $a=3$. $U_8=3\\cdot2^7=384$.` },
{ t: 'Deret aritmetika', d: 2, q: `Jumlah semua bilangan antara 1 dan 100 yang habis dibagi 3 adalah ...`,
  o: ['1.584', '1.650', '1.683', '1.700', '1.733'], a: 2,
  e: `Bilangan 3, 6, ..., 99 (33 suku). $S=\\frac{33}2(3+99)=33\\cdot51=1.683$.` },
{ t: 'Trigonometri', d: 1, q: `Nilai $\\sin30^\\circ+\\cos60^\\circ+\\tan45^\\circ$ adalah ...`,
  o: ['1', '1,5', '2', '2,5', '3'], a: 2,
  e: `$\\frac12+\\frac12+1=2$.` },
{ t: 'Trigonometri', d: 2, q: `Segitiga siku-siku memiliki sisi siku-siku 5 cm dan 12 cm. Jika $\\alpha$ adalah sudut di hadapan sisi 5 cm, nilai $\\sin\\alpha+\\cos\\alpha$ adalah ...`,
  o: ['$\\dfrac{5}{13}$', '$\\dfrac{12}{13}$', '$\\dfrac{17}{13}$', '$\\dfrac{17}{12}$', '$\\dfrac{7}{13}$'], a: 2,
  e: `Hipotenusa 13. $\\sin\\alpha=\\frac5{13}$, $\\cos\\alpha=\\frac{12}{13}$. Jumlah $\\frac{17}{13}$.` },
{ t: 'Statistika', d: 2, q: `Ragam (varians) dari data 2, 4, 6, 8, 10 adalah ...`,
  o: ['4', '6', '8', '10', '40'], a: 2,
  e: `Rata-rata 6. Kuadrat simpangan: 16, 4, 0, 4, 16, jumlah 40. Ragam $40:5=8$.` },
{ t: 'Peluang', d: 3, q: `Dua kartu diambil sekaligus secara acak dari satu set kartu bridge (52 kartu). Peluang keduanya kartu As adalah ...`,
  o: ['$\\dfrac1{13}$', '$\\dfrac1{169}$', '$\\dfrac1{221}$', '$\\dfrac2{221}$', '$\\dfrac1{663}$'], a: 2,
  e: `$\\dfrac{C(4,2)}{C(52,2)}=\\dfrac6{1.326}=\\dfrac1{221}$.` },
{ t: 'Kaidah pencacahan', d: 3, q: `Dari angka 1, 2, 3, 4, 5 akan dibentuk bilangan genap tiga angka dengan angka-angka berbeda. Banyak bilangan yang dapat dibentuk adalah ...`,
  o: ['12', '20', '24', '36', '48'], a: 2,
  e: `Angka satuan 2 atau 4 (2 cara). Ratusan 4 cara, puluhan 3 cara. $2\\cdot4\\cdot3=24$.` },
{ t: 'Perbandingan kuantitatif', d: 2, q: `$x$ adalah bilangan bulat dengan $3<x<7$.
P = $x$
Q = 5
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 3,
  e: `$x$ dapat 4, 5, atau 6, sehingga P bisa lebih kecil, sama, atau lebih besar dari Q.` },
{ t: 'Perbandingan kuantitatif', d: 3, q: `P = $3^{20}$
Q = $2^{30}$
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 0,
  e: `$3^{20}=(3^2)^{10}=9^{10}$ dan $2^{30}=(2^3)^{10}=8^{10}$. Karena $9>8$, P > Q.` },
{ t: 'Kecukupan data', d: 3, q: `Berapakah luas segitiga siku-siku ABC?
(1) Panjang sisi miringnya 10 cm.
(2) Panjang salah satu sisi siku-sikunya 6 cm.`,
  o: KD5, a: 2,
  e: `(1) saja atau (2) saja tidak cukup. Bersama: sisi siku lain $\\sqrt{100-36}=8$, luas $24$ cm².` },
{ t: 'Fungsi eksponen', d: 3, k: 'bs', q: `Diketahui $f(x)=2^x$. Tentukan Benar atau Salah setiap pernyataan berikut.`,
  st: ['$f(a+b)=f(a)\\cdot f(b)$', '$f(2a)=2f(a)$', '$f(x)>0$ untuk setiap bilangan real $x$', '$f(-1)=-2$'],
  a: [true, false, true, false],
  e: `(1) $2^{a+b}=2^a2^b$. (2) $2^{2a}=(2^a)^2$, bukan $2\\cdot2^a$. (3) Eksponen dengan basis positif selalu positif. (4) $2^{-1}=\\frac12$.` }
];
}
{
T.W.lbi1 = { judul: 'Lebah dan Pestisida', teks: `Neonikotinoid adalah golongan pestisida yang paling banyak digunakan di dunia. Zat ini bersifat sistemik: setelah disemprotkan atau dilapiskan pada benih, ia diserap tanaman dan tersebar ke seluruh jaringan, termasuk serbuk sari dan nektar. Akibatnya, serangga penyerbuk seperti lebah ikut terpapar meskipun bukan sasaran pestisida tersebut.
Dosis yang diterima lebah memang umumnya tidak langsung mematikan. Namun, sejumlah eksperimen menunjukkan paparan dosis rendah mengganggu kemampuan lebah menemukan jalan pulang ke sarang. Lebah pekerja yang tersesat tidak kembali membawa makanan, sehingga koloni perlahan melemah.
Pada 2018, Uni Eropa melarang penggunaan tiga jenis neonikotinoid di lahan terbuka. Produsen pestisida menolak keputusan itu dengan alasan penurunan populasi lebah juga disebabkan oleh tungau parasit, hilangnya habitat, dan perubahan iklim. Para ilmuwan mengakui faktor-faktor tersebut nyata, tetapi menegaskan bahwa berbagai tekanan itu bekerja **bersamaan**: lebah yang lemah akibat pestisida lebih rentan terhadap penyakit dan parasit.` };
T.W.lbi2 = { judul: 'Harga Beras di Pasar', teks: `Harga rata-rata beras medium di pasar tradisional Kota Z (rupiah per kg):
| Bulan | Januari | Februari | Maret | April | Mei |
|---|---|---|---|---|---|
| Harga | 12.000 | 12.600 | 13.500 | 13.200 | 12.900 |
Dinas perdagangan menyatakan lonjakan harga pada Februari–Maret dipicu oleh mundurnya masa panen akibat musim hujan yang datang terlambat. Pada April, pemerintah menyalurkan beras cadangan melalui operasi pasar di 20 titik. Kepala dinas menilai operasi pasar berhasil menurunkan harga. Sementara itu, sejumlah pedagang menyebut harga mulai turun karena panen raya di daerah pemasok sudah dimulai sejak akhir Maret.` };
T.W.lbi3 = { judul: 'Perlukah Ujian Berstandar Nasional?', teks: `Sejak ujian nasional dihapus, sekolah memiliki keleluasaan menilai siswanya sendiri. Kebijakan ini mengurangi tekanan pada siswa dan mendorong guru merancang penilaian yang lebih beragam. Namun, ada harga yang dibayar: kita kehilangan alat ukur yang sebanding antardaerah.
Nilai rapor dari dua sekolah berbeda tidak dapat dibandingkan secara adil. Sekolah yang "murah nilai" membuat siswanya tampak unggul, sedangkan sekolah yang ketat justru merugikan siswanya dalam seleksi berbasis rapor. Tanpa data yang sebanding, pemerintah juga sulit mengetahui daerah mana yang membutuhkan bantuan paling mendesak.
Saya tidak mengusulkan ujian nasional dikembalikan sebagai penentu kelulusan. Yang dibutuhkan adalah asesmen berstandar yang dijalankan secara sampel, tidak menentukan nasib individu, tetapi menghasilkan peta mutu pendidikan yang jujur. Dengan begitu, tekanan pada siswa tetap rendah, sementara pemerintah memperoleh data yang dapat dipercaya.` };
T.W.lbi4 = { judul: 'Sepatu', teks: `Sepatu itu kebesaran dua nomor. Ayah membelinya di pasar loak, menawar lama sekali sampai penjualnya tertawa. "Biar awet, kakimu masih tumbuh," katanya. Aku mengganjal ujungnya dengan kertas koran, dan setiap kali berlari ke kelas, sepatu itu berbunyi plak-plak seperti tepuk tangan yang salah waktu.
Teman-teman menjulukiku Si Plak-plak. Aku ingin marah, tetapi lebih ingin menghilang. Pernah, suatu sore, sepatu itu kusembunyikan di bawah tempat tidur dan aku berangkat bertelanjang kaki, berbohong bahwa sepatuku hilang.
Ayah tidak berkata apa-apa. Malamnya kulihat ia duduk di teras, menjahit sol sepatunya sendiri yang menganga, dengan benang nilon dan jarum besar. Ia memakai sepatu itu sejak aku masih SD.
Esok paginya, aku mengeluarkan sepatu dari bawah tempat tidur, menambah kertas koran di ujungnya, dan berangkat. Bunyi plak-plak itu masih ada. Entah mengapa, pagi itu aku tidak lagi mendengarnya sebagai ejekan.` };
T.W.lbi5 = { judul: 'Gotong Royong di Era Digital', teks: `Ketika sebuah jembatan gantung di desa terpencil putus diterjang banjir, warga tidak lagi hanya menunggu anggaran pemerintah. Seorang pemuda desa mengunggah foto jembatan itu ke platform urun dana. Dalam dua minggu, terkumpul Rp180 juta dari lebih dari 3.000 donatur, sebagian besar menyumbang kurang dari Rp50.000.
Fenomena ini menunjukkan bahwa semangat gotong royong menemukan bentuk baru. Jika dulu gotong royong terbatas pada tetangga yang tinggal berdekatan, kini orang dari kota lain, bahkan negara lain, dapat ikut membantu.
Meski demikian, urun dana daring memiliki sisi rawan. Tidak semua penggalang dana jujur, dan beberapa kasus penyalahgunaan dana pernah terungkap. Selain itu, perhatian donatur cenderung tertuju pada kisah yang **viral**, sementara kebutuhan yang sama mendesaknya tetapi kurang menyentuh secara emosional sering terabaikan. Transparansi laporan penggunaan dana dan verifikasi oleh platform menjadi kunci agar kepercayaan publik tetap terjaga.` };
T.W.lbi6 = { judul: 'Kebiasaan Sarapan Pelajar', teks: `Survei terhadap 1.200 pelajar SMA di sebuah provinsi menghasilkan data berikut.
| Kebiasaan sarapan | Persentase pelajar | Rata-rata nilai ujian | Rata-rata keluhan mengantuk di kelas (hari/minggu) |
|---|---|---|---|
| Setiap hari | 45% | 78 | 1,2 |
| 3–5 kali/minggu | 30% | 74 | 2,0 |
| Jarang/tidak pernah | 25% | 70 | 3,1 |
Alasan utama pelajar yang jarang sarapan: tidak sempat (52%), tidak lapar di pagi hari (30%), dan tidak tersedia makanan di rumah (18%).` };
T.Q.LBI = [
{ t: 'Informasi tersurat', d: 1, w: 'lbi1', q: `Menurut teks, lebah dapat terpapar neonikotinoid karena ...`,
  o: ['lebah adalah sasaran utama pestisida', 'zat itu tersebar ke serbuk sari dan nektar tanaman', 'lebah memakan tungau parasit', 'pestisida disemprotkan langsung ke sarang', 'lebah hidup di dalam tanah'], a: 1,
  e: `Paragraf pertama: zat sistemik tersebar ke seluruh jaringan, termasuk serbuk sari dan nektar.` },
{ t: 'Hubungan sebab-akibat', d: 2, w: 'lbi1', q: `Berdasarkan paragraf kedua, urutan sebab-akibat yang tepat adalah ...`,
  o: ['koloni melemah → lebah tersesat → paparan pestisida', 'paparan dosis rendah → lebah sulit pulang → makanan koloni berkurang → koloni melemah', 'lebah mati seketika → koloni hilang', 'nektar berkurang → lebah tersesat', 'tungau parasit → paparan pestisida → koloni kuat'], a: 1,
  e: `Paragraf kedua menyebut paparan dosis rendah mengganggu navigasi, lebah tidak kembali membawa makanan, dan koloni melemah.` },
{ t: 'Makna kata', d: 2, w: 'lbi1', q: `Kata **bersamaan** pada paragraf ketiga menunjukkan bahwa menurut para ilmuwan ...`,
  o: ['hanya satu faktor yang menyebabkan penurunan populasi lebah', 'berbagai faktor saling memperparah dampak satu sama lain', 'pestisida tidak berpengaruh', 'tungau parasit adalah penyebab utama', 'perubahan iklim tidak nyata'], a: 1,
  e: `Para ilmuwan menjelaskan lebah yang lemah akibat pestisida lebih rentan terhadap parasit, artinya faktor-faktor itu saling memperparah.` },
{ t: 'Menilai argumen', d: 3, w: 'lbi1', q: `Argumen produsen pestisida dalam teks lemah terutama karena ...`,
  o: ['produsen tidak menyebut data penjualan', 'adanya faktor lain tidak membuktikan bahwa pestisida tidak berperan', 'Uni Eropa tidak memiliki ilmuwan', 'tungau parasit tidak ada', 'produsen setuju dengan pelarangan'], a: 1,
  e: `Produsen menyebut faktor lain, tetapi keberadaan penyebab lain tidak meniadakan peran pestisida. Para ilmuwan bahkan menjelaskan interaksi keduanya.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi1', q: `Tentukan apakah setiap pernyataan berikut DAPAT disimpulkan dari teks (Benar) atau TIDAK (Salah).`,
  st: ['Dosis neonikotinoid yang diterima lebah umumnya langsung mematikan.', 'Pelarangan Uni Eropa pada 2018 mencakup semua jenis neonikotinoid di semua lokasi.', 'Para ilmuwan mengakui adanya faktor lain penurun populasi lebah.', 'Dampak neonikotinoid pada lebah dapat bersifat tidak langsung.'],
  a: [false, false, true, true],
  e: `(1) Teks: umumnya tidak langsung mematikan. (2) Hanya tiga jenis di lahan terbuka. (3) Tersurat. (4) Melalui gangguan navigasi dan kerentanan terhadap penyakit.` },

{ t: 'Membaca data', d: 1, w: 'lbi2', q: `Kenaikan harga beras dari Januari ke Maret adalah ...`,
  o: ['Rp600', 'Rp900', 'Rp1.200', 'Rp1.500', 'Rp1.800'], a: 3,
  e: `$13.500-12.000=1.500$.` },
{ t: 'Membaca data', d: 2, w: 'lbi2', q: `Persentase kenaikan harga dari Januari ke Februari adalah ...`,
  o: ['4%', '5%', '6%', '6,5%', '7,5%'], a: 1,
  e: `$\\dfrac{600}{12.000}=5\\%$.` },
{ t: 'Menilai argumen', d: 3, w: 'lbi2', q: `Keterangan pedagang dalam teks paling tepat dinilai sebagai ...`,
  o: ['bukti bahwa operasi pasar gagal total', 'penjelasan alternatif yang membuat klaim kepala dinas perlu diuji', 'dukungan penuh terhadap klaim kepala dinas', 'informasi yang tidak berkaitan dengan harga', 'bukti bahwa musim hujan datang tepat waktu'], a: 1,
  e: `Panen raya sejak akhir Maret dapat menjelaskan penurunan harga, sehingga peran operasi pasar belum pasti. Namun, keterangan itu tidak membuktikan operasi pasar gagal total.` },
{ t: 'Membaca data', d: 2, w: 'lbi2', q: `Pernyataan yang SESUAI dengan data adalah ...`,
  o: ['Harga Mei kembali sama dengan harga Januari.', 'Harga tertinggi terjadi pada April.', 'Penurunan harga April–Mei lebih kecil daripada kenaikan Januari–Maret.', 'Harga turun setiap bulan sejak Januari.', 'Harga Mei lebih rendah daripada Februari.'], a: 2,
  e: `Turun 600 (13.500 ke 12.900) dibanding naik 1.500. Harga Mei 12.900 masih di atas Februari 12.600 dan Januari 12.000.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi2', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan teks.`,
  st: ['Harga mulai turun pada bulan operasi pasar dilaksanakan.', 'Data membuktikan bahwa operasi pasar adalah satu-satunya penyebab turunnya harga.', 'Menurut dinas perdagangan, kenaikan harga berkaitan dengan cuaca.', 'Rata-rata harga Januari–Mei lebih dari Rp12.800.'],
  a: [true, false, true, true],
  e: `(1) Harga April turun, bulan operasi pasar. (2) Ada penjelasan lain (panen). (3) Musim hujan terlambat. (4) Jumlah $64.200:5=12.840$.` },

{ t: 'Gagasan utama', d: 2, w: 'lbi3', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Ujian nasional harus dikembalikan sebagai penentu kelulusan.', 'Diperlukan asesmen berstandar berbasis sampel untuk memetakan mutu pendidikan tanpa membebani siswa.', 'Nilai rapor selalu jujur.', 'Guru tidak mampu merancang penilaian.', 'Seleksi PTN harus dihapus.'], a: 1,
  e: `Penulis menyebut kelemahan tanpa alat ukur sebanding, lalu mengusulkan asesmen sampel yang tidak menentukan nasib individu.` },
{ t: 'Sikap penulis', d: 2, w: 'lbi3', q: `Sikap penulis terhadap penghapusan ujian nasional adalah ...`,
  o: ['menolak sepenuhnya', 'mengakui manfaatnya sekaligus menunjukkan kekurangannya', 'mendukung tanpa catatan', 'tidak peduli', 'marah'], a: 1,
  e: `Paragraf pertama mengakui manfaat (tekanan berkurang, penilaian beragam), lalu menyebut harga yang dibayar.` },
{ t: 'Informasi tersirat', d: 3, w: 'lbi3', q: `Ungkapan sekolah yang "murah nilai" dalam teks menyiratkan sekolah yang ...`,
  o: ['biaya sekolahnya rendah', 'mudah memberi nilai tinggi kepada siswanya', 'kekurangan guru', 'tidak memberi nilai sama sekali', 'nilainya selalu rendah'], a: 1,
  e: `Konteksnya: sekolah itu membuat siswa tampak unggul, berlawanan dengan sekolah yang ketat.` },
{ t: 'Memperkuat argumen', d: 3, w: 'lbi3', q: `Data yang paling MEMPERKUAT argumen penulis pada paragraf kedua adalah ...`,
  o: ['Jumlah siswa SMA meningkat setiap tahun.', 'Siswa dari dua sekolah dengan rata-rata rapor sama ternyata memiliki rata-rata skor tes seleksi yang berbeda jauh.', 'Guru menyukai penilaian yang beragam.', 'Banyak siswa merasa stres saat ujian.', 'Sekolah swasta lebih banyak daripada sekolah negeri.'], a: 1,
  e: `Argumen paragraf kedua: rapor antarsekolah tidak sebanding. Rapor sama dengan kemampuan berbeda jauh langsung mendukungnya.` },
{ t: 'Tujuan penulis', d: 2, w: 'lbi3', q: `Tujuan penulis menulis paragraf ketiga adalah ...`,
  o: ['menolak segala bentuk ujian', 'menawarkan jalan tengah yang menjawab kekhawatiran kedua pihak', 'menceritakan sejarah ujian nasional', 'menyalahkan pemerintah', 'membandingkan sekolah negeri dan swasta'], a: 1,
  e: `Usulan asesmen sampel menjaga tekanan siswa tetap rendah sekaligus menyediakan data mutu.` },

{ t: 'Teks sastra', d: 2, w: 'lbi4', q: `Konflik utama yang dialami tokoh aku adalah ...`,
  o: ['bertengkar dengan ayah tentang uang', 'rasa malu karena sepatu yang kebesaran dan diejek teman', 'kehilangan sepatu', 'tidak naik kelas', 'dihukum guru karena terlambat'], a: 1,
  e: `Tokoh diejek "Si Plak-plak" dan ingin menghilang, sampai menyembunyikan sepatunya.` },
{ t: 'Teks sastra', d: 3, w: 'lbi4', q: `Peristiwa yang mengubah sikap tokoh aku adalah ...`,
  o: ['teman-temannya berhenti mengejek', 'ayah membelikan sepatu baru', 'melihat ayah menjahit sepatunya sendiri yang sudah usang', 'guru menegur teman-temannya', 'sepatu itu hilang'], a: 2,
  e: `Melihat pengorbanan ayah yang memakai sepatu usang sejak lama membuat tokoh menerima sepatunya.` },
{ t: 'Teks sastra', d: 3, w: 'lbi4', q: `Kalimat "aku tidak lagi mendengarnya sebagai ejekan" menunjukkan bahwa ...`,
  o: ['bunyi sepatu sudah hilang', 'tokoh aku sudah tuli', 'cara pandang tokoh aku terhadap sepatunya berubah', 'teman-temannya pindah sekolah', 'sepatunya sudah diperbaiki'], a: 2,
  e: `Bunyi itu "masih ada", jadi yang berubah adalah cara tokoh memaknainya.` },
{ t: 'Majas', d: 2, w: 'lbi4', q: `Majas dalam frasa "berbunyi plak-plak seperti tepuk tangan yang salah waktu" adalah ...`,
  o: ['metafora', 'simile', 'personifikasi', 'hiperbola', 'ironi'], a: 1,
  e: `Perbandingan eksplisit dengan kata <i>seperti</i>: simile.` },
{ t: 'Amanat', d: 2, w: 'lbi4', q: `Amanat yang paling sesuai dengan cerita adalah ...`,
  o: ['Belilah sepatu sesuai ukuran.', 'Hargailah pengorbanan orang tua meskipun dalam bentuk yang sederhana.', 'Jangan berbohong kepada guru.', 'Berbelanjalah di pasar loak.', 'Balaslah ejekan teman.'], a: 1,
  e: `Tokoh berubah setelah menyadari pengorbanan ayahnya.` },

{ t: 'Informasi tersurat', d: 1, w: 'lbi5', q: `Berdasarkan teks, dana untuk perbaikan jembatan terkumpul ...`,
  o: ['dari anggaran pemerintah', 'dari ribuan donatur dengan sumbangan yang sebagian besar kecil', 'dari satu donatur besar', 'dari pinjaman bank', 'dari hasil penjualan foto'], a: 1,
  e: `Lebih dari 3.000 donatur, sebagian besar menyumbang kurang dari Rp50.000.` },
{ t: 'Makna kata', d: 1, w: 'lbi5', q: `Kata **viral** dalam paragraf ketiga bermakna ...`,
  o: ['berbahaya seperti virus', 'menyebar luas dan cepat di internet', 'bersifat rahasia', 'membosankan', 'sudah lama terjadi'], a: 1,
  e: `Dalam konteks media daring, <i>viral</i> berarti menyebar luas dan cepat.` },
{ t: 'Hubungan antarparagraf', d: 2, w: 'lbi5', q: `Hubungan paragraf ketiga dengan paragraf kedua adalah ...`,
  o: ['Paragraf ketiga memberi contoh tambahan keberhasilan urun dana.', 'Paragraf ketiga menunjukkan kelemahan dan risiko dari fenomena yang dipuji di paragraf kedua.', 'Paragraf ketiga menjelaskan sejarah gotong royong.', 'Paragraf ketiga mengulang paragraf kedua.', 'Paragraf ketiga membantah bahwa jembatan diperbaiki.'], a: 1,
  e: `<i>Meski demikian</i> mengawali uraian sisi rawan: penipuan dan perhatian yang timpang.` },
{ t: 'Informasi tersirat', d: 3, w: 'lbi5', q: `Pernyataan yang paling sesuai dengan kekhawatiran penulis adalah ...`,
  o: ['Urun dana daring sebaiknya dilarang.', 'Bantuan dapat tidak merata karena donatur lebih tertarik pada kisah yang menyentuh emosi.', 'Donatur luar negeri tidak boleh menyumbang.', 'Jembatan gantung tidak perlu diperbaiki.', 'Semua penggalang dana tidak jujur.'], a: 1,
  e: `Penulis menyebut kebutuhan yang kurang menyentuh secara emosional sering terabaikan.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi5', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Rata-rata sumbangan per donatur kurang dari Rp60.000.', 'Penulis menganggap urun dana daring sebagai bentuk baru gotong royong.', 'Penulis menyarankan verifikasi oleh platform.', 'Semua dana urun dana daring pernah disalahgunakan.'],
  a: [true, true, true, false],
  e: `(1) Rp180 juta dibagi lebih dari 3.000 donatur hasilnya kurang dari Rp60.000. (2) Paragraf kedua. (3) Kalimat terakhir. (4) Hanya beberapa kasus.` },

{ t: 'Membaca data', d: 1, w: 'lbi6', q: `Banyak pelajar dalam survei yang sarapan setiap hari adalah ...`,
  o: ['300', '360', '450', '540', '600'], a: 3,
  e: `45% dari 1.200 = 540.` },
{ t: 'Membaca data', d: 2, w: 'lbi6', q: `Banyak pelajar yang jarang sarapan dengan alasan tidak tersedia makanan di rumah adalah ...`,
  o: ['36', '54', '90', '156', '216'], a: 1,
  e: `Jarang sarapan: 25% × 1.200 = 300. 18% dari 300 = 54.` },
{ t: 'Simpulan', d: 3, w: 'lbi6', q: `Simpulan yang PALING tepat berdasarkan data adalah ...`,
  o: ['Sarapan pasti menaikkan nilai ujian sebesar 8 poin.', 'Terdapat kecenderungan pelajar yang lebih sering sarapan memiliki nilai lebih tinggi dan lebih jarang mengantuk.', 'Pelajar yang tidak sarapan malas belajar.', 'Semua pelajar yang sarapan setiap hari bernilai 78.', 'Mengantuk di kelas tidak berhubungan dengan sarapan.'], a: 1,
  e: `Data survei menunjukkan pola hubungan. Pilihan A menyatakan sebab-akibat pasti dan D salah memahami rata-rata.` },
{ t: 'Memperkuat argumen', d: 3, w: 'lbi6', q: `Sekolah ingin mengurangi jumlah pelajar yang jarang sarapan. Berdasarkan data alasan, program yang paling berpotensi menjangkau kelompok terbesar adalah ...`,
  o: ['membagikan bahan makanan ke rumah pelajar', 'menyediakan sarapan sederhana di sekolah sebelum jam pelajaran dimulai', 'memberi ceramah tentang pentingnya rasa lapar', 'menghukum pelajar yang tidak sarapan', 'memundurkan jam pulang sekolah'], a: 1,
  e: `Alasan terbesar adalah tidak sempat (52%). Sarapan di sekolah mengatasi kendala waktu dan sekaligus membantu yang tidak memiliki makanan di rumah.` },
{ t: 'Membaca data', d: 3, k: 'bs', w: 'lbi6', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan data.`,
  st: ['Lebih dari separuh pelajar tidak sarapan setiap hari.', 'Selisih rata-rata nilai kelompok "setiap hari" dan "jarang/tidak pernah" adalah 8 poin.', 'Pelajar yang jarang sarapan rata-rata mengantuk di kelas lebih dari dua kali lipat dibanding yang sarapan setiap hari.', 'Alasan "tidak lapar di pagi hari" dialami oleh 30% seluruh pelajar yang disurvei.'],
  a: [true, true, true, false],
  e: `(1) 30% + 25% = 55%. (2) 78 − 70. (3) 3,1 > 2 × 1,2 = 2,4. (4) 30% itu dari kelompok jarang sarapan, yaitu 7,5% dari seluruh pelajar.` }
];
}
{
T.W.lbe1 = { judul: 'The Four-Day School Week', teks: `In the United States, hundreds of rural school districts have switched to a four-day school week, usually adding extra minutes to each remaining day. The main motivation is financial: districts save on transportation, heating, and support staff. Many also hope the extra day off will help them attract teachers, who are hard to recruit in remote areas.
Early research on student achievement has been mixed. A study of districts in one state found small negative effects on math scores, particularly for students from low-income families who may lack learning opportunities at home on the fifth day. Other studies found no significant difference. Notably, the savings have often been smaller than expected, typically around 1 to 2 percent of the total budget, because teacher salaries, the largest cost, do not change.
Supporters argue that student attendance improves because families schedule medical appointments on the free day. Critics respond that working parents must now pay for childcare. For now, researchers caution that the four-day week is neither a disaster nor a cure; its effects appear to depend heavily on how the free day is used.` };
T.W.lbe2 = { judul: 'Why Do We Forget?', teks: `For more than a century, psychologists have studied why we forget. In the 1880s, Hermann Ebbinghaus memorized lists of nonsense syllables and tested himself at different intervals. He found that memory declines rapidly at first and then more slowly, a pattern now known as the "forgetting curve."
Later research showed that forgetting is not simply the fading of old information. Often, new learning interferes with old memories, or old memories interfere with new ones. Students who study two similar languages on the same day, for example, may confuse their vocabulary.
Fortunately, forgetting can be slowed. Reviewing material at increasing intervals, a technique called spaced repetition, strengthens memory more effectively than studying everything in one long session. Testing yourself, rather than simply rereading notes, also produces more durable learning. Some scientists even argue that forgetting is useful: by discarding irrelevant details, the brain makes it easier to focus on what matters.` };
T.W.lbe3 = { judul: 'Plastic Roads', teks: `Several countries, including India and Indonesia, have experimented with adding shredded plastic waste to asphalt for road construction. The plastic, typically making up a small percentage of the mixture, melts and coats the stones, helping bind the materials together. Engineers report that such roads can be more resistant to water damage and potholes.
The approach appeals to governments because it turns a waste problem into a resource. However, environmental scientists have raised concerns. As roads wear down, they may release microplastics into soil and waterways. In addition, only certain types of plastic are suitable, so the method does not solve the problem of mixed or contaminated waste.
Researchers therefore recommend long-term monitoring before plastic roads are adopted on a large scale. They also emphasize that reducing plastic use at the source remains more important than finding new places to put plastic waste.` };
T.W.lbe4 = { judul: 'Two Views on Remote Work', teks: `**Text 1**
Remote work has proven its value. Employees save hours of commuting each week, companies reduce office costs, and many studies show productivity has stayed the same or even improved. Forcing employees back to the office five days a week ignores this evidence and risks losing talented staff who now expect flexibility.
**Text 2**
While remote work offers flexibility, it has hidden costs. Junior employees learn much of their job by observing experienced colleagues, and this informal learning is difficult to replicate on video calls. Spontaneous conversations, which often spark new ideas, also become rare. A hybrid model, with set days in the office for collaboration, may offer the best of both worlds.` };
T.Q.LBE = [
{ t: 'Main idea', d: 2, w: 'lbe1', q: `What is the main idea of the passage?`,
  o: ['Four-day school weeks always lower student achievement.', 'Four-day school weeks have mixed effects and limited savings, depending on how the free day is used.', 'Teachers prefer to work five days a week.', 'Rural districts have the best schools in the United States.', 'Four-day weeks are a cure for teacher shortages.'], a: 1,
  e: `The text presents motivations, mixed results, smaller-than-expected savings, and concludes that effects depend on the free day.` },
{ t: 'Detail', d: 2, w: 'lbe1', q: `According to the passage, why have the savings been smaller than expected?`,
  o: ['Heating costs increased.', 'Teacher salaries, the largest cost, stay the same.', 'Districts bought more buses.', 'Students attend more days.', 'Childcare is expensive.'], a: 1,
  e: `"Teacher salaries, the largest cost, do not change."` },
{ t: 'Inference', d: 3, w: 'lbe1', q: `It can be inferred that students from low-income families may be more affected because ...`,
  o: ['they live farther from school', 'they may have fewer learning activities available on the day off', 'they prefer math to other subjects', 'their teachers are less qualified', 'they skip medical appointments'], a: 1,
  e: `The passage says these students "may lack learning opportunities at home on the fifth day".` },
{ t: 'Vocabulary', d: 2, w: 'lbe1', q: `The word "caution" in the last paragraph is closest in meaning to ...`,
  o: ['celebrate', 'warn', 'prove', 'deny', 'calculate'], a: 1,
  e: `Researchers advise carefulness, i.e., they warn that the policy is neither a disaster nor a cure.` },
{ t: 'Comparing statements', d: 3, k: 'bs', w: 'lbe1', q: `Decide whether each statement is True or False according to the passage.`,
  st: ['Attracting teachers is one reason districts adopt a four-day week.', 'All studies found that math scores fell.', 'The savings are usually about 1 to 2 percent of the budget.', 'Critics are concerned about childcare costs for working parents.'],
  a: [true, false, true, true],
  e: `(1) Paragraph 1. (2) Results were mixed; other studies found no difference. (3) Paragraph 2. (4) Paragraph 3.` },

{ t: 'Main idea', d: 2, w: 'lbe2', q: `What is the passage mainly about?`,
  o: ['The life of Hermann Ebbinghaus', 'How and why we forget, and ways to slow forgetting', 'Learning two languages at once', 'Why nonsense syllables are useful', 'Problems with testing in schools'], a: 1,
  e: `The passage covers the forgetting curve, interference, and techniques to reduce forgetting.` },
{ t: 'Detail', d: 1, w: 'lbe2', q: `According to Ebbinghaus's findings, memory ...`,
  o: ['declines slowly at first, then rapidly', 'declines rapidly at first, then more slowly', 'does not change over time', 'improves after a few days', 'declines at a constant rate'], a: 1,
  e: `"Memory declines rapidly at first and then more slowly."` },
{ t: 'Inference', d: 3, w: 'lbe2', q: `Based on the passage, which study plan is likely to be the MOST effective for a test in two weeks?`,
  o: ['Rereading all notes for six hours the night before the test', 'Studying several times with increasing gaps and testing oneself each time', 'Studying Spanish and Italian vocabulary in the same session', 'Highlighting the textbook once', 'Avoiding review to prevent interference'], a: 1,
  e: `Spaced repetition and self-testing are described as the most effective methods.` },
{ t: 'Detail', d: 2, w: 'lbe2', q: `The pattern Ebbinghaus discovered in paragraph 1 is referred to as ...`,
  o: ['spaced repetition', 'interference', 'the forgetting curve', 'self-testing', 'nonsense syllables'], a: 2,
  e: `The pattern of rapid then slower decline is "now known as the forgetting curve".` },
{ t: 'Attitude', d: 3, w: 'lbe2', q: `The last sentence suggests that some scientists view forgetting as ...`,
  o: ['a serious disease', 'partly beneficial', 'impossible to slow down', 'caused only by aging', 'unrelated to attention'], a: 1,
  e: `They argue forgetting is useful because it discards irrelevant details.` },

{ t: 'Purpose', d: 2, w: 'lbe3', q: `What is the main purpose of the passage?`,
  o: ['To promote plastic roads as a perfect solution', 'To present the benefits and concerns of using plastic waste in roads', 'To explain how asphalt is made', 'To compare India and Indonesia', 'To ban all plastic products'], a: 1,
  e: `The passage describes benefits, then concerns and recommendations.` },
{ t: 'Detail', d: 2, w: 'lbe3', q: `According to the passage, what role does the plastic play in the asphalt mixture?`,
  o: ['It replaces all the stones.', 'It melts and helps bind the materials together.', 'It colors the road.', 'It makes the road cheaper to clean.', 'It absorbs rainwater.'], a: 1,
  e: `"The plastic ... melts and coats the stones, helping bind the materials together."` },
{ t: 'Inference', d: 3, w: 'lbe3', q: `Why does the method "not solve the problem of mixed or contaminated waste"?`,
  o: ['Because roads are too short', 'Because only some types of plastic can be used', 'Because asphalt is expensive', 'Because engineers dislike plastic', 'Because roads release no microplastics'], a: 1,
  e: `"Only certain types of plastic are suitable."` },
{ t: 'Vocabulary', d: 2, w: 'lbe3', q: `Which word in paragraph 1 describes the ability of plastic roads to withstand water damage?`,
  o: ['contaminated', 'resistant', 'shredded', 'suitable', 'mixed'], a: 1,
  e: `"Roads can be more resistant to water damage and potholes."` },
{ t: 'Attitude', d: 3, k: 'bs', w: 'lbe3', q: `Decide whether each statement reflects the view of the researchers in the last paragraph (True) or not (False).`,
  st: ['Plastic roads should be monitored over a long period before wide use.', 'Plastic roads solve the plastic waste problem completely.', 'Reducing plastic use is a higher priority than finding new uses for waste.', 'Plastic roads should be banned immediately.'],
  a: [true, false, true, false],
  e: `The researchers recommend long-term monitoring and emphasize reduction at the source; they do not call for an immediate ban.` },

{ t: 'Comparing texts', d: 2, w: 'lbe4', q: `What is the main point of disagreement between the two texts?`,
  o: ['Whether remote work saves commuting time', 'Whether fully remote work is the best arrangement or a hybrid model is better', 'Whether companies should exist', 'Whether video calls are expensive', 'Whether junior employees need salaries'], a: 1,
  e: `Text 1 opposes forcing a return to office; Text 2 suggests a hybrid model due to hidden costs of remote work.` },
{ t: 'Detail', d: 2, w: 'lbe4', q: `According to Text 2, what is difficult to replicate on video calls?`,
  o: ['Salary negotiations', 'Informal learning from experienced colleagues', 'Commuting', 'Office costs', 'Productivity reports'], a: 1,
  e: `"This informal learning is difficult to replicate on video calls."` },
{ t: 'Inference', d: 3, w: 'lbe4', q: `The author of Text 1 would most likely respond to Text 2 by arguing that ...`,
  o: ['spontaneous conversations are the most important factor', 'evidence on productivity shows remote work has not harmed performance', 'junior employees should not be hired', 'offices should be larger', 'video calls should be banned'], a: 1,
  e: `Text 1 relies on productivity evidence to defend remote work.` },
{ t: 'Vocabulary', d: 2, w: 'lbe4', q: `The word "spark" in Text 2 is closest in meaning to ...`,
  o: ['stop', 'trigger', 'burn', 'hide', 'delay'], a: 1,
  e: `Conversations "spark new ideas" means they trigger or start them.` },
{ t: 'Comparing texts', d: 3, k: 'bs', w: 'lbe4', q: `Decide whether each statement is True or False according to the texts.`,
  st: ['Both texts acknowledge that remote work offers flexibility.', 'Text 1 supports requiring employees to work in the office five days a week.', 'Text 2 completely rejects remote work.', 'Text 2 is concerned about the development of junior employees.'],
  a: [true, false, false, true],
  e: `(1) Text 1 mentions staff expecting flexibility; Text 2 says remote work offers flexibility. (2) Text 1 opposes it. (3) Text 2 proposes a hybrid. (4) Junior employees' informal learning is its concern.` }
];
}
{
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
}
})();
