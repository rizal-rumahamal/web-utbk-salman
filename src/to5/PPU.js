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
