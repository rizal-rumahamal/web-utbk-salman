/* Try Out 5 — Learning Camp Salman. JANGAN diedit langsung: ubah src/to5/*.js lalu jalankan tools/build-to.sh */
(function () { const T = window.TO_DATA[5] = { W: {}, Q: {} };
{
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
}
{
T.W.ppu1 = { judul: 'Kecerdasan Buatan di Kelas', teks: `(1) Kecerdasan buatan generatif kini mampu menulis esai, merangkum buku, dan menjawab soal dalam hitungan detik. (2) Kemampuan ini memicu kekhawatiran bahwa siswa akan berhenti berpikir sendiri. (3) Sebagian sekolah merespons dengan melarang penggunaannya. (4) Sebagian lain justru **mengintegrasikannya** ke dalam pembelajaran, misalnya dengan meminta siswa **mengkritisi** jawaban yang dihasilkan mesin. (5) Pendekatan kedua dinilai lebih realistis karena teknologi ini akan tetap ada di dunia kerja **kelak**. (6) Yang perlu dijaga adalah agar siswa tetap memahami proses, bukan sekadar menyalin hasil.` };
T.W.ppu2 = { judul: 'FOMO dan JOMO', teks: `(1) Istilah FOMO (*fear of missing out*) merujuk pada kecemasan bahwa orang lain sedang mengalami hal menyenangkan tanpa kehadiran kita. (2) Media sosial memperkuat perasaan ini karena terus-menerus memperlihatkan **potongan terbaik** kehidupan orang lain. (3) .... (4) Akibatnya, seseorang bisa merasa hidupnya kurang berarti dan terdorong membeli barang atau mengikuti tren di luar kemampuannya. (5) Para psikolog menyarankan untuk membatasi waktu bermedia sosial dan melatih rasa syukur. (6) Sebagian anak muda mulai mempraktikkan JOMO (*joy of missing out*), yaitu menikmati waktu tanpa merasa harus selalu terhubung.` };
T.W.ppu4 = { judul: 'Bangkitnya Kota Menengah', teks: `Selama puluhan tahun, kota-kota besar menjadi tujuan utama perpindahan penduduk dari desa. Namun, data sensus terbaru menunjukkan bahwa pertumbuhan penduduk tercepat kini terjadi di kota-kota menengah yang berpenduduk 100 ribu hingga 1 juta jiwa.
Pergeseran ini didorong oleh beberapa faktor. Biaya hidup di kota besar semakin mahal, sedangkan pembangunan jalan tol dan bandara membuat kota menengah lebih mudah dijangkau. Kerja jarak jauh juga memungkinkan sebagian pekerja tinggal jauh dari kantor.
Bagi kota menengah, pertumbuhan ini adalah peluang sekaligus **ujian**. Tanpa perencanaan yang matang, kota-kota tersebut dapat mengulang masalah kota besar: kemacetan, permukiman kumuh, dan krisis air bersih.` };
T.Q.PPU = [
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu1', q: `Hubungan kalimat (4) dengan kalimat (3) adalah ...`,
  o: ['sebab-akibat', 'pertentangan, yaitu respons sekolah yang berbeda', 'contoh dari kalimat (3)', 'simpulan kalimat (3)', 'syarat'], a: 1,
  e: `<i>Sebagian sekolah melarang</i>, <i>sebagian lain justru mengintegrasikan</i>: dua respons yang berlawanan.` },
{ t: 'Makna kata', d: 2, w: 'ppu1', q: `Kata **mengintegrasikannya** pada kalimat (4) bermakna ...`,
  o: ['menghapusnya', 'memadukannya', 'membatasinya', 'menjualnya', 'mengujinya'], a: 1,
  e: `Mengintegrasikan berarti menggabungkan atau memadukan menjadi satu kesatuan.` },
{ t: 'Makna kata', d: 2, w: 'ppu1', q: `Kata **mengkritisi** pada kalimat (4) paling tepat bermakna ...`,
  o: ['menyalin', 'menilai secara kritis kelebihan dan kekurangannya', 'menghafal', 'memuji', 'menerjemahkan'], a: 1,
  e: `Siswa diminta menilai jawaban mesin secara kritis, bukan menerimanya begitu saja.` },
{ t: 'Gagasan utama', d: 2, w: 'ppu1', q: `Gagasan utama paragraf tersebut adalah ...`,
  o: ['Kecerdasan buatan harus dilarang di sekolah.', 'Sekolah merespons kecerdasan buatan secara berbeda, dan pemanfaatan yang tetap menjaga pemahaman proses dinilai lebih realistis.', 'Kecerdasan buatan dapat menulis esai.', 'Siswa sudah berhenti berpikir.', 'Dunia kerja tidak membutuhkan kecerdasan buatan.'], a: 1,
  e: `Paragraf menyajikan masalah, dua respons, penilaian, dan catatan penting tentang proses.` },
{ t: 'Makna kata', d: 1, w: 'ppu1', q: `Kata **kelak** pada kalimat (5) bermakna ...`,
  o: ['dahulu', 'sekarang', 'nanti, di masa mendatang', 'jarang', 'segera'], a: 2,
  e: `<i>Kelak</i> berarti kemudian hari atau nanti.` },

{ t: 'Kepaduan paragraf', d: 3, w: 'ppu2', q: `Kalimat yang paling tepat untuk mengisi bagian (3) adalah ...`,
  o: ['Media sosial pertama kali populer pada awal 2000-an.', 'Orang cenderung membandingkan kehidupan sehari-harinya dengan potongan terbaik tersebut.', 'Psikolog adalah ahli yang mempelajari perilaku manusia.', 'Banyak orang menggunakan media sosial untuk berjualan.', 'JOMO lebih baik daripada FOMO.'], a: 1,
  e: `Kalimat (3) harus menghubungkan "potongan terbaik" pada (2) dengan akibat perasaan kurang berarti pada (4). Perbandingan diri menjembatani keduanya.` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu2', q: `Hubungan isi kalimat (6) dengan kalimat (1) adalah ...`,
  o: ['JOMO adalah penyebab FOMO.', 'JOMO merupakan sikap yang berlawanan dengan FOMO.', 'JOMO adalah contoh FOMO.', 'JOMO dan FOMO bermakna sama.', 'Tidak berhubungan.'], a: 1,
  e: `FOMO = cemas tertinggal; JOMO = menikmati tidak ikut serta. Keduanya berlawanan.` },
{ t: 'Ungkapan', d: 2, w: 'ppu2', q: `Frasa **potongan terbaik** pada kalimat (2) bermakna ...`,
  o: ['bagian makanan paling enak', 'bagian kehidupan paling menyenangkan yang dipilih untuk ditampilkan', 'foto yang dipotong', 'pemenang lomba', 'berita terpenting'], a: 1,
  e: `Media sosial menampilkan momen-momen paling menyenangkan saja, bukan keseluruhan kehidupan.` },
{ t: 'Simpulan', d: 3, w: 'ppu2', q: `Simpulan yang paling sesuai dengan paragraf adalah ...`,
  o: ['Media sosial harus dihapus.', 'Kecemasan karena membandingkan diri dengan tampilan media sosial dapat memengaruhi perilaku, termasuk keuangan, dan dapat dikelola.', 'Semua anak muda mengalami FOMO.', 'Rasa syukur tidak berhubungan dengan FOMO.', 'JOMO berarti tidak menggunakan internet sama sekali.'], a: 1,
  e: `Paragraf menjelaskan sebab, dampak (termasuk belanja di luar kemampuan), dan cara mengelolanya.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu2', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan paragraf (Benar) atau TIDAK (Salah).`,
  st: ['FOMO dapat mendorong perilaku konsumtif.', 'Psikolog menyarankan berhenti total menggunakan media sosial.', 'JOMO berkaitan dengan menikmati waktu tanpa harus selalu terhubung.', 'Media sosial adalah satu-satunya penyebab FOMO.'],
  a: [true, false, true, false],
  e: `(2) Saran psikolog: membatasi, bukan berhenti total. (4) Teks hanya menyebut media sosial memperkuat perasaan ini.` },

{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa, bilangan dinyatakan sebagai berikut:
*veko* = 1
*duro* = 2
*duro-veko* = 3
*duro-duro* = 4
*duro-duro-veko* = 5
Bilangan 6 dinyatakan dengan ...`,
  o: ['duro-veko-duro', 'veko-duro-duro', 'duro-duro-duro', 'duro-duro-veko-veko', 'duro-veko-veko-veko'], a: 2,
  e: `Bilangan disusun dari sebanyak mungkin <i>duro</i> (2), ditambah <i>veko</i> bila ganjil. 6 = 2 + 2 + 2: <i>duro-duro-duro</i>.` },
{ t: 'Bahasa buatan', d: 2, q: `Dalam suatu bahasa:
*pakla* = rumahku
*pakto* = rumahmu
*pakna* = rumahnya
*senna* = bukunya
Terjemahan "bukumu" adalah ...`,
  o: ['senla', 'sento', 'pakto', 'tosen', 'senna'], a: 1,
  e: `<i>pak</i> = rumah, <i>sen</i> = buku; <i>-la</i> = -ku, <i>-to</i> = -mu, <i>-na</i> = -nya. Jadi <i>sento</i>.` },
{ t: 'Antonim', d: 2, q: `Penilaian juri dalam lomba itu dianggap terlalu **subjektif** oleh para peserta.
Antonim kata bercetak tebal adalah ...`,
  o: ['pribadi', 'objektif', 'emosional', 'tidak adil', 'memihak'], a: 1,
  e: `Subjektif (berdasarkan pandangan pribadi) berlawanan dengan objektif (berdasarkan fakta, tidak memihak).` },
{ t: 'Pembentukan kata', d: 2, q: `Akhiran <i>-an</i> yang bermakna "hasil perbuatan" terdapat pada kata ...`,
  o: ['tulisan', 'timbangan', 'lautan', 'pangkalan', 'harian'], a: 0,
  e: `<i>Tulisan</i> = hasil menulis. Timbangan = alat, lautan = hamparan luas, pangkalan = tempat, harian = setiap hari.` },
{ t: 'Hubungan makna', d: 1, q: `Kata yang merupakan hipernim dari <i>gitar, biola, seruling, dan gendang</i> adalah ...`,
  o: ['musik', 'alat musik', 'senar', 'orkestra', 'lagu'], a: 1,
  e: `Keempatnya adalah jenis alat musik. <i>Musik</i> adalah karya bunyi, bukan kategori benda.` },

{ t: 'Gagasan utama', d: 2, w: 'ppu4', q: `Gagasan utama paragraf kedua adalah ...`,
  o: ['Biaya hidup di kota besar semakin mahal.', 'Berbagai faktor mendorong pergeseran pertumbuhan penduduk ke kota menengah.', 'Jalan tol dibangun di banyak daerah.', 'Kerja jarak jauh semakin populer.', 'Bandara baru dibangun di kota menengah.'], a: 1,
  e: `Paragraf kedua dibuka dengan kalimat utama "Pergeseran ini didorong oleh beberapa faktor", lalu merinci faktor-faktornya.` },
{ t: 'Hubungan antarparagraf', d: 2, w: 'ppu4', q: `Hubungan paragraf ketiga dengan paragraf sebelumnya adalah ...`,
  o: ['Paragraf ketiga menjelaskan penyebab pergeseran.', 'Paragraf ketiga membahas implikasi pergeseran bagi kota menengah.', 'Paragraf ketiga membantah data sensus.', 'Paragraf ketiga memberi contoh kota besar.', 'Paragraf ketiga mengulang paragraf pertama.'], a: 1,
  e: `Setelah fenomena (P1) dan penyebab (P2), paragraf ketiga membahas peluang dan risiko bagi kota menengah.` },
{ t: 'Makna kata', d: 2, w: 'ppu4', q: `Kata **ujian** pada paragraf ketiga bermakna ...`,
  o: ['tes sekolah', 'tantangan yang harus dihadapi', 'hukuman', 'penghargaan', 'pemeriksaan kesehatan'], a: 1,
  e: `Dalam konteks ini, <i>ujian</i> berarti tantangan atau cobaan.` },
{ t: 'Simpulan', d: 3, w: 'ppu4', q: `Pernyataan yang paling sesuai dengan isi teks adalah ...`,
  o: ['Kota besar sudah tidak lagi dihuni penduduk.', 'Perencanaan matang diperlukan agar kota menengah tidak mengulang masalah kota besar.', 'Kota menengah pasti mengalami krisis air bersih.', 'Jalan tol menyebabkan permukiman kumuh.', 'Kerja jarak jauh dilarang.'], a: 1,
  e: `Paragraf ketiga menyatakan bahwa tanpa perencanaan, masalah kota besar dapat terulang.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu4', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Kota menengah yang dimaksud berpenduduk 100 ribu hingga 1 juta jiwa.', 'Kota besar tidak lagi mengalami pertumbuhan penduduk.', 'Infrastruktur transportasi menjadi salah satu faktor pendorong.', 'Penulis memandang pertumbuhan kota menengah hanya sebagai ancaman.'],
  a: [true, false, true, false],
  e: `(2) Teks hanya menyebut pertumbuhan tercepat kini di kota menengah. (4) Penulis menyebut "peluang sekaligus ujian".` }
];
}
{
T.W.pbm1 = { judul: 'Teks 1', teks: `(1) Sampah plastik sekali pakai telah menjadi masalah serius bagi lingkungan laut Indonesia. (2) Setiap tahun, jutaan ton plastik terbawa sungai dan bermuara di lautan. (3) Plastik tersebut terurai menjadi **mikroplastik** yang di makan oleh ikan dan akhirnya masuk ke tubuh manusia. (4) Beberapa pemerintah daerah telah melarang penggunaan kantong plastik di pusat perbelanjaan. (5) Larangan itu terbukti mengurangi sampah plastik, walaupun sebagian pedagang mengeluh karena biaya kemasan pengganti lebih mahal. (6) Oleh karena itu, pemerintah perlu memberikan insentif kepada produsen kemasan ramah lingkungan agar harganya lebih terjangkau.` };
T.W.pbm2 = { judul: 'Teks 2', teks: `(1) Literasi keuangan generasi muda di Indonesia masih tergolong rendah. (2) Banyak anak muda yang terjebak pinjaman daring ilegal karena tergiur proses pencairan yang cepat. (3) Mereka sering kali tidak membaca syarat dan ketentuan dengan teliti, sehingga terkejut ketika bunga pinjaman membengkak. (4) Para ahli menyarankan agar pendidikan keuangan diajarkan sejak bangku sekolah. (5) Materi yang di ajarkan dapat mencakup cara menyusun anggaran, menabung, dan mengenali investasi bodong. (6) Dengan bekal tersebut, generasi muda diharapkan dapat **mengelola** keuangannya secara bijak.` };
T.W.pbm3 = { judul: 'Teks 3', teks: `(1) Desa Wisata Penglipuran di Bali dikenal sebagai salah satu desa terbersih di dunia. (2) Warga desa menjaga kebersihan lingkungan dengan aturan adat yang ketat. (3) Kendaraan bermotor tidak diizinkan masuk ke area utama desa. (4) Selain itu, warga juga mempertahankan arsitektur rumah tradisional yang seragam. (5) Keunikan ini menarik ribuan wisatawan setiap bulannya, baik wisatawan domestik maupun mancanegara. (6) Pendapatan dari pariwisata kemudian digunakan untuk membiayai pelestarian adat dan **fasilitas** umum desa.` };
T.W.pbm4 = { judul: 'Teks 4', teks: `(1) Kecerdasan artifisial kini banyak dimanfaatkan dalam dunia pendidikan. (2) Siswa dapat menggunakan aplikasi berbasis kecerdasan artifisial untuk menjelaskan materi yang sulit dipahami. (3) Guru juga terbantu dalam menyusun soal dan memeriksa tugas. (4) Namun, penggunaan yang tidak bijak dapat membuat siswa bergantung dan malas berpikir kritis. (5) Beberapa sekolah sudah menyusun pedoman penggunaan kecerdasan artifisial bagi siswa dan guru. (6) Pedoman itu mengatur kapan teknologi boleh digunakan dan bagaimana cara mencantumkan sumbernya.` };
T.Q.PBM = [
{ t: 'Ejaan (EYD V)', d: 1, w: 'pbm1', q: `Kesalahan penulisan kata pada kalimat (3) terdapat pada kata ...`,
  o: ['terurai', 'mikroplastik', 'di makan', 'akhirnya', 'tubuh'], a: 2,
  e: `<i>di-</i> pada <i>dimakan</i> adalah awalan pembentuk kata kerja pasif, sehingga ditulis serangkai.` },
{ t: 'Makna kata', d: 2, w: 'pbm1', q: `Makna kata **mikroplastik** pada kalimat (3) yang paling tepat adalah ...`,
  o: ['plastik yang dibuat dalam pabrik kecil', 'partikel plastik berukuran sangat kecil', 'plastik yang dapat terurai dengan cepat', 'plastik berbahan alami', 'sampah plastik di daerah pesisir'], a: 1,
  e: `Unsur terikat <i>mikro-</i> bermakna 'sangat kecil'; mikroplastik adalah partikel plastik berukuran sangat kecil.` },
{ t: 'Konjungsi', d: 2, w: 'pbm1', q: `Kata <i>walaupun</i> pada kalimat (5) dapat diganti dengan kata berikut tanpa mengubah makna, KECUALI ...`,
  o: ['meskipun', 'kendatipun', 'biarpun', 'sekalipun', 'sehingga'], a: 4,
  e: `<i>Walaupun</i> menyatakan hubungan konsesif. <i>Sehingga</i> menyatakan akibat, jadi maknanya berubah.` },
{ t: 'Kepaduan paragraf', d: 3, w: 'pbm1', q: `Kalimat yang paling tepat ditambahkan setelah kalimat (2) agar paragraf makin padu adalah ...`,
  o: ['Pantai di Bali sangat indah dan ramai dikunjungi turis.', 'Indonesia bahkan disebut sebagai salah satu penyumbang sampah plastik ke laut terbesar di dunia.', 'Plastik pertama kali ditemukan pada abad ke-19.', 'Ikan merupakan sumber protein yang murah.', 'Kantong plastik dapat dipakai berulang kali.'], a: 1,
  e: `Kalimat itu melanjutkan gagasan jumlah sampah plastik di laut (kalimat 2) dan menguatkan "masalah serius" pada kalimat 1.` },
{ t: 'Kalimat efektif', d: 3, w: 'pbm1', q: `Kalimat (6) dapat diubah menjadi kalimat efektif yang bermakna sama, yaitu ...`,
  o: ['Oleh karena itu, pemerintah perlu memberi insentif kepada produsen kemasan ramah lingkungan supaya harganya terjangkau.', 'Oleh karena itu maka pemerintah perlu memberikan insentif kepada produsen kemasan ramah lingkungan agar supaya harganya lebih terjangkau.', 'Oleh karena itu, pemerintah perlu memberikan insentif produsen kemasan ramah lingkungan, harganya lebih terjangkau.', 'Pemerintah oleh karena itu perlu insentif kepada produsen kemasan agar harga terjangkau.', 'Oleh karena itu, insentif perlu diberikan pemerintah kepada kemasan ramah lingkungan agar terjangkau.'], a: 0,
  e: `Pilihan A tetap lengkap unsurnya dan tidak memakai kata mubazir (<i>maka</i>, <i>agar supaya</i>) serta tidak menghilangkan makna.` },
{ t: 'Ejaan (EYD V)', d: 1, w: 'pbm2', q: `Perbaikan penulisan pada kalimat (5) adalah ...`,
  o: ['<i>di ajarkan</i> menjadi <i>diajarkan</i>', '<i>mencakup</i> menjadi <i>men-cakup</i>', '<i>anggaran</i> menjadi <i>angaran</i>', '<i>investasi bodong</i> menjadi <i>investasi-bodong</i>', 'menghapus koma setelah <i>anggaran</i>'], a: 0,
  e: `Awalan <i>di-</i> pada kata kerja pasif ditulis serangkai: <i>diajarkan</i>. Koma pada perincian tetap diperlukan.` },
{ t: 'Makna kata', d: 2, w: 'pbm2', q: `Kata **mengelola** pada kalimat (6) bersinonim dengan ...`,
  o: ['menghabiskan', 'mengurus', 'mengumpulkan', 'menyembunyikan', 'meminjamkan'], a: 1,
  e: `<i>Mengelola</i> berarti mengendalikan atau mengurus.` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'pbm2', q: `Hubungan isi kalimat (3) dengan kalimat (2) adalah ...`,
  o: ['kalimat (3) menjelaskan sebab anak muda terjebak dan akibatnya', 'kalimat (3) membantah kalimat (2)', 'kalimat (3) memberi contoh pinjaman legal', 'kalimat (3) menyimpulkan seluruh paragraf', 'kalimat (3) tidak berhubungan dengan kalimat (2)'], a: 0,
  e: `Kalimat (3) memerinci penyebab (tidak membaca syarat) dan akibatnya (bunga membengkak) dari terjebaknya anak muda pada kalimat (2).` },
{ t: 'Kata berimbuhan', d: 3, w: 'pbm2', q: `Kata berimbuhan yang memiliki proses pembentukan sama dengan kata <i>pencairan</i> adalah ...`,
  o: ['penulis', 'pendidikan', 'persatuan', 'kesehatan', 'pelajar'], a: 1,
  e: `<i>Pencairan</i> = <i>peN-an</i> + cair. <i>Pendidikan</i> = <i>peN-an</i> + didik. <i>Persatuan</i> memakai <i>per-an</i>, <i>kesehatan</i> memakai <i>ke-an</i>.` },
{ t: 'Gagasan utama', d: 2, w: 'pbm2', q: `Judul yang paling tepat untuk teks 2 adalah ...`,
  o: ['Bahaya Bunga Pinjaman', 'Pentingnya Literasi Keuangan bagi Generasi Muda', 'Cara Menabung di Bank', 'Investasi Bodong di Indonesia', 'Kurikulum Sekolah Menengah'], a: 1,
  e: `Teks membahas rendahnya literasi keuangan, dampaknya, dan solusi pendidikan keuangan.` },
{ t: 'Kata baku', d: 1, w: 'pbm3', q: `Semua kata berikut baku, KECUALI ...`,
  o: ['diizinkan', 'arsitektur', 'tradisional', 'mancanegara', 'apotik'], a: 4,
  e: `Bentuk baku adalah <i>apotek</i>.` },
{ t: 'Konjungsi', d: 2, w: 'pbm3', q: `Ungkapan <i>Selain itu</i> pada kalimat (4) berfungsi menyatakan hubungan ...`,
  o: ['pertentangan', 'penambahan', 'sebab-akibat', 'waktu', 'tujuan'], a: 1,
  e: `<i>Selain itu</i> menambahkan informasi lain (arsitektur seragam) setelah aturan kebersihan.` },
{ t: 'Makna kata', d: 2, w: 'pbm3', q: `Kata **fasilitas** pada kalimat (6) paling tepat diganti dengan ...`,
  o: ['sarana', 'aturan', 'keuntungan', 'kegiatan', 'warisan'], a: 0,
  e: `<i>Fasilitas</i> berarti sarana untuk melancarkan suatu fungsi.` },
{ t: 'Kalimat tidak padu', d: 3, w: 'pbm3', q: `Jika ditambahkan kalimat <i>"Bali juga terkenal dengan pantai Kuta dan Tanah Lot."</i> setelah kalimat (5), paragraf menjadi ...`,
  o: ['lebih padu karena masih membahas Bali', 'tidak padu karena kalimat itu keluar dari pembahasan Desa Penglipuran', 'lebih lengkap karena menambah data wisatawan', 'tetap padu karena menjelaskan kata wisatawan', 'tidak padu karena kalimat itu tidak baku'], a: 1,
  e: `Seluruh paragraf membahas Desa Penglipuran. Informasi tentang pantai lain di Bali tidak mendukung gagasan utama.` },
{ t: 'Simpulan', d: 3, w: 'pbm3', q: `Simpulan yang paling tepat berdasarkan teks 3 adalah ...`,
  o: ['Pariwisata selalu merusak adat desa.', 'Aturan adat yang dijaga warga menjadi daya tarik wisata yang hasilnya kembali menopang adat dan desa.', 'Kendaraan bermotor penyebab utama kotornya desa di Bali.', 'Semua desa di Bali bebas kendaraan.', 'Wisatawan mancanegara lebih banyak daripada wisatawan domestik.'], a: 1,
  e: `Kalimat 2–4 (aturan adat), 5 (menarik wisatawan), 6 (pendapatan membiayai pelestarian) membentuk siklus yang saling menguatkan.` },
{ t: 'Istilah', d: 2, w: 'pbm4', q: `Istilah <i>kecerdasan artifisial</i> pada kalimat (1) merupakan padanan bahasa Indonesia untuk ...`,
  o: ['artificial intelligence', 'smart technology', 'machine learning', 'digital literacy', 'big data'], a: 0,
  e: `<i>Kecerdasan artifisial</i> (KA) adalah padanan resmi <i>artificial intelligence</i>.` },
{ t: 'Konjungsi', d: 2, w: 'pbm4', q: `Kata <i>Namun</i> pada kalimat (4) menunjukkan bahwa kalimat (4) ...`,
  o: ['menguatkan manfaat pada kalimat (2) dan (3)', 'menyajikan sisi negatif yang berlawanan dengan manfaat sebelumnya', 'memberi contoh penggunaan oleh guru', 'menyimpulkan paragraf', 'menjelaskan pedoman sekolah'], a: 1,
  e: `<i>Namun</i> menandai pertentangan: setelah manfaat, disajikan risiko.` },
{ t: 'Kalimat efektif', d: 3, w: 'pbm4', q: `Kalimat berikut yang paling efektif adalah ...`,
  o: ['Para guru-guru terbantu dalam menyusun soal.', 'Bagi siswa-siswa dapat menggunakan aplikasi kecerdasan artifisial.', 'Pedoman itu mengatur waktu penggunaan teknologi dan cara mencantumkan sumbernya.', 'Dengan adanya pedoman membuat siswa lebih bijak.', 'Banyak sekolah-sekolah sudah menyusun pedoman.'], a: 2,
  e: `A dan E mubazir (jamak ganda), B dan D tidak bersubjek karena diawali preposisi. C efektif.` },
{ t: 'Ejaan (EYD V)', d: 2, w: 'pbm4', q: `Penulisan yang tepat jika kalimat (5) diawali dengan keterangan adalah ...`,
  o: ['Sejak tahun lalu beberapa sekolah, sudah menyusun pedoman.', 'Sejak tahun lalu, beberapa sekolah sudah menyusun pedoman.', 'Sejak tahun lalu; beberapa sekolah sudah menyusun pedoman.', 'Sejak tahun lalu: beberapa sekolah sudah menyusun pedoman.', 'Sejak Tahun Lalu, beberapa sekolah sudah menyusun pedoman.'], a: 1,
  e: `Keterangan di awal kalimat dipisahkan dengan koma dari induk kalimat.` },
{ t: 'Simpulan', d: 3, w: 'pbm4', q: `Gagasan pokok teks 4 adalah ...`,
  o: ['Kecerdasan artifisial harus dilarang di sekolah.', 'Kecerdasan artifisial bermanfaat bagi pendidikan, tetapi perlu pedoman agar digunakan secara bijak.', 'Guru tidak lagi diperlukan.', 'Siswa malas berpikir kritis.', 'Semua sekolah sudah memiliki pedoman.'], a: 1,
  e: `Teks menyajikan manfaat (2–3), risiko (4), dan solusi pedoman (5–6).` }
];
}
{
const KD5 = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const PQ4 = ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas'];
T.Q.PK = [
{ t: 'Eksponen', d: 2, q: `Jika $3^{x+1}+3^{x}=36$, nilai $x$ adalah ...`,
  o: ['1', '2', '3', '4', '9'], a: 1,
  e: `$3^x(3+1)=36\\Rightarrow3^x=9\\Rightarrow x=2$.` },
{ t: 'Logaritma', d: 3, q: `Jika $\\,{}^3\\log5=p$, maka $\\,{}^{15}\\log45$ dalam $p$ adalah ...`,
  o: ['$\\dfrac{2+p}{1+p}$', '$\\dfrac{1+p}{2+p}$', '$\\dfrac{2p}{1+p}$', '$\\dfrac{2+p}{p}$', '$2+p$'], a: 0,
  e: `$\\,{}^{15}\\log45=\\dfrac{\\,{}^3\\log45}{\\,{}^3\\log15}=\\dfrac{2+p}{1+p}$.` },
{ t: 'Persamaan kuadrat', d: 3, k: 'is', q: `Persamaan $x^2-(m+2)x+9=0$ mempunyai dua akar real kembar. Nilai $m$ positif yang memenuhi adalah ...`,
  a: 4,
  e: `Diskriminan nol: $(m+2)^2-36=0\\Rightarrow m+2=\\pm6\\Rightarrow m=4$ atau $m=-8$. Nilai positifnya 4.` },
{ t: 'Pertidaksamaan rasional', d: 3, q: `Himpunan penyelesaian $\\dfrac{x-3}{x+1}\\le0$ adalah ...`,
  o: ['$-1\\le x\\le3$', '$-1<x\\le3$', '$x<-1$ atau $x\\ge3$', '$-1<x<3$', '$x\\le3$'], a: 1,
  e: `Pembuat nol $x=3$ dan $x=-1$ (penyebut, tidak boleh). Nilai negatif di antara keduanya: $-1<x\\le3$.` },
{ t: 'Fungsi komposisi', d: 2, q: `Diketahui $f(x)=2x-1$ dan $(f\\circ g)(x)=6x+5$. Fungsi $g(x)$ adalah ...`,
  o: ['$3x+2$', '$3x+3$', '$3x-2$', '$6x+6$', '$4x+3$'], a: 1,
  e: `$2g(x)-1=6x+5\\Rightarrow g(x)=3x+3$.` },
{ t: 'Barisan geometri', d: 2, q: `Suku ke-2 suatu barisan geometri adalah 6 dan suku ke-5 adalah 162. Suku ke-4 barisan tersebut adalah ...`,
  o: ['18', '27', '54', '81', '108'], a: 2,
  e: `$r^3=162/6=27$, $r=3$. $U_4=U_5/r=54$.` },
{ t: 'Deret aritmetika', d: 3, k: 'is', q: `Jumlah semua bilangan kelipatan 4 antara 10 dan 100 adalah ...`,
  a: 1188,
  e: `Bilangannya $12,16,\\dots,96$: $n=\\dfrac{96-12}4+1=22$. Jumlah $=\\dfrac{22}2(12+96)=11\\times108=1.188$.` },
{ t: 'Peluang', d: 2, q: `Dua dadu dilempar bersamaan. Peluang jumlah mata dadu lebih dari 9 adalah ...`,
  o: ['$\\dfrac1{12}$', '$\\dfrac16$', '$\\dfrac5{36}$', '$\\dfrac14$', '$\\dfrac13$'], a: 1,
  e: `Jumlah 10: 3 cara, 11: 2 cara, 12: 1 cara. Total 6 dari 36, peluang $\\dfrac16$.` },
{ t: 'Kombinatorika', d: 3, q: `Dari 6 siswa putra dan 4 siswi putri akan dipilih 4 orang sebagai pengurus dengan syarat paling sedikit 2 putri. Banyak cara memilih adalah ...`,
  o: ['90', '115', '120', '125', '210'], a: 1,
  e: `2 putri: $C(4,2)C(6,2)=6\\cdot15=90$. 3 putri: $4\\cdot6=24$. 4 putri: 1. Total 115.` },
{ t: 'Statistika', d: 2, q: `Rata-rata nilai 30 siswa adalah 70. Jika nilai 5 siswa yang ikut susulan dimasukkan, rata-ratanya menjadi 72. Rata-rata nilai 5 siswa tersebut adalah ...`,
  o: ['78', '80', '82', '84', '86'], a: 3,
  e: `Total baru $35\\cdot72=2.520$, total lama $2.100$. Selisih 420, rata-rata $420/5=84$.` },
{ t: 'Geometri', d: 3, q: `Sebuah persegi panjang memiliki keliling 28 cm dan panjang diagonal 10 cm. Luas persegi panjang tersebut adalah ... cm².`,
  o: ['40', '44', '48', '52', '96'], a: 2,
  e: `$p+l=14$, $p^2+l^2=100$. $2pl=196-100=96$, jadi $pl=48$.` },
{ t: 'Trigonometri', d: 2, q: `Diketahui $\\sin\\alpha=\\dfrac35$ dengan $\\alpha$ sudut tumpul. Nilai $\\tan\\alpha$ adalah ...`,
  o: ['$\\dfrac34$', '$-\\dfrac34$', '$\\dfrac43$', '$-\\dfrac43$', '$-\\dfrac45$'], a: 1,
  e: `Di kuadran II, $\\cos\\alpha=-\\dfrac45$, sehingga $\\tan\\alpha=-\\dfrac34$.` },
{ t: 'Matriks', d: 2, q: `Diketahui $A=\\begin{pmatrix}2&1\\\\3&4\\end{pmatrix}$. Nilai determinan dari $2A$ adalah ...`,
  o: ['5', '10', '15', '20', '40'], a: 3,
  e: `$\\det A=8-3=5$. Untuk matriks $2\\times2$, $\\det(2A)=2^2\\det A=20$.` },
{ t: 'Perbandingan kuantitatif', d: 2, q: `$x$ dan $y$ bilangan bulat positif dengan $x+y=10$ dan $x>y$.<br>$P=x$<br>$Q=6$<br>Hubungan $P$ dan $Q$ yang tepat adalah ...`,
  o: PQ4, a: 3,
  e: `$x$ dapat 6, 7, 8, atau 9. Jika $x=6$ maka $P=Q$; jika $x=7$ maka $P>Q$. Tidak dapat dipastikan.` },
{ t: 'Perbandingan kuantitatif', d: 3, q: `$P=\\sqrt{50}-\\sqrt{32}$<br>$Q=\\sqrt2$<br>Hubungan $P$ dan $Q$ yang tepat adalah ...`,
  o: PQ4, a: 2,
  e: `$5\\sqrt2-4\\sqrt2=\\sqrt2$. Jadi $P=Q$.` },
{ t: 'Perbandingan kuantitatif', d: 3, q: `$0<x<1$<br>$P=x^2$<br>$Q=\\sqrt x$<br>Hubungan $P$ dan $Q$ yang tepat adalah ...`,
  o: PQ4, a: 1,
  e: `Untuk $0<x<1$: $x^2<x<\\sqrt x$. Jadi $Q>P$.` },
{ t: 'Kecukupan data', d: 3, q: `Berapakah nilai $x+y$?<br>(1) $2x+2y=18$<br>(2) $x-y=3$`,
  o: KD5, a: 0,
  e: `(1) langsung memberi $x+y=9$. (2) saja tidak cukup.` },
{ t: 'Kecukupan data', d: 3, q: `Apakah bilangan bulat $n$ habis dibagi 6?<br>(1) $n$ habis dibagi 3.<br>(2) $n$ adalah bilangan genap.`,
  o: KD5, a: 2,
  e: `Masing-masing tidak cukup (contoh 9 dan 4). Bersama-sama, $n$ habis dibagi 2 dan 3 sehingga habis dibagi 6.` },
{ t: 'Kecukupan data', d: 3, q: `Berapa luas segitiga siku-siku $ABC$ dengan siku-siku di $B$?<br>(1) $AC=13$ cm.<br>(2) $AB=5$ cm.`,
  o: KD5, a: 2,
  e: `Bersama-sama: $BC=\\sqrt{169-25}=12$, luas $=\\frac12\\cdot5\\cdot12=30$. Sendiri-sendiri tidak cukup.` },
{ t: 'Fungsi kuadrat', d: 3, k: 'bs', q: `Diketahui $f(x)=-x^2+4x+5$. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Grafik memotong sumbu $x$ di $x=-1$ dan $x=5$.', 'Nilai maksimum fungsi adalah 9.', 'Sumbu simetri grafik adalah $x=-2$.', '$f(x)>0$ untuk semua $x$ di antara 0 dan 4.'],
  a: [true, true, false, true],
  e: `$f(x)=-(x-5)(x+1)$. Puncak di $x=2$, $f(2)=9$. Sumbu simetri $x=2$. Pada $-1<x<5$, $f(x)>0$, jadi juga pada $0<x<4$.` }
];
}
{
T.W.lbi1 = { judul: 'Teks 1', teks: `Mangrove sering dipandang sebelah mata karena tumbuh di lumpur pesisir yang becek. Padahal, ekosistem ini adalah benteng alami yang melindungi garis pantai dari abrasi dan gelombang pasang. Akar-akarnya yang rapat meredam energi ombak, sehingga desa-desa di belakang hutan mangrove relatif lebih aman saat badai.

Selain itu, mangrove menyimpan karbon jauh lebih banyak per hektare dibandingkan hutan hujan tropis di daratan. Sebagian besar karbon itu tersimpan di dalam tanah lumpur, bukan di batang pohon. Itulah sebabnya, ketika mangrove ditebang untuk dijadikan tambak, karbon yang telah tersimpan selama ratusan tahun dapat terlepas ke atmosfer.

Indonesia memiliki hutan mangrove terluas di dunia, tetapi luasnya terus menyusut. Program rehabilitasi sudah berjalan, namun banyak bibit yang mati karena ditanam di lokasi yang tidak sesuai, misalnya di hamparan lumpur yang terlalu lama tergenang. Para ahli menyarankan agar penanaman didahului kajian kondisi pasang surut dan dilakukan bersama masyarakat setempat yang memahami lingkungannya.` };
T.W.lbi2 = { judul: 'Teks 2', teks: `Fenomena "doomscrolling", yaitu kebiasaan terus menggulir berita buruk di media sosial, semakin banyak dialami remaja. Sebuah survei terhadap 1.200 pelajar SMA menunjukkan bahwa 64% responden menghabiskan lebih dari tiga jam sehari di media sosial. Di antara kelompok ini, 45% mengaku sering merasa cemas setelah menggunakan media sosial, sedangkan pada kelompok yang menggunakan media sosial kurang dari tiga jam angkanya hanya 22%.

Meski demikian, peneliti mengingatkan bahwa survei ini tidak dapat membuktikan bahwa media sosial menyebabkan kecemasan. Bisa jadi remaja yang sudah cemas justru lebih sering membuka media sosial untuk mencari kepastian. Peneliti menyarankan studi lanjutan yang mengikuti responden yang sama selama beberapa tahun.` };
T.W.lbi3 = { judul: 'Teks 3', teks: `Ketika Raden Ajeng Kartini menulis surat-surat kepada sahabat-sahabatnya di Belanda, ia tidak sekadar bercerita tentang kehidupan sehari-hari. Ia menuangkan kegelisahannya tentang perempuan Jawa yang dipingit, dinikahkan tanpa persetujuan, dan tidak diberi kesempatan bersekolah tinggi. Surat-surat itu kemudian dihimpun dan diterbitkan dengan judul <i>Door Duisternis tot Licht</i>, yang di Indonesia dikenal sebagai <i>Habis Gelap Terbitlah Terang</i>.

Sebagian sejarawan menilai gagasan Kartini sangat maju untuk zamannya. Namun, ada pula yang mengingatkan bahwa penerbitan surat-surat itu dikurasi oleh pejabat kolonial, sehingga tidak semua pemikiran Kartini tersampaikan secara utuh. Terlepas dari perdebatan itu, Kartini tetap dikenang karena keberaniannya menyuarakan hak pendidikan bagi perempuan.` };
T.W.lbi4 = { judul: 'Teks 4', teks: `Tabel berikut menunjukkan produksi padi dan luas panen di empat provinsi pada tahun yang sama.
| Provinsi | Luas panen (ribu ha) | Produksi (juta ton) |
|---|---|---|
| P | 1.700 | 9,5 |
| Q | 1.600 | 9,2 |
| R | 1.100 | 5,6 |
| S | 1.000 | 5,8 |
Produktivitas adalah produksi dibagi luas panen. Pemerintah menargetkan produktivitas minimal 5,5 ton per hektare.` };
T.W.lbi5 = { judul: 'Teks 5', teks: `Banyak orang mengira bahwa belajar dengan membaca ulang catatan berkali-kali adalah cara paling efektif. Penelitian psikologi kognitif justru menunjukkan hal sebaliknya. Teknik yang disebut <i>retrieval practice</i>, yaitu berlatih mengingat kembali materi tanpa melihat catatan, menghasilkan daya ingat jangka panjang yang lebih baik.

Dalam sebuah percobaan, mahasiswa dibagi ke dalam dua kelompok. Kelompok pertama membaca teks empat kali, sedangkan kelompok kedua membaca sekali lalu menuliskan apa yang mereka ingat sebanyak tiga kali. Saat diuji lima menit kemudian, kelompok pertama sedikit lebih unggul. Namun, ketika diuji seminggu kemudian, kelompok kedua mengingat jauh lebih banyak.

Para peneliti menduga bahwa usaha mengingat kembali memperkuat jalur memori di otak. Membaca ulang terasa lebih mudah dan membuat pelajar merasa sudah paham, padahal perasaan itu bisa menipu.` };
T.W.lbi6 = { judul: 'Teks 6', teks: `**Teks A**
Pemerintah kota berencana mengubah jalan utama di pusat kota menjadi kawasan khusus pejalan kaki setiap akhir pekan. Kebijakan ini diharapkan menghidupkan usaha kecil, mengurangi polusi, dan menyediakan ruang publik bagi warga.

**Teks B**
Sejumlah pemilik toko di jalan utama menolak rencana tersebut. Mereka khawatir pelanggan yang biasa datang dengan mobil akan beralih ke pusat perbelanjaan lain karena tidak ada tempat parkir. Mereka meminta pemerintah menyediakan kantong parkir dan angkutan pengumpan sebelum kebijakan dijalankan.` };
T.Q.LBI = [
{ t: 'Gagasan utama', d: 2, w: 'lbi1', q: `Gagasan utama paragraf kedua adalah ...`,
  o: ['Mangrove tumbuh di lumpur yang becek.', 'Mangrove menyimpan karbon dalam jumlah besar, terutama di tanah, yang dapat terlepas bila mangrove ditebang.', 'Tambak lebih menguntungkan daripada mangrove.', 'Hutan hujan tropis menyimpan karbon paling banyak.', 'Batang mangrove sangat kuat.'], a: 1,
  e: `Paragraf kedua membahas peran mangrove sebagai penyimpan karbon dan risiko pelepasannya.` },
{ t: 'Makna kata', d: 1, w: 'lbi1', q: `Ungkapan <i>dipandang sebelah mata</i> pada paragraf pertama bermakna ...`,
  o: ['dilihat dengan teliti', 'dianggap remeh', 'dikagumi', 'ditakuti', 'dilindungi'], a: 1,
  e: `<i>Memandang sebelah mata</i> berarti meremehkan.` },
{ t: 'Sebab-akibat', d: 2, w: 'lbi1', q: `Menurut teks, banyak bibit mangrove dalam program rehabilitasi mati karena ...`,
  o: ['bibit diserang hama', 'ditanam di lokasi yang tidak sesuai kondisinya', 'masyarakat menolak program', 'air laut terlalu asin', 'dana program habis'], a: 1,
  e: `"banyak bibit yang mati karena ditanam di lokasi yang tidak sesuai".` },
{ t: 'Inferensi', d: 3, w: 'lbi1', q: `Berdasarkan teks, pernyataan yang paling mungkin benar adalah ...`,
  o: ['Mengubah mangrove menjadi tambak dapat menambah emisi karbon ke atmosfer.', 'Mangrove tidak berguna bagi desa pesisir.', 'Penanaman mangrove tidak perlu melibatkan masyarakat.', 'Semua lumpur pesisir cocok untuk mangrove.', 'Luas mangrove Indonesia terus bertambah.'], a: 0,
  e: `Teks menyebut penebangan untuk tambak dapat melepaskan karbon tersimpan ke atmosfer.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi1', q: `Tentukan apakah setiap pernyataan berikut DAPAT disimpulkan dari teks (Benar) atau TIDAK (Salah).`,
  st: ['Hutan mangrove dapat mengurangi dampak gelombang terhadap permukiman pesisir.', 'Karbon pada mangrove sebagian besar tersimpan di batangnya.', 'Para ahli menyarankan kajian pasang surut sebelum penanaman.', 'Indonesia sudah berhasil menghentikan penyusutan mangrove.'],
  a: [true, false, true, false],
  e: `Pernyataan 2 bertentangan (karbon terutama di tanah). Pernyataan 4 bertentangan (luasnya terus menyusut).` },
{ t: 'Membaca data', d: 2, w: 'lbi2', q: `Berdasarkan teks, kira-kira berapa pelajar yang menggunakan media sosial lebih dari tiga jam sehari?`,
  o: ['432', '540', '768', '864', '1.200'], a: 2,
  e: `$64\\%\\times1.200=768$.` },
{ t: 'Membaca data', d: 3, w: 'lbi2', q: `Dari kelompok yang menggunakan media sosial lebih dari tiga jam sehari, banyak responden yang sering merasa cemas kira-kira ...`,
  o: ['264', '346', '432', '540', '768'], a: 1,
  e: `$45\\%\\times768\\approx345{,}6$, dibulatkan 346.` },
{ t: 'Penalaran', d: 3, w: 'lbi2', q: `Mengapa peneliti menyatakan bahwa survei tidak membuktikan media sosial menyebabkan kecemasan?`,
  o: ['Karena jumlah responden terlalu sedikit.', 'Karena hubungan sebab-akibatnya bisa terbalik: remaja yang cemas mungkin lebih sering membuka media sosial.', 'Karena survei hanya dilakukan pada mahasiswa.', 'Karena angka kecemasan kedua kelompok sama.', 'Karena media sosial tidak berbahaya.'], a: 1,
  e: `Paragraf kedua menyebut kemungkinan arah sebaliknya; korelasi tidak sama dengan kausalitas.` },
{ t: 'Makna istilah', d: 1, w: 'lbi2', q: `Menurut teks, <i>doomscrolling</i> adalah ...`,
  o: ['menulis berita buruk', 'kebiasaan terus menggulir berita buruk di media sosial', 'menghapus aplikasi media sosial', 'membaca buku elektronik', 'menonton video lucu'], a: 1,
  e: `Definisi diberikan pada kalimat pertama.` },
{ t: 'Tujuan penulis', d: 2, w: 'lbi2', q: `Saran peneliti untuk melakukan studi yang mengikuti responden selama beberapa tahun bertujuan untuk ...`,
  o: ['memperbanyak responden', 'melihat urutan waktu perubahan kebiasaan dan kecemasan sehingga arah hubungan lebih jelas', 'menghemat biaya penelitian', 'membuktikan bahwa survei pertama salah', 'menghentikan penggunaan media sosial'], a: 1,
  e: `Studi longitudinal membantu melihat mana yang terjadi lebih dahulu.` },
{ t: 'Detail', d: 1, w: 'lbi3', q: `Kumpulan surat Kartini di Indonesia dikenal dengan judul ...`,
  o: ['<i>Door Duisternis tot Licht</i>', '<i>Habis Gelap Terbitlah Terang</i>', '<i>Surat dari Jepara</i>', '<i>Perempuan Jawa</i>', '<i>Max Havelaar</i>'], a: 1,
  e: `Disebutkan pada akhir paragraf pertama.` },
{ t: 'Gagasan utama', d: 2, w: 'lbi3', q: `Gagasan utama paragraf kedua adalah ...`,
  o: ['Kartini menulis surat kepada sahabat di Belanda.', 'Ada perbedaan penilaian sejarawan tentang gagasan Kartini dan keutuhan suratnya, tetapi Kartini tetap dihargai.', 'Pejabat kolonial menulis ulang semua surat Kartini.', 'Kartini menolak pendidikan perempuan.', 'Surat Kartini tidak pernah diterbitkan.'], a: 1,
  e: `Paragraf kedua memuat dua pandangan lalu ditutup dengan penegasan penghargaan.` },
{ t: 'Sikap penulis', d: 3, w: 'lbi3', q: `Sikap penulis terhadap perdebatan tentang surat-surat Kartini adalah ...`,
  o: ['menolak semua kritik terhadap Kartini', 'berimbang, menyajikan dua pandangan lalu menegaskan jasa Kartini', 'sinis terhadap Kartini', 'menganggap surat itu palsu', 'tidak peduli'], a: 1,
  e: `Penulis menyebut "sebagian sejarawan" dan "ada pula yang mengingatkan", lalu "terlepas dari perdebatan itu".` },
{ t: 'Makna kata', d: 2, w: 'lbi3', q: `Kata <i>dikurasi</i> dalam teks paling dekat maknanya dengan ...`,
  o: ['dipilih dan disunting', 'diterjemahkan', 'dibakar', 'dicetak ulang', 'dirahasiakan'], a: 0,
  e: `<i>Kurasi</i> berarti memilih dan menata; konteksnya ada pemikiran yang tidak tersampaikan utuh.` },
{ t: 'Inferensi', d: 3, w: 'lbi3', q: `Pernyataan yang paling sesuai dengan teks adalah ...`,
  o: ['Kartini bersekolah tinggi di Belanda.', 'Isi buku kumpulan surat Kartini mungkin tidak sepenuhnya mewakili seluruh pemikirannya.', 'Seluruh sejarawan sepakat tentang Kartini.', 'Kartini dinikahkan dengan persetujuannya.', 'Surat Kartini hanya berisi kisah sehari-hari.'], a: 1,
  e: `Sesuai pendapat bahwa penerbitan dikurasi pejabat kolonial.` },
{ t: 'Membaca tabel', d: 2, w: 'lbi4', q: `Produktivitas provinsi S adalah ... ton per hektare.`,
  o: ['5,0', '5,1', '5,6', '5,8', '6,0'], a: 3,
  e: `$5{,}8$ juta ton $/1$ juta ha $=5{,}8$ ton/ha (1.000 ribu ha = 1 juta ha).` },
{ t: 'Membaca tabel', d: 3, w: 'lbi4', q: `Provinsi yang produktivitasnya di bawah target pemerintah adalah ...`,
  o: ['P', 'Q', 'R', 'S', 'tidak ada'], a: 2,
  e: `P: $9{,}5/1{,}7\\approx5{,}59$; Q: $9{,}2/1{,}6=5{,}75$; R: $5{,}6/1{,}1\\approx5{,}09$; S: $5{,}8$. Hanya R di bawah 5,5.` },
{ t: 'Perbandingan', d: 3, w: 'lbi4', q: `Urutan provinsi dari produktivitas tertinggi ke terendah adalah ...`,
  o: ['P, Q, S, R', 'S, Q, P, R', 'Q, S, P, R', 'S, P, Q, R', 'P, Q, R, S'], a: 1,
  e: `S 5,80; Q 5,75; P ≈5,59; R ≈5,09.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi4', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan teks.`,
  st: ['Provinsi dengan produksi terbesar juga memiliki produktivitas tertinggi.', 'Provinsi S memiliki produksi lebih besar daripada R walaupun luas panennya lebih kecil.', 'Total produksi keempat provinsi adalah 30,1 juta ton.', 'Hanya satu provinsi yang tidak memenuhi target produktivitas.'],
  a: [false, true, true, true],
  e: `Produktivitas tertinggi S, bukan P. Total $9{,}5+9{,}2+5{,}6+5{,}8=30{,}1$. Hanya R ($\\approx5{,}09$) di bawah 5,5.` },
{ t: 'Inferensi', d: 3, w: 'lbi4', q: `Jika luas panen provinsi R tetap, produksi minimal yang diperlukan R agar memenuhi target adalah ... juta ton.`,
  o: ['5,5', '5,8', '6,05', '6,5', '7,0'], a: 2,
  e: `$5{,}5\\times1{,}1=6{,}05$ juta ton.` },
{ t: 'Gagasan utama', d: 2, w: 'lbi5', q: `Gagasan utama teks 5 adalah ...`,
  o: ['Membaca ulang adalah cara belajar terbaik.', 'Berlatih mengingat kembali lebih efektif untuk daya ingat jangka panjang daripada membaca ulang.', 'Mahasiswa sering lupa materi.', 'Tes lima menit tidak berguna.', 'Otak manusia mudah tertipu.'], a: 1,
  e: `Teks membandingkan dua teknik dan menyimpulkan keunggulan <i>retrieval practice</i>.` },
{ t: 'Membaca data', d: 2, w: 'lbi5', q: `Hasil uji lima menit setelah belajar menunjukkan bahwa ...`,
  o: ['kelompok membaca ulang sedikit lebih unggul', 'kelompok mengingat kembali jauh lebih unggul', 'kedua kelompok sama', 'tidak ada yang lulus', 'kelompok kedua tidak ikut tes'], a: 0,
  e: `"Saat diuji lima menit kemudian, kelompok pertama sedikit lebih unggul."` },
{ t: 'Penalaran', d: 3, w: 'lbi5', q: `Pernyataan <i>"perasaan itu bisa menipu"</i> pada paragraf terakhir merujuk pada ...`,
  o: ['rasa lelah setelah belajar', 'perasaan sudah paham ketika membaca ulang padahal ingatan jangka panjang belum kuat', 'rasa cemas menjelang ujian', 'perasaan bosan saat menulis', 'perasaan senang setelah nilai bagus'], a: 1,
  e: `Kalimat sebelumnya: membaca ulang membuat pelajar merasa sudah paham.` },
{ t: 'Penerapan', d: 3, w: 'lbi5', q: `Berdasarkan teks, strategi belajar yang paling disarankan untuk menghadapi UTBK tiga bulan lagi adalah ...`,
  o: ['menyalin catatan berulang kali', 'mengerjakan latihan soal dan menuliskan ringkasan tanpa membuka catatan', 'membaca buku teks lima kali sehari', 'menonton video materi berulang-ulang', 'belajar hanya sehari sebelum ujian'], a: 1,
  e: `Latihan soal dan menulis dari ingatan adalah bentuk <i>retrieval practice</i> untuk hasil jangka panjang.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi5', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Kelompok kedua membaca teks sebanyak empat kali.', 'Keunggulan <i>retrieval practice</i> terlihat jelas pada tes seminggu kemudian.', 'Peneliti menduga usaha mengingat memperkuat jalur memori.', 'Membaca ulang terasa lebih sulit daripada mengingat kembali.'],
  a: [false, true, true, false],
  e: `Kelompok kedua membaca sekali. Membaca ulang justru terasa lebih mudah.` },
{ t: 'Membandingkan teks', d: 2, w: 'lbi6', q: `Perbedaan pokok Teks A dan Teks B adalah ...`,
  o: ['Teks A menolak kawasan pejalan kaki, Teks B mendukung.', 'Teks A menyampaikan rencana beserta manfaatnya, Teks B menyampaikan keberatan pemilik toko.', 'Keduanya membahas pusat perbelanjaan.', 'Teks B ditulis oleh pemerintah kota.', 'Teks A membahas tempat parkir.'], a: 1,
  e: `A: rencana dan tujuan. B: penolakan dan alasannya.` },
{ t: 'Detail', d: 1, w: 'lbi6', q: `Kekhawatiran utama pemilik toko pada Teks B adalah ...`,
  o: ['polusi meningkat', 'pelanggan bermobil beralih ke tempat lain karena tidak ada parkir', 'harga sewa toko naik', 'jalan menjadi rusak', 'warga tidak suka berjalan kaki'], a: 1,
  e: `Disebutkan langsung pada Teks B.` },
{ t: 'Solusi', d: 3, w: 'lbi6', q: `Kebijakan yang paling dapat menjembatani kedua teks adalah ...`,
  o: ['membatalkan rencana sepenuhnya', 'menjalankan kawasan pejalan kaki sambil menyediakan kantong parkir dan angkutan pengumpan', 'menutup semua toko pada akhir pekan', 'menaikkan tarif parkir', 'memindahkan pusat kota'], a: 1,
  e: `Solusi ini memenuhi tujuan Teks A dan syarat yang diminta Teks B.` },
{ t: 'Inferensi', d: 3, w: 'lbi6', q: `Pernyataan yang paling sesuai dengan kedua teks adalah ...`,
  o: ['Pemilik toko menolak segala bentuk perubahan.', 'Pemilik toko tidak sepenuhnya menolak, asalkan akses pelanggan dijamin.', 'Pemerintah telah menyediakan kantong parkir.', 'Kebijakan berlaku setiap hari.', 'Usaha kecil pasti merugi.'], a: 1,
  e: `Mereka meminta parkir dan angkutan "sebelum kebijakan dijalankan", artinya penolakan bersyarat.` },
{ t: 'Tujuan teks', d: 2, w: 'lbi6', q: `Tujuan utama Teks A adalah ...`,
  o: ['mengkritik pemilik toko', 'menginformasikan rencana kebijakan beserta harapan manfaatnya', 'mengajak warga membeli mobil', 'menceritakan sejarah kota', 'membandingkan pusat perbelanjaan'], a: 1,
  e: `Teks A berisi rencana dan tujuan kebijakan.` }
];
}
{
T.W.lbe1 = { judul: 'Passage 1', teks: `For decades, scientists believed that the adult human brain could not grow new neurons. Once childhood was over, the story went, we could only lose brain cells, never gain them. In the late 1990s, however, researchers found evidence of new neurons forming in the hippocampus, a region involved in learning and memory, even in older adults.

The discovery sparked excitement, but it has also been fiercely debated. Some later studies, which examined brain tissue donated after death, found very few young neurons in adults. Other teams argued that these studies used tissue that had been stored too long, which can destroy the chemical markers used to identify new cells.

What most researchers do agree on is that lifestyle affects brain health. Regular aerobic exercise, adequate sleep, and continued learning are all linked to better memory in old age, whether or not new neurons are the reason.` };
T.W.lbe2 = { judul: 'Passage 2', teks: `When a small town in Norway decided to ban smartphones in its primary schools, many parents were skeptical. They worried that their children would be unreachable in an emergency. The school responded by allowing students to keep basic phones that could only make calls.

After two years, teachers reported fewer conflicts during breaks and more children playing outside. Test scores in mathematics rose slightly, although the school admitted that a new teaching method introduced in the same period may also have contributed. Interestingly, the students themselves were divided: older pupils complained that they missed chatting with friends, while younger ones said they hardly noticed the change.` };
T.W.lbe3 = { judul: 'Passage 3', teks: `Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all marine species. Corals get their bright colors from tiny algae that live inside their tissues and provide them with food through photosynthesis. When ocean water becomes too warm, corals expel these algae and turn white, a process known as bleaching.

Bleached corals are not dead, but they are starving. If temperatures return to normal quickly, the algae can come back and the coral may recover. If the heat lasts for weeks, however, the coral is likely to die. Scientists are now experimenting with breeding "super corals" that can tolerate higher temperatures. Critics warn that such efforts, while useful, cannot replace the need to cut greenhouse gas emissions.` };
T.W.lbe4 = { judul: 'Passage 4', teks: `Dear Ms. Hartono,

Thank you for your application for the position of Junior Graphic Designer. We were impressed by your portfolio, particularly the poster series you created for the city library.

We would like to invite you to a second interview on Thursday, 14 March, at 10 a.m. at our office. During the interview, you will be asked to complete a short design task within 45 minutes, so please bring your own laptop with your preferred design software installed.

If the proposed time is not convenient, kindly reply to this email by Monday so that we can arrange another slot. We look forward to meeting you.

Best regards,
Daniel Rusli
Human Resources Manager` };
T.Q.LBE = [
{ t: 'Main idea', d: 2, w: 'lbe1', q: `What is the passage mainly about?`,
  o: ['How to prevent memory loss with medicine.', 'The debate over whether adult brains produce new neurons, and agreed-upon ways to keep the brain healthy.', 'Why the hippocampus is the largest part of the brain.', 'The history of brain surgery.', 'Why older adults cannot learn new skills.'], a: 1,
  e: `The passage describes the discovery, the debate, and the consensus about lifestyle.` },
{ t: 'Detail', d: 1, w: 'lbe1', q: `According to the passage, the hippocampus is a part of the brain involved in ...`,
  o: ['vision and hearing', 'learning and memory', 'movement', 'breathing', 'emotions only'], a: 1,
  e: `"a region involved in learning and memory".` },
{ t: 'Inference', d: 3, w: 'lbe1', q: `Why do some researchers doubt the studies that found very few young neurons in adults?`,
  o: ['The studies used too many participants.', 'The brain tissue may have been stored too long, destroying the markers of new cells.', 'The studies were done on animals.', 'The researchers did not use microscopes.', 'The donors were all children.'], a: 1,
  e: `Paragraph 2 explains the stored-tissue problem.` },
{ t: 'Vocabulary', d: 2, w: 'lbe1', q: `The word <i>fiercely</i> in paragraph 2 is closest in meaning to ...`,
  o: ['quietly', 'intensely', 'briefly', 'rarely', 'politely'], a: 1,
  e: `<i>Fiercely debated</i> = debated intensely.` },
{ t: 'Author\'s view', d: 3, w: 'lbe1', q: `Which statement would the author most likely agree with?`,
  o: ['Exercise is useless if no new neurons form.', 'Healthy habits benefit memory regardless of how the neuron debate is settled.', 'The 1990s discovery has been completely disproven.', 'Scientists all agree that adults grow many neurons.', 'Sleep has no effect on the brain.'], a: 1,
  e: `"whether or not new neurons are the reason" shows the benefit stands independently.` },
{ t: 'Detail', d: 1, w: 'lbe2', q: `Why were many parents skeptical of the smartphone ban?`,
  o: ['They thought test scores would drop.', 'They worried their children could not be contacted in an emergency.', 'They wanted their children to play games.', 'They disliked the new teaching method.', 'They thought phones were too expensive.'], a: 1,
  e: `"They worried that their children would be unreachable in an emergency."` },
{ t: 'Inference', d: 3, w: 'lbe2', q: `What can be inferred about the rise in mathematics scores?`,
  o: ['It was caused only by the ban.', 'It cannot be attributed with certainty to the ban alone.', 'It was very large.', 'It happened before the ban.', 'It occurred only among older pupils.'], a: 1,
  e: `The school admitted a new teaching method "may also have contributed".` },
{ t: 'Detail', d: 2, w: 'lbe2', q: `How did the school address the parents' concern?`,
  o: ['By cancelling the ban.', 'By allowing basic phones that could only make calls.', 'By installing a telephone in every classroom.', 'By sending daily emails.', 'By shortening school hours.'], a: 1,
  e: `Stated in paragraph 1.` },
{ t: 'Comparison', d: 2, w: 'lbe2', q: `According to the passage, how did older and younger pupils react differently?`,
  o: ['Older pupils were happier than younger ones.', 'Older pupils missed chatting with friends, while younger ones barely noticed.', 'Both groups wanted the ban removed.', 'Younger pupils complained more.', 'Neither group noticed any change.'], a: 1,
  e: `Final sentence of the passage.` },
{ t: 'Tone', d: 3, w: 'lbe2', q: `The tone of the passage can best be described as ...`,
  o: ['strongly critical', 'balanced and informative', 'humorous', 'angry', 'sentimental'], a: 1,
  e: `It reports benefits, limitations, and mixed reactions without taking sides.` },
{ t: 'Main idea', d: 2, w: 'lbe3', q: `The main purpose of the passage is to ...`,
  o: ['promote tourism to coral reefs', 'explain coral bleaching and discuss responses to it', 'describe how algae are farmed', 'argue that super corals will save all reefs', 'list all marine species'], a: 1,
  e: `It explains the process, its consequences, and responses (super corals, emissions).` },
{ t: 'Detail', d: 1, w: 'lbe3', q: `What causes corals to lose their color?`,
  o: ['They are eaten by fish.', 'They expel their algae when water becomes too warm.', 'They grow too old.', 'Sunlight bleaches them.', 'Pollution paints them white.'], a: 1,
  e: `Paragraph 1, last sentence.` },
{ t: 'Inference', d: 3, w: 'lbe3', q: `Based on the passage, which situation gives a bleached coral the best chance of recovery?`,
  o: ['A heatwave lasting several weeks.', 'Water temperature returning to normal within a short time.', 'Removing all algae from the reef.', 'Adding more sunlight.', 'Increasing ocean temperature gradually.'], a: 1,
  e: `"If temperatures return to normal quickly ... the coral may recover."` },
{ t: 'Vocabulary', d: 2, w: 'lbe3', q: `The word <i>tolerate</i> in paragraph 2 is closest in meaning to ...`,
  o: ['avoid', 'withstand', 'produce', 'reduce', 'measure'], a: 1,
  e: `Corals that can <i>tolerate</i> heat can withstand it.` },
{ t: 'Author\'s view', d: 3, w: 'lbe3', q: `What do critics suggest about "super corals"?`,
  o: ['They are harmful and should be banned.', 'They are helpful but not a substitute for reducing emissions.', 'They will completely solve bleaching.', 'They cannot be bred.', 'They are more colorful.'], a: 1,
  e: `"such efforts, while useful, cannot replace the need to cut greenhouse gas emissions."` },
{ t: 'Purpose', d: 1, w: 'lbe4', q: `What is the main purpose of the email?`,
  o: ['To reject an application.', 'To invite the applicant to a second interview.', 'To offer a job.', 'To request a new portfolio.', 'To announce a library event.'], a: 1,
  e: `"We would like to invite you to a second interview".` },
{ t: 'Detail', d: 2, w: 'lbe4', q: `What should Ms. Hartono bring to the interview?`,
  o: ['Her printed posters.', 'Her own laptop with design software.', 'A letter of recommendation.', 'Her library card.', 'Nothing.'], a: 1,
  e: `Paragraph 2 says so directly.` },
{ t: 'Inference', d: 3, w: 'lbe4', q: `What can be inferred from the email?`,
  o: ['Ms. Hartono has already been hired.', 'Ms. Hartono passed an earlier stage of the selection.', 'The interview will last the whole day.', 'The company has no laptops.', 'Ms. Hartono works at the library.'], a: 1,
  e: `A "second interview" implies she passed the first stage.` },
{ t: 'Detail', d: 2, w: 'lbe4', q: `What should Ms. Hartono do if she cannot attend on Thursday?`,
  o: ['Call Daniel Rusli on Thursday.', 'Reply to the email by Monday.', 'Come on Friday instead.', 'Send her portfolio again.', 'Do nothing.'], a: 1,
  e: `"kindly reply to this email by Monday".` },
{ t: 'Vocabulary', d: 2, w: 'lbe4', q: `The word <i>convenient</i> in paragraph 3 is closest in meaning to ...`,
  o: ['suitable', 'expensive', 'difficult', 'early', 'formal'], a: 0,
  e: `<i>Convenient</i> time = a suitable time.` }
];
}
{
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
}
})();
