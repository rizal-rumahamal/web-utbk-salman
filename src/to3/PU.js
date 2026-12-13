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
