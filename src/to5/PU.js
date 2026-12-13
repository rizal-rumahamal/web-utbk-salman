const KS = ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'];
T.Q.PU = [
{ t: 'Induktif', d: 2, q: `Dinas pendidikan menyatakan bahwa program sarapan gratis di 30 sekolah meningkatkan konsentrasi siswa di kelas.
Data yang paling MEMPERKUAT pernyataan tersebut adalah ...`,
  o: ['Siswa menyukai menu sarapan yang disediakan.', 'Di sekolah peserta, catatan guru tentang siswa mengantuk di kelas turun 40%, sedangkan di sekolah serupa tanpa program tidak berubah.', 'Biaya program sarapan cukup besar.', 'Orang tua mendukung program tersebut.', 'Sarapan mengandung karbohidrat dan protein.'], a: 1,
  e: `Perbandingan dengan sekolah serupa tanpa program menunjukkan perubahan terjadi karena program.` },
{ t: 'Induktif', d: 2, q: `Penjualan payung merek X naik 50% pada bulan iklan televisi barunya mulai tayang. Manajer pemasaran menyimpulkan iklan tersebut sangat efektif.
Pernyataan yang paling MELEMAHKAN simpulan tersebut adalah ...`,
  o: ['Iklan itu dibintangi artis terkenal.', 'Iklan mulai tayang bertepatan dengan awal musim hujan.', 'Harga payung merek X sedikit lebih mahal.', 'Merek X juga menjual jas hujan.', 'Iklan ditayangkan pada jam tayang utama.'], a: 1,
  e: `Musim hujan adalah penyebab lain yang sangat mungkin menaikkan penjualan payung.` },
{ t: 'Induktif', d: 2, q: `Dari 50 sampel air sumur yang diambil acak di Desa Melati, 45 sampel mengandung bakteri E. coli melebihi ambang batas.
Simpulan yang paling tepat adalah ...`,
  o: ['Semua sumur di Desa Melati pasti tercemar.', 'Sebagian besar sumur di Desa Melati kemungkinan tercemar E. coli.', 'Warga Desa Melati pasti sakit.', 'Air sumur di desa lain juga tercemar.', 'Lima sumur yang lain adalah sumur bor.'], a: 1,
  e: `Sampel acak dengan 90% tercemar mendukung simpulan probabilistik untuk desa itu, bukan kepastian atau desa lain.` },
{ t: 'Induktif', d: 2, q: `PENA : MENULIS = ...`,
  o: ['gunting : memotong', 'kertas : mencatat', 'buku : perpustakaan', 'cat : kuas', 'meja : kayu'], a: 0,
  e: `Pena adalah alat untuk menulis; gunting adalah alat untuk memotong.` },
{ t: 'Induktif', d: 2, q: `5, 10, 8, 16, 14, 28, ...
Bilangan berikutnya adalah ...`,
  o: ['24', '26', '30', '42', '56'], a: 1,
  e: `Pola bergantian: ×2 lalu −2. $28-2=26$.` },
{ t: 'Induktif', d: 1, q: `1, 8, 27, 64, ...
Bilangan berikutnya adalah ...`,
  o: ['81', '100', '125', '128', '216'], a: 2,
  e: `Bilangan kubik: $1^3, 2^3, 3^3, 4^3$, lalu $5^3=125$.` },
{ t: 'Induktif', d: 3, q: `Z, X, U, Q, ...
Huruf berikutnya adalah ...`,
  o: ['K', 'L', 'M', 'N', 'O'], a: 1,
  e: `Posisi huruf: 26, 24, 21, 17 (selisih −2, −3, −4), lalu −5: 12 = L.` },
{ t: 'Induktif', d: 2, q: `Survei menunjukkan 70% pengunjung Mal Sentosa pada akhir pekan datang bersama keluarga. Pada hari Minggu, Rudi berada di Mal Sentosa.
Simpulan: Rudi datang bersama keluarganya.
Kualitas simpulan tersebut adalah ...`,
  o: KS, a: 1,
  e: `Data persentase hanya memberi peluang. Rudi bisa termasuk 70% atau 30% sisanya.` },
{ t: 'Induktif', d: 3, q: `Data menunjukkan bahwa daerah dengan jumlah dokter per penduduk paling banyak justru mencatat angka penyakit kronis tertinggi.
Penjelasan yang paling masuk akal atas data tersebut adalah ...`,
  o: ['Dokter menyebarkan penyakit.', 'Dengan lebih banyak dokter, lebih banyak kasus penyakit terdiagnosis dan tercatat.', 'Penduduk di daerah itu malas berobat.', 'Dokter memilih tinggal di daerah yang sehat.', 'Penyakit kronis tidak dapat diobati.'], a: 1,
  e: `Akses layanan yang lebih baik membuat penyakit lebih sering terdeteksi, sehingga angka tercatat lebih tinggi.` },
{ t: 'Induktif', d: 3, k: 'bs', q: `Hasil percobaan pemupukan terhadap tinggi tanaman jagung setelah 30 hari:
| Dosis pupuk (g) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Rata-rata tinggi (cm) | 20 | 28 | 34 | 33 |
Tentukan apakah setiap pernyataan DAPAT disimpulkan dari data (Benar) atau TIDAK (Salah).`,
  st: ['Pupuk cenderung menambah tinggi tanaman sampai dosis tertentu.', 'Dosis 30 g menghasilkan tanaman paling tinggi.', 'Kenaikan tinggi terbesar terjadi dari dosis 0 g ke 10 g.', 'Dosis 40 g pasti membuat tanaman lebih pendek daripada dosis 30 g.'],
  a: [true, false, true, false],
  e: `(1) Naik hingga 20 g. (2) Tertinggi pada 20 g. (3) +8, +6, −1. (4) Di luar data, tidak dapat dipastikan.` },

{ t: 'Deduktif', d: 1, q: `Semua atlet renang memiliki kapasitas paru-paru yang besar.
Sebagian siswa kelas X adalah atlet renang.
Simpulan yang tepat adalah ...`,
  o: ['Semua siswa kelas X memiliki kapasitas paru-paru besar.', 'Sebagian siswa kelas X memiliki kapasitas paru-paru besar.', 'Semua yang berkapasitas paru-paru besar adalah atlet renang.', 'Tidak ada siswa kelas X yang memiliki kapasitas paru-paru besar.', 'Sebagian atlet renang bukan siswa.'], a: 1,
  e: `Siswa kelas X yang atlet renang pasti berkapasitas paru-paru besar.` },
{ t: 'Deduktif', d: 2, q: `Jika harga bahan baku naik, permintaan turun.
Jika permintaan turun, produksi dikurangi.
Harga bahan baku naik.
Simpulan yang sah adalah ...`,
  o: ['Permintaan naik.', 'Produksi dikurangi.', 'Produksi ditambah.', 'Harga bahan baku turun.', 'Tidak dapat disimpulkan.'], a: 1,
  e: `Silogisme: harga naik ⇒ produksi dikurangi. Modus ponens: harga naik, maka produksi dikurangi.` },
{ t: 'Deduktif', d: 2, q: `Ingkaran dari "Semua peserta lulus atau mengikuti ujian ulang" adalah ...`,
  o: ['Semua peserta tidak lulus dan tidak mengikuti ujian ulang.', 'Ada peserta yang tidak lulus dan tidak mengikuti ujian ulang.', 'Ada peserta yang tidak lulus atau tidak mengikuti ujian ulang.', 'Tidak ada peserta yang lulus.', 'Semua peserta mengikuti ujian ulang.'], a: 1,
  e: `¬∀x(p ∨ q) ≡ ∃x(¬p ∧ ¬q).` },
{ t: 'Deduktif', d: 2, q: `Pernyataan yang setara dengan "Jika jalan utama ditutup, maka bus melewati jalur alternatif" adalah ...`,
  o: ['Jika bus melewati jalur alternatif, maka jalan utama ditutup.', 'Jika bus tidak melewati jalur alternatif, maka jalan utama tidak ditutup.', 'Jika jalan utama tidak ditutup, maka bus tidak melewati jalur alternatif.', 'Jalan utama ditutup dan bus tidak melewati jalur alternatif.', 'Jalan utama ditutup atau bus melewati jalur alternatif.'], a: 1,
  e: `Kontraposisi: ¬q ⇒ ¬p setara dengan p ⇒ q.` },
{ t: 'Deduktif', d: 3, q: `Empat rumah berjajar bernomor 1 sampai 4 dari kiri ke kanan. Setiap rumah dicat dengan warna berbeda (merah, kuning, hijau, biru) dan dihuni oleh satu dari Ali, Bayu, Cici, dan Dina.
• Rumah hijau tepat di sebelah kanan rumah merah.
• Rumah biru berada di salah satu ujung.
• Rumah kuning bernomor ganjil.
• Ali tinggal di rumah nomor 1.
• Cici tinggal di rumah kuning.
• Dina tidak tinggal di rumah paling ujung.
Warna rumah Bayu adalah ...`,
  o: ['merah', 'kuning', 'hijau', 'biru', 'tidak dapat ditentukan'], a: 3,
  e: `Kuning di 1 atau 3. Rumah 1 milik Ali, padahal kuning milik Cici, jadi kuning di 3 (Cici).
Biru di ujung. Jika biru di 1, sisa 2 dan 4 tidak berurutan untuk pasangan merah–hijau ✗. Jadi biru di 4, merah 1, hijau 2.
Dina tidak di ujung, jadi Dina di 2 dan Bayu di 4 (biru).` },
{ t: 'Deduktif', d: 2, q: `Semua anggota klub catur pandai matematika.
Sebagian siswa yang pandai matematika adalah anggota OSIS.
Simpulan: Sebagian anggota klub catur adalah anggota OSIS.
Kualitas simpulan tersebut adalah ...`,
  o: KS, a: 1,
  e: `Anggota OSIS yang pandai matematika belum tentu anggota klub catur. Simpulan bisa benar, tetapi tidak pasti.` },
{ t: 'Deduktif', d: 1, q: `Tidak ada pegawai yang boleh merokok di dalam kantor.
Pak Budi adalah pegawai.
Simpulan: Pak Budi tidak boleh merokok di dalam kantor.
Kualitas simpulan tersebut adalah ...`,
  o: KS, a: 0,
  e: `Langsung mengikuti dari premis umum yang berlaku bagi semua pegawai.` },
{ t: 'Deduktif', d: 2, q: `Nilai Ani lebih tinggi daripada Budi. Nilai Citra lebih rendah daripada Dodi. Nilai Budi lebih tinggi daripada Dodi. Nilai Eka paling rendah di antara mereka.
Siswa dengan nilai tertinggi ketiga adalah ...`,
  o: ['Ani', 'Budi', 'Citra', 'Dodi', 'Eka'], a: 3,
  e: `Urutan: Ani > Budi > Dodi > Citra > Eka. Tertinggi ketiga Dodi.` },
{ t: 'Deduktif', d: 3, q: `Lampu ruang kelas menyala jika dan hanya jika saklar dalam posisi ON dan listrik tersedia.
Saat ini lampu tidak menyala, padahal listrik tersedia.
Simpulan yang sah adalah ...`,
  o: ['Saklar dalam posisi ON.', 'Saklar tidak dalam posisi ON.', 'Lampu rusak.', 'Listrik padam.', 'Tidak dapat disimpulkan.'], a: 1,
  e: `Lampu tidak menyala ⇔ tidak (ON dan listrik). Karena listrik tersedia, maka saklar tidak ON. Pada biimplikasi, lampu rusak tidak termasuk kemungkinan menurut premis.` },
{ t: 'Deduktif', d: 3, k: 'bs', q: `Semua mahasiswa penerima beasiswa wajib memiliki IPK minimal 3,0.
Sebagian mahasiswa ber-IPK minimal 3,0 aktif berorganisasi.
Rina adalah penerima beasiswa.
Tentukan apakah setiap pernyataan PASTI BENAR (Benar) atau TIDAK PASTI BENAR (Salah).`,
  st: ['IPK Rina minimal 3,0.', 'Rina aktif berorganisasi.', 'Mahasiswa dengan IPK di bawah 3,0 bukan penerima beasiswa.', 'Semua mahasiswa yang aktif berorganisasi adalah penerima beasiswa.'],
  a: [true, false, true, false],
  e: `(1) Modus ponens. (2) Tidak pasti. (3) Kontraposisi premis 1. (4) Tidak ada dasarnya.` },

{ t: 'Kuantitatif', d: 1, q: `Nilai dari 15% dari 240 ditambah 25% dari 60 adalah ...`,
  o: ['45', '48', '51', '54', '60'], a: 2,
  e: `$36+15=51$.` },
{ t: 'Kuantitatif', d: 3, q: `Jika $x+\\dfrac1x=3$, maka nilai $x^2+\\dfrac1{x^2}$ adalah ...`,
  o: ['5', '7', '9', '11', '6'], a: 1,
  e: `$\\left(x+\\frac1x\\right)^2=x^2+2+\\frac1{x^2}=9$, sehingga $x^2+\\frac1{x^2}=7$.` },
{ t: 'Kuantitatif', d: 2, q: `3, 7, 15, 31, ...
Bilangan berikutnya adalah ...`,
  o: ['47', '55', '62', '63', '64'], a: 3,
  e: `Dikali 2 lalu ditambah 1: $31\\times2+1=63$.` },
{ t: 'Kuantitatif', d: 2, q: `Jarak dua kota 150 km. Sebuah mobil berangkat pukul 08.15 dengan kecepatan rata-rata 60 km/jam. Mobil itu tiba pukul ...`,
  o: ['10.15', '10.30', '10.45', '11.00', '11.15'], a: 2,
  e: `Waktu tempuh $150:60=2{,}5$ jam. 08.15 + 2 jam 30 menit = 10.45.` },
{ t: 'Kuantitatif', d: 2, q: `Uang Andi, Beni, dan Cika berbanding 2 : 3 : 5 dengan jumlah Rp500.000. Selisih uang Cika dan Andi adalah ...`,
  o: ['Rp100.000', 'Rp120.000', 'Rp150.000', 'Rp200.000', 'Rp250.000'], a: 2,
  e: `Satu bagian $=50.000$. Selisih 3 bagian $=150.000$.` },
{ t: 'Kuantitatif', d: 2, q: `Rata-rata tiga bilangan bulat berurutan adalah 20. Bilangan terbesarnya adalah ...`,
  o: ['19', '20', '21', '22', '23'], a: 2,
  e: `Bilangan berurutan simetris di sekitar rata-rata: 19, 20, 21.` },
{ t: 'Kuantitatif', d: 2, q: `P = $(0{,}3)^2$
Q = $0{,}3$
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 1,
  e: `$P=0{,}09<0{,}3=Q$.` },
{ t: 'Kuantitatif', d: 3, q: `Harga sebuah barang Rp200.000. Barang itu didiskon 10%, lalu dikenakan PPN 11% dari harga setelah diskon. Harga yang dibayar adalah ...`,
  o: ['Rp180.000', 'Rp198.000', 'Rp199.800', 'Rp200.000', 'Rp202.000'], a: 2,
  e: `$200.000\\times0{,}9=180.000$, lalu $180.000\\times1{,}11=199.800$.` },
{ t: 'Kuantitatif', d: 3, q: `Sebuah pekerjaan dapat diselesaikan 6 orang dalam 10 hari. Agar pekerjaan selesai dalam 4 hari, banyak pekerja tambahan yang diperlukan adalah ...`,
  o: ['6', '8', '9', '12', '15'], a: 2,
  e: `Total $60$ orang-hari. Dalam 4 hari perlu 15 orang, sehingga tambahan $15-6=9$.` },
{ t: 'Kuantitatif', d: 3, k: 'is', q: `Banyak bilangan bulat dari 1 sampai 100 yang habis dibagi 4 tetapi tidak habis dibagi 6 adalah ...`,
  a: 17,
  e: `Kelipatan 4: 25 bilangan. Yang juga habis dibagi 6 adalah kelipatan 12: 8 bilangan. $25-8=17$.` }
];
