/* Try Out 4 — Learning Camp Salman. JANGAN diedit langsung: ubah src/to4/*.js lalu jalankan tools/build-to.sh */
(function () { const T = window.TO_DATA[4] = { W: {}, Q: {} };
{
const KS = ['Simpulan pasti benar', 'Simpulan mungkin benar', 'Simpulan pasti salah', 'Simpulan tidak relevan dengan informasi', 'Simpulan tidak dapat dinilai karena informasi tidak cukup'];
T.Q.PU = [
{ t: 'Induktif', d: 3, q: `Seorang dosen berpendapat bahwa membaca teks pada kertas menghasilkan pemahaman yang lebih baik daripada membaca teks yang sama di layar.
Temuan yang paling MEMPERKUAT pendapat tersebut adalah ...`,
  o: ['Mahasiswa lebih banyak memiliki ponsel daripada buku.', 'Dalam eksperimen, 300 mahasiswa dibagi acak membaca teks yang sama selama waktu yang sama; kelompok kertas memperoleh skor pemahaman lebih tinggi.', 'Harga buku cetak lebih mahal.', 'Sebagian mahasiswa lebih suka membaca di layar.', 'Layar ponsel dapat diatur kecerahannya.'], a: 1,
  e: `Eksperimen acak dengan teks dan waktu yang sama menyingkirkan faktor lain, sehingga perbedaan skor paling mungkin disebabkan media baca.` },
{ t: 'Induktif', d: 3, q: `Kota-kota dengan jumlah kafe terbanyak ternyata juga memiliki jumlah perusahaan rintisan (startup) terbanyak. Seorang pengamat menyimpulkan bahwa keberadaan kafe mendorong lahirnya startup.
Pernyataan yang paling MELEMAHKAN simpulan tersebut adalah ...`,
  o: ['Kafe menyediakan internet gratis.', 'Banyak kafe dan banyak startup sama-sama terkonsentrasi di kota yang memiliki banyak universitas dan penduduk usia muda.', 'Pendiri startup sering bertemu investor di kafe.', 'Harga kopi di kota besar lebih mahal.', 'Sebagian startup bergerak di bidang kuliner.'], a: 1,
  e: `Faktor ketiga (universitas dan penduduk muda) dapat menyebabkan keduanya sekaligus, sehingga hubungan kafe–startup bisa semu.` },
{ t: 'Induktif', d: 2, q: `Di 8 dari 10 provinsi yang diteliti, kenaikan upah minimum diikuti kenaikan konsumsi rumah tangga pada tahun berikutnya. Di dua provinsi lain, konsumsi tidak berubah.
Simpulan yang paling tepat adalah ...`,
  o: ['Kenaikan upah minimum pasti menaikkan konsumsi di semua provinsi.', 'Kenaikan upah minimum cenderung diikuti kenaikan konsumsi, meskipun tidak selalu.', 'Upah minimum tidak berhubungan dengan konsumsi.', 'Dua provinsi lain melanggar aturan upah minimum.', 'Konsumsi naik karena inflasi.'], a: 1,
  e: `Pola kuat (8 dari 10) mendukung kecenderungan, tetapi pengecualian menunjukkan tidak selalu terjadi.` },
{ t: 'Induktif', d: 2, q: `KOMPAS : ARAH = ...`,
  o: ['termometer : suhu', 'peta : jalan', 'jam : dinding', 'timbangan : pasar', 'penggaris : kertas'], a: 0,
  e: `Kompas adalah alat untuk menunjukkan/mengukur arah. Termometer adalah alat untuk mengukur suhu.` },
{ t: 'Induktif', d: 2, q: `2, 3, 5, 8, 12, 17, ...
Bilangan berikutnya adalah ...`,
  o: ['21', '22', '23', '24', '25'], a: 2,
  e: `Selisih 1, 2, 3, 4, 5, lalu 6: $17+6=23$.` },
{ t: 'Induktif', d: 2, q: `81, 27, 9, 3, 1, ...
Bilangan berikutnya adalah ...`,
  o: ['0', '$\\frac13$', '$\\frac19$', '$-1$', '3'], a: 1,
  e: `Setiap suku dibagi 3: $1:3=\\frac13$.` },
{ t: 'Induktif', d: 3, q: `B, E, I, N, ...
Huruf berikutnya adalah ...`,
  o: ['R', 'S', 'T', 'U', 'V'], a: 2,
  e: `Posisi huruf: 2, 5, 9, 14 (selisih 3, 4, 5), lalu +6 = 20 = T.` },
{ t: 'Induktif', d: 2, q: `Seorang peneliti ingin mengetahui makanan kesukaan kucing peliharaan di Indonesia. Dasar generalisasi yang PALING kuat adalah ...`,
  o: ['Pengamatan terhadap enam kucing milik peneliti', 'Survei terhadap 2.000 pemilik kucing yang dipilih acak dari 20 kota', 'Pendapat seorang dokter hewan terkenal', 'Iklan makanan kucing di televisi', 'Video kucing yang viral di media sosial'], a: 1,
  e: `Sampel besar dan acak dari banyak kota paling representatif.` },
{ t: 'Induktif', d: 3, q: `Survei menemukan bahwa siswa yang mengikuti les privat rata-rata memiliki nilai lebih rendah daripada siswa yang tidak mengikuti les.
Penjelasan yang paling masuk akal atas temuan tersebut adalah ...`,
  o: ['Les privat membuat siswa malas belajar.', 'Siswa yang sejak awal kesulitan belajar lebih cenderung didaftarkan les privat.', 'Guru les privat tidak berkualitas.', 'Siswa yang tidak les lebih banyak bermain.', 'Les privat terlalu mahal.'], a: 1,
  e: `Hubungan dapat terbalik: nilai rendah menyebabkan siswa ikut les, bukan les yang menyebabkan nilai rendah. Pilihan A dan C menyimpulkan sebab-akibat tanpa dasar.` },
{ t: 'Induktif', d: 3, k: 'bs', q: `Data lima tahun di sebuah kota: seiring meningkatnya penggunaan aplikasi pesan-antar makanan, jumlah restoran yang menyediakan tempat duduk turun 15%, jumlah dapur bersama (tanpa tempat makan) naik tiga kali lipat, dan jumlah pengemudi ojek daring naik 60%.
Tentukan apakah setiap pernyataan DAPAT disimpulkan secara wajar (Benar) atau TIDAK (Salah).`,
  st: ['Sebagian pelaku usaha kuliner kemungkinan beralih dari model makan di tempat ke model antar.', 'Aplikasi pesan-antar adalah satu-satunya penyebab turunnya restoran bertempat duduk.', 'Permintaan jasa pengantaran kemungkinan meningkat.', 'Jumlah total usaha kuliner di kota itu pasti turun.'],
  a: [true, false, true, false],
  e: `(1) Wajar: restoran bertempat duduk turun, dapur bersama naik. (2) Tidak ada dasar untuk "satu-satunya". (3) Didukung kenaikan pengemudi. (4) Dapur bersama naik tiga kali lipat, total bisa saja naik.` },

{ t: 'Deduktif', d: 2, q: `Semua tanaman hias di toko itu disiram setiap pagi.
Tidak ada kaktus yang disiram setiap pagi.
Simpulan yang tepat adalah ...`,
  o: ['Sebagian kaktus adalah tanaman hias di toko itu.', 'Tidak ada kaktus yang merupakan tanaman hias di toko itu.', 'Semua tanaman yang disiram setiap pagi adalah tanaman hias.', 'Kaktus tidak perlu disiram.', 'Sebagian tanaman hias tidak disiram.'], a: 1,
  e: `Jika kaktus adalah tanaman hias di toko itu, ia pasti disiram setiap pagi, padahal tidak ada kaktus yang disiram setiap pagi. Jadi tidak ada kaktus yang menjadi tanaman hias di toko itu.` },
{ t: 'Deduktif', d: 2, q: `Jika lampu A menyala, maka mesin B bekerja.
Jika sensor C aktif, maka mesin B tidak bekerja.
Sensor C aktif.
Simpulan yang sah adalah ...`,
  o: ['Lampu A menyala.', 'Lampu A tidak menyala.', 'Mesin B bekerja.', 'Sensor C tidak aktif.', 'Lampu A menyala dan mesin B tidak bekerja.'], a: 1,
  e: `C aktif ⇒ B tidak bekerja. Modus tollens pada premis 1: B tidak bekerja ⇒ A tidak menyala.` },
{ t: 'Deduktif', d: 2, q: `Ingkaran dari "Ada siswa yang tidak mengerjakan PR" adalah ...`,
  o: ['Ada siswa yang mengerjakan PR.', 'Semua siswa mengerjakan PR.', 'Semua siswa tidak mengerjakan PR.', 'Tidak ada siswa yang mengerjakan PR.', 'Beberapa siswa mengerjakan PR.'], a: 1,
  e: `¬(∃x ¬P) ≡ ∀x P: semua siswa mengerjakan PR.` },
{ t: 'Deduktif', d: 2, q: `Pernyataan yang setara dengan "Tidak benar bahwa Dodi rajin dan pintar" adalah ...`,
  o: ['Dodi tidak rajin dan tidak pintar.', 'Dodi tidak rajin atau tidak pintar.', 'Dodi rajin atau pintar.', 'Jika Dodi rajin, maka ia pintar.', 'Dodi rajin tetapi tidak pintar.'], a: 1,
  e: `Hukum De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q.` },
{ t: 'Deduktif', d: 3, q: `Enam orang (P, Q, R, S, T, U) duduk berderet pada kursi nomor 1 sampai 6.
• Q duduk di kursi nomor 1.
• T duduk di kursi nomor 4.
• R dan S duduk bersebelahan.
• U tidak bersebelahan dengan T.
• P tidak bersebelahan dengan Q.
Jika U duduk di kursi nomor 2, orang yang duduk di kursi nomor 3 adalah ...`,
  o: ['P', 'R', 'S', 'R atau S', 'Tidak dapat ditentukan'], a: 0,
  e: `U di 2 (tidak bersebelahan dengan T di 4 ✓). Sisa kursi 3, 5, 6 untuk P, R, S. R–S harus bersebelahan: hanya (5, 6) yang mungkin. Maka P di 3. P tidak bersebelahan dengan Q (kursi 1) ✓.` },
{ t: 'Deduktif', d: 2, q: `Semua peserta yang lolos seleksi berkas mengikuti tes tulis.
Sebagian peserta tes tulis adalah lulusan SMK.
Simpulan: Sebagian peserta yang lolos seleksi berkas adalah lulusan SMK.
Kualitas simpulan tersebut adalah ...`,
  o: KS, a: 1,
  e: `Peserta tes tulis yang lulusan SMK belum tentu termasuk yang lolos seleksi berkas (bisa saja ada jalur lain). Simpulan mungkin benar, tetapi tidak pasti.` },
{ t: 'Deduktif', d: 2, q: `Semua anggota paduan suara adalah siswa kelas XI.
Rani bukan siswa kelas XI.
Simpulan: Rani adalah anggota paduan suara.
Kualitas simpulan tersebut adalah ...`,
  o: KS, a: 2,
  e: `Anggota paduan suara ⇒ kelas XI. Rani bukan kelas XI, maka Rani pasti bukan anggota. Simpulan pasti salah.` },
{ t: 'Deduktif', d: 2, q: `Lima pelari (A, B, C, D, E) mencapai garis finis tanpa ada yang bersamaan.
• E finis pertama.
• A finis sebelum B.
• B finis sebelum D.
• D finis sebelum C.
Pelari yang finis keempat adalah ...`,
  o: ['A', 'B', 'C', 'D', 'E'], a: 3,
  e: `E pertama, lalu rantai A → B → D → C menempati posisi 2–5. D finis keempat.` },
{ t: 'Deduktif', d: 3, q: `Andi mengikuti olimpiade hanya jika nilai fisikanya di atas 90.
Nilai fisika Andi 95.
Simpulan yang tepat adalah ...`,
  o: ['Andi pasti mengikuti olimpiade.', 'Andi pasti tidak mengikuti olimpiade.', 'Belum dapat dipastikan apakah Andi mengikuti olimpiade.', 'Andi mengikuti olimpiade fisika dan kimia.', 'Nilai fisika Andi tidak memenuhi syarat.'], a: 2,
  e: `"p hanya jika q" berarti p ⇒ q (q adalah syarat perlu). Memenuhi syarat perlu belum menjamin p terjadi.` },
{ t: 'Deduktif', d: 3, k: 'bs', q: `Setiap peserta yang membawa kartu ujian boleh masuk ruang ujian.
Beberapa peserta yang boleh masuk ruang ujian datang terlambat.
Budi tidak boleh masuk ruang ujian.
Tentukan apakah setiap pernyataan PASTI BENAR (Benar) atau TIDAK PASTI BENAR (Salah).`,
  st: ['Budi tidak membawa kartu ujian.', 'Budi datang terlambat.', 'Semua peserta yang datang terlambat membawa kartu ujian.', 'Ada peserta yang boleh masuk ruang ujian dan datang terlambat.'],
  a: [true, false, false, true],
  e: `(1) Modus tollens premis 1. (2) Tidak ada informasi. (3) Tidak dapat dipastikan. (4) Tersurat di premis 2.` },

{ t: 'Kuantitatif', d: 1, q: `Jika $a=3b$ dan $b=2c$ dengan $c\\ne0$, maka $a:c=$ ...`,
  o: ['3 : 2', '2 : 3', '5 : 1', '6 : 1', '1 : 6'], a: 3,
  e: `$a=3(2c)=6c$. Jadi $a:c=6:1$.` },
{ t: 'Kuantitatif', d: 1, q: `Nilai $0{,}125\\times64$ adalah ...`,
  o: ['6', '8', '12', '16', '32'], a: 1,
  e: `$0{,}125=\\frac18$, sehingga $\\frac18\\times64=8$.` },
{ t: 'Kuantitatif', d: 2, q: `1, 2, 6, 24, 120, ...
Bilangan berikutnya adalah ...`,
  o: ['240', '360', '600', '720', '840'], a: 3,
  e: `Dikali 2, 3, 4, 5, lalu 6: $120\\times6=720$.` },
{ t: 'Kuantitatif', d: 2, q: `Jika 20% dari $x$ sama dengan 30% dari 40, maka nilai $x$ adalah ...`,
  o: ['24', '48', '60', '72', '80'], a: 2,
  e: `$0{,}2x=12\\Rightarrow x=60$.` },
{ t: 'Kuantitatif', d: 3, q: `Umur Ani sekarang dua kali umur Budi. Lima tahun yang lalu, umur Ani tiga kali umur Budi. Jumlah umur mereka sekarang adalah ...`,
  o: ['24 tahun', '27 tahun', '30 tahun', '33 tahun', '36 tahun'], a: 2,
  e: `$2b-5=3(b-5)\\Rightarrow b=10$, Ani 20. Jumlah 30 tahun.` },
{ t: 'Kuantitatif', d: 3, q: `Rata-rata nilai 10 siswa adalah 70. Dua siswa yang nilainya 50 dan 60 keluar dari kelompok. Rata-rata nilai siswa yang tersisa adalah ...`,
  o: ['72,5', '73,25', '73,75', '74,5', '75'], a: 2,
  e: `$\\dfrac{700-110}{8}=\\dfrac{590}8=73{,}75$.` },
{ t: 'Kuantitatif', d: 2, q: `Setelah didiskon 15%, harga sebuah sepatu menjadi Rp170.000. Harga sepatu sebelum diskon adalah ...`,
  o: ['Rp185.000', 'Rp195.500', 'Rp200.000', 'Rp205.000', 'Rp210.000'], a: 2,
  e: `$\\dfrac{170.000}{0{,}85}=200.000$.` },
{ t: 'Kuantitatif', d: 3, q: `P = $\\frac13+\\frac14$
Q = $\\frac25+\\frac16$
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 0,
  e: `$P=\\frac7{12}=\\frac{35}{60}$, $Q=\\frac{17}{30}=\\frac{34}{60}$. Jadi P > Q.` },
{ t: 'Kuantitatif', d: 2, q: `Mesin A menghasilkan 120 unit per jam, mesin B 90 unit per jam, dan mesin C 60 unit per jam. Jika ketiganya bekerja bersamaan, pesanan 1.350 unit selesai dalam ...`,
  o: ['4 jam', '4,5 jam', '5 jam', '5,5 jam', '6 jam'], a: 2,
  e: `Bersama 270 unit/jam. $1.350:270=5$ jam.` },
{ t: 'Kuantitatif', d: 3, k: 'is', q: `Sisa pembagian $2^{10}$ oleh 7 adalah ...`,
  a: 2,
  e: `$2^3=8$ bersisa 1 jika dibagi 7. $2^{10}=(2^3)^3\\cdot2$, sehingga sisanya $1\\cdot2=2$. (Cek: $1.024=7\\times146+2$.)` }
];
}
{
T.W.ppu1 = { judul: 'Ekonomi Gig', teks: `(1) Ekonomi gig merujuk pada pasar kerja yang didominasi kontrak jangka pendek dan pekerjaan lepas. (2) Platform digital mempertemukan pekerja dengan pemberi kerja secara cepat, misalnya untuk jasa antar, desain grafis, atau penerjemahan. (3) Bagi sebagian orang, model ini menawarkan **fleksibilitas** waktu yang tidak diberikan pekerjaan kantoran. (4) .... pekerja gig umumnya tidak mendapat jaminan kesehatan, pensiun, dan cuti berbayar. (5) Penghasilan mereka pun **fluktuatif**, bergantung pada jumlah pesanan yang diterima setiap hari. (6) Beberapa negara mulai mewajibkan platform memberikan perlindungan dasar bagi pekerja gig.` };
T.W.ppu2 = { judul: 'Laut yang Menghangat', teks: `(1) Suhu permukaan laut di perairan Indonesia meningkat rata-rata 0,2 °C per dekade. (2) Kenaikan yang tampak kecil ini ternyata berdampak besar pada persebaran ikan. (3) Ikan pelagis seperti cakalang cenderung berpindah ke perairan yang lebih dingin dan lebih dalam. (4) Nelayan tradisional dengan perahu kecil harus melaut lebih jauh. (5) Biaya bahan bakar meningkat, sedangkan hasil tangkapan tidak selalu bertambah. (6) Kondisi ini menuntut **adaptasi**, misalnya melalui sistem informasi zona tangkapan berbasis satelit.` };
T.W.ppu4 = { judul: 'Dana Darurat dan Paylater', teks: `Sebuah survei menemukan bahwa hanya satu dari tiga anak muda berusia 18–25 tahun yang memiliki dana darurat. Di sisi lain, penggunaan layanan "beli sekarang, bayar nanti" (paylater) pada kelompok usia ini meningkat pesat.
Layanan paylater memudahkan pembelian tanpa kartu kredit. Namun, kemudahan ini dapat mendorong **perilaku konsumtif**, terutama bila pengguna tidak menghitung total cicilan yang harus dibayar setiap bulan.
Para perencana keuangan menyarankan aturan sederhana: total cicilan konsumtif tidak lebih dari 30% penghasilan, dan dana darurat disiapkan setara tiga hingga enam bulan pengeluaran.
Literasi keuangan, dengan demikian, bukan hanya soal mengetahui produk keuangan, melainkan juga kemampuan menahan diri dan merencanakan.` };
T.Q.PPU = [
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu1', q: `Ungkapan yang paling tepat untuk mengisi bagian rumpang pada kalimat (4) adalah ...`,
  o: ['Oleh karena itu,', 'Namun,', 'Selain itu,', 'Misalnya,', 'Dengan demikian,'], a: 1,
  e: `Kalimat (3) menyebut keuntungan (fleksibilitas), kalimat (4) menyebut kekurangan (tanpa jaminan). Hubungannya pertentangan.` },
{ t: 'Makna kata', d: 1, w: 'ppu1', q: `Kata **fluktuatif** pada kalimat (5) bermakna ...`,
  o: ['tetap', 'naik turun', 'selalu meningkat', 'sangat kecil', 'dibayar di muka'], a: 1,
  e: `Penghasilan bergantung pada jumlah pesanan harian, sehingga naik turun.` },
{ t: 'Sinonim', d: 2, w: 'ppu1', q: `Sinonim kata **fleksibilitas** pada kalimat (3) adalah ...`,
  o: ['ketegasan', 'keluwesan', 'kecepatan', 'kepastian', 'kemandirian'], a: 1,
  e: `Fleksibilitas berarti kelenturan atau keluwesan, misalnya dalam mengatur waktu kerja.` },
{ t: 'Hubungan antarkalimat', d: 3, w: 'ppu1', q: `Hubungan kalimat (6) dengan kalimat (4) dan (5) adalah ...`,
  o: ['Kalimat (6) memberi contoh masalah di kalimat (4) dan (5).', 'Kalimat (6) menunjukkan langkah yang diambil untuk menjawab masalah di kalimat (4) dan (5).', 'Kalimat (6) membantah kalimat (4) dan (5).', 'Kalimat (6) menjelaskan penyebab kalimat (4) dan (5).', 'Kalimat (6) tidak berhubungan dengan kalimat (4) dan (5).'], a: 1,
  e: `Kewajiban perlindungan dasar adalah respons terhadap ketiadaan jaminan dan penghasilan yang tidak pasti.` },
{ t: 'Gagasan utama', d: 2, w: 'ppu1', q: `Gagasan utama paragraf tersebut adalah ...`,
  o: ['Platform digital mempercepat penerjemahan.', 'Ekonomi gig menawarkan fleksibilitas, tetapi memiliki kerentanan perlindungan dan penghasilan yang mulai diatur sejumlah negara.', 'Pekerjaan kantoran lebih baik daripada pekerjaan lepas.', 'Semua pekerja gig berpenghasilan rendah.', 'Jasa antar adalah pekerjaan paling populer.'], a: 1,
  e: `Paragraf memuat definisi, keuntungan, kelemahan, dan respons kebijakan.` },

{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu2', q: `Hubungan kalimat (4) terhadap kalimat (3) adalah ...`,
  o: ['sebab', 'akibat', 'pertentangan', 'contoh', 'syarat'], a: 1,
  e: `Karena ikan berpindah ke perairan lebih jauh dan dalam, nelayan harus melaut lebih jauh. Kalimat (4) adalah akibat.` },
{ t: 'Makna kata', d: 1, w: 'ppu2', q: `Makna kata **adaptasi** pada kalimat (6) adalah ...`,
  o: ['perlawanan', 'penyesuaian diri', 'perpindahan', 'pengurangan', 'pembiaran'], a: 1,
  e: `Adaptasi berarti penyesuaian terhadap kondisi baru.` },
{ t: 'Struktur paragraf', d: 3, w: 'ppu2', q: `Fungsi kalimat (2) dalam paragraf tersebut adalah ...`,
  o: ['memberi contoh jenis ikan', 'menghubungkan data kenaikan suhu dengan uraian dampaknya pada kalimat-kalimat berikutnya', 'menyimpulkan seluruh paragraf', 'membantah kalimat (1)', 'menjelaskan teknologi satelit'], a: 1,
  e: `Kalimat (2) menafsirkan data kalimat (1) sebagai berdampak besar, lalu kalimat (3)–(5) merinci dampak itu.` },
{ t: 'Simpulan', d: 3, w: 'ppu2', q: `Simpulan yang paling tepat berdasarkan paragraf adalah ...`,
  o: ['Kenaikan suhu laut tidak berpengaruh pada nelayan.', 'Nelayan tradisional berperahu kecil termasuk pihak yang paling terbebani oleh menghangatnya laut.', 'Cakalang punah di perairan Indonesia.', 'Satelit menyebabkan ikan berpindah.', 'Hasil tangkapan nelayan selalu turun.'], a: 1,
  e: `Teks menyebut nelayan berperahu kecil harus melaut lebih jauh dengan biaya lebih tinggi. Pilihan E berlebihan karena teks menyebut "tidak selalu bertambah".` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu2', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan isi paragraf (Benar) atau TIDAK (Salah).`,
  st: ['Dalam tiga dekade, suhu permukaan laut naik sekitar 0,6 °C bila laju kenaikannya tetap.', 'Cakalang berpindah ke perairan yang lebih hangat.', 'Melaut lebih jauh menambah biaya bahan bakar.', 'Sistem informasi berbasis satelit disebut sebagai salah satu bentuk adaptasi.'],
  a: [true, false, true, true],
  e: `(1) $3\\times0{,}2=0{,}6$ °C. (2) Ke perairan lebih dingin. (3) Kalimat (5). (4) Kalimat (6).` },

{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*kitu ramo* = rumah besar
*kitu ramo ne* = rumah-rumah besar
*sela pi* = sungai kecil
*sela pi ne* = sungai-sungai kecil
Terjemahan "sungai-sungai besar" adalah ...`,
  o: ['sela ramo', 'sela ne ramo', 'sela ramo ne', 'ne sela ramo', 'kitu sela ne'], a: 2,
  e: `<i>kitu</i> = rumah, <i>sela</i> = sungai, <i>ramo</i> = besar, <i>pi</i> = kecil, dan <i>ne</i> di akhir menandai jamak. Jadi <i>sela ramo ne</i>.` },
{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*duri* = jatuh, *maduri* = menjatuhkan
*lepa* = bangun, *malepa* = membangunkan
*eko maduri gelas* = saya menjatuhkan gelas
*tano* = adik
Terjemahan "saya membangunkan adik" adalah ...`,
  o: ['eko lepa tano', 'eko malepa tano', 'tano malepa eko', 'eko tano malepa', 'malepa eko tano'], a: 1,
  e: `Awalan <i>ma-</i> membentuk kata kerja "membuat ...". Urutan subjek–kata kerja–objek: <i>eko malepa tano</i>.` },
{ t: 'Analogi kata', d: 2, q: `KAPAL : NAKHODA = ...`,
  o: ['pesawat : pramugari', 'bus : penumpang', 'pesawat : pilot', 'kereta : rel', 'sekolah : siswa'], a: 2,
  e: `Nakhoda adalah pemimpin yang mengemudikan kapal. Pilot mengemudikan pesawat.` },
{ t: 'Homofon', d: 2, q: `Pasangan kata yang merupakan homofon (bunyi sama, tulisan dan makna berbeda) adalah ...`,
  o: ['apel (buah) – apel (upacara)', 'bank – bang', 'bisa (racun) – bisa (dapat)', 'tahu (makanan) – tahu (mengerti)', 'buku (jilid) – buku (ruas)'], a: 1,
  e: `<i>Bank</i> dan <i>bang</i> dilafalkan sama tetapi ditulis berbeda. Pilihan lain ditulis sama.` },
{ t: 'Pembentukan kata', d: 2, q: `Awalan <i>ber-</i> yang bermakna "mempunyai" terdapat pada kata ...`,
  o: ['bersepeda', 'beristri', 'berlari', 'bertanya', 'bersalaman'], a: 1,
  e: `<i>Beristri</i> = mempunyai istri. Bersepeda = mengendarai, berlari dan bertanya = melakukan, bersalaman = saling.` },

{ t: 'Gagasan utama', d: 2, w: 'ppu4', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Layanan paylater harus dihapus.', 'Kemudahan kredit konsumtif menuntut literasi keuangan berupa perencanaan dan pengendalian diri.', 'Anak muda tidak memiliki penghasilan.', 'Kartu kredit lebih aman daripada paylater.', 'Dana darurat hanya perlu satu bulan pengeluaran.'], a: 1,
  e: `Teks menyandingkan rendahnya dana darurat dengan naiknya paylater, risikonya, saran praktis, lalu simpulan tentang literasi keuangan.` },
{ t: 'Hubungan antarparagraf', d: 2, w: 'ppu4', q: `Hubungan paragraf kedua dengan paragraf pertama adalah ...`,
  o: ['Paragraf kedua menjelaskan risiko dari tren yang disebut di paragraf pertama.', 'Paragraf kedua membantah data paragraf pertama.', 'Paragraf kedua menyimpulkan seluruh teks.', 'Paragraf kedua memberi contoh dana darurat.', 'Paragraf kedua mengulang paragraf pertama.'], a: 0,
  e: `Paragraf pertama menyebut meningkatnya paylater; paragraf kedua menjelaskan kemudahan dan risikonya.` },
{ t: 'Makna kata', d: 2, w: 'ppu4', q: `Makna frasa **perilaku konsumtif** dalam teks adalah ...`,
  o: ['kebiasaan menabung', 'kecenderungan membeli secara berlebihan, melampaui kebutuhan', 'kebiasaan berinvestasi', 'kemampuan berhemat', 'kebiasaan berdagang'], a: 1,
  e: `Konsumtif berarti bersifat konsumsi berlebihan, membeli melebihi kebutuhan.` },
{ t: 'Struktur teks', d: 2, w: 'ppu4', q: `Ungkapan <i>dengan demikian</i> pada paragraf keempat berfungsi ...`,
  o: ['menambahkan contoh', 'menyatakan pertentangan', 'menandai simpulan dari uraian sebelumnya', 'menunjukkan urutan waktu', 'menyatakan syarat'], a: 2,
  e: `Paragraf keempat menyimpulkan seluruh uraian.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu4', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Sebagian besar anak muda berusia 18–25 tahun dalam survei belum memiliki dana darurat.', 'Paylater hanya dapat digunakan oleh pemilik kartu kredit.', 'Perencana keuangan menyarankan total cicilan konsumtif maksimal 30% penghasilan.', 'Penulis menyatakan paylater harus dilarang.'],
  a: [true, false, true, false],
  e: `(1) Hanya satu dari tiga yang memiliki, jadi dua pertiga belum. (2) Paylater justru tanpa kartu kredit. (3) Paragraf ketiga. (4) Penulis menekankan literasi, bukan pelarangan.` }
];
}
{
T.W.pbm1 = { judul: 'Teks 1', teks: `(1) Kementrian Kesehatan mencatat kasus diabetes pada usia muda meningkat dalam lima tahun terakhir. (2) Salah satu penyebab nya adalah konsumsi minuman manis yang berlebihan. (3) Satu gelas minuman manis kekinian, misalnya, dapat mengandung gula hingga 50 gram, melebihi batas anjuran harian. (4) Pemerintah sedang **mengkaji** penerapan cukai minuman berpemanis dalam kemasan. (5) Kebijakan serupa di beberapa negara terbukti dapat menurunkan konsumsi gula masyarakatnya. (6) Akan tetapi sebagian produsen khawatir kebijakan ini akan menurunkan penjualan dan mengancam lapangan kerja.` };
T.W.pbm2 = { judul: 'Teks 2', teks: `(1) Para siswa SMA Harapan berhasil meraih medali emas dalam Olimpiade Sains Nasional. (2) Mereka mengembangkan alat pendeteksi banjir berbasis sensor ultrasonik. (3) Alat itu dapat mengirimkan peringatan dini ke telepon genggam warga, sehingga warga memiliki waktu untuk mengungsi. (4) Menurut ketua tim, ide tersebut muncul ketika rumah salah seorang anggota tim kebanjiran tahun lalu. (5) Ia menuturkan bahwa, timnya membutuhkan waktu enam bulan untuk menyempurnakan alat itu. (6) Kepala sekolah berencana mengajukan **paten** atas alat tersebut ke Direktorat Jenderal Kekayaan Intelektual.` };
T.W.pbm3 = { judul: 'Teks 3', teks: `(1) Program magang bertujuan memberikan pengalaman kerja nyata bagi mahasiswa. (2) Selama magang, mahasiswa diharapkan mampu menerapkan teori, menjalin relasi profesional, dan pengembangan keterampilan komunikasi. (3) Pihak perusahaan juga diuntungkan karena mendapat tenaga kerja muda yang **antusias**. (4) Akan tetapi, beberapa peserta magang mengeluhkan tugas-tugas yang tidak relevan dengan bidang studinya. (5) Ada yang hanya diminta memfotokopi dokumen dan membuat minuman untuk rapat. (6) Kampus perlu mengevaluasi mitra magang secara berkala agar supaya tujuan program tercapai.` };
T.W.pbm4 = { judul: 'Teks 4', teks: `(1) Buku "sejarah pangan nusantara" karya Dr. Rahmat Hidayat diluncurkan di Jakarta pada Jumat (12/4). (2) Buku setebal 320 halaman itu membahas perjalanan bahan pangan seperti padi, sagu, dan jagung di kepulauan Indonesia. (3) Penulis menghabiskan waktu tujuh tahun untuk meneliti naskah kuno, arsip kolonial, dan tradisi lisan. (4) Dalam sambutannya, ia mengatakan, "Pangan adalah cermin peradaban sebuah bangsa". (5) Peluncuran buku dihadiri oleh sejarawan, budayawan dan mahasiswa. (6) Buku ini dijual di toko buku daring dan **luring**.` };
T.Q.PBM = [
{ t: 'Kata baku', d: 1, w: 'pbm1', q: `Kata tidak baku pada kalimat (1) adalah ...`,
  o: ['Kementrian', 'Kesehatan', 'mencatat', 'diabetes', 'terakhir'], a: 0,
  e: `Bentuk baku adalah <i>Kementerian</i> (dari kata dasar <i>menteri</i>).` },
{ t: 'Ejaan (EYD V)', d: 2, w: 'pbm1', q: `Perbaikan yang tepat untuk kalimat (2) adalah ...`,
  o: ['Salah satu penyebab-nya adalah konsumsi minuman manis yang berlebihan.', 'Salah satu penyebabnya adalah konsumsi minuman manis yang berlebihan.', 'Salah-satu penyebab nya adalah konsumsi minuman manis yang berlebihan.', 'Salah satu penyebab nya ialah konsumsi minuman manis berlebihan.', 'Salah satu penyebabnya adalah, konsumsi minuman manis yang berlebihan.'], a: 1,
  e: `Kata ganti <i>-nya</i> ditulis serangkai dengan kata yang mendahuluinya.` },
{ t: 'Tanda baca', d: 2, w: 'pbm1', q: `Perbaikan yang tepat untuk kalimat (6) adalah ...`,
  o: ['menambahkan koma setelah <i>Akan tetapi</i>', 'mengganti <i>Akan tetapi</i> dengan <i>Tetapi</i>', 'menghapus kata <i>akan</i> sebelum <i>menurunkan</i>', 'menambahkan koma setelah <i>khawatir</i>', 'menambahkan koma sebelum <i>dan</i>'], a: 0,
  e: `<i>Akan tetapi</i> sebagai penghubung antarkalimat diikuti koma. Koma sebelum <i>dan</i> tidak diperlukan karena hanya dua unsur.` },
{ t: 'Makna kata', d: 1, w: 'pbm1', q: `Kata **mengkaji** pada kalimat (4) paling tepat diganti dengan ...`,
  o: ['menetapkan', 'menelaah', 'menolak', 'membatalkan', 'mengumumkan'], a: 1,
  e: `<i>Mengkaji</i> berarti memeriksa, menyelidiki, menelaah.` },
{ t: 'Penyuntingan', d: 3, w: 'pbm1', q: `Kalimat yang TIDAK mengandung kesalahan adalah ...`,
  o: ['kalimat (1)', 'kalimat (2)', 'kalimat (5)', 'kalimat (6)', 'kalimat (2) dan (6)'], a: 2,
  e: `(1) <i>Kementrian</i>, (2) <i>penyebab nya</i>, (6) kurang koma. Kalimat (5) sudah benar.` },

{ t: 'Tanda baca', d: 2, w: 'pbm2', q: `Perbaikan yang tepat untuk kalimat (3) adalah ...`,
  o: ['menghapus koma sebelum <i>sehingga</i>', 'mengganti <i>sehingga</i> dengan <i>karena</i>', 'menambahkan koma setelah <i>sehingga</i>', 'mengganti koma dengan titik koma', 'menambahkan kata <i>agar</i> sebelum <i>sehingga</i>'], a: 0,
  e: `Anak kalimat yang mengiringi induk kalimat tidak didahului koma. <i>Sehingga</i> di sini mengawali anak kalimat akibat.` },
{ t: 'Tanda baca', d: 2, w: 'pbm2', q: `Perbaikan yang tepat untuk kalimat (5) adalah ...`,
  o: ['Ia menuturkan, bahwa timnya membutuhkan waktu enam bulan untuk menyempurnakan alat itu.', 'Ia menuturkan bahwa timnya membutuhkan waktu enam bulan untuk menyempurnakan alat itu.', 'Ia menuturkan bahwa timnya, membutuhkan waktu enam bulan untuk menyempurnakan alat itu.', 'Ia menuturkan: bahwa timnya membutuhkan waktu enam bulan untuk menyempurnakan alat itu.', 'Ia, menuturkan bahwa timnya membutuhkan waktu enam bulan untuk menyempurnakan alat itu.'], a: 1,
  e: `Tidak ada koma sebelum atau sesudah <i>bahwa</i> karena klausa <i>bahwa</i> adalah objek kalimat.` },
{ t: 'Makna kata', d: 1, w: 'pbm2', q: `Makna kata **paten** pada kalimat (6) adalah ...`,
  o: ['hadiah lomba', 'hak eksklusif yang diberikan negara kepada penemu atas hasil penemuannya', 'izin usaha', 'sertifikat juara', 'dana penelitian'], a: 1,
  e: `Paten adalah hak eksklusif atas invensi di bidang teknologi.` },
{ t: 'Penyuntingan', d: 3, w: 'pbm2', q: `Kalimat yang TIDAK memerlukan perbaikan adalah ...`,
  o: ['kalimat (3)', 'kalimat (5)', 'kalimat (3) dan (5)', 'kalimat (4) dan (6)', 'kalimat (5) dan (6)'], a: 3,
  e: `(3) dan (5) memuat kesalahan koma. Kalimat (4) dan (6) sudah benar.` },
{ t: 'Ejaan (EYD V)', d: 3, k: 'bs', w: 'pbm2', q: `Tentukan apakah setiap pernyataan tentang teks tersebut Benar atau Salah.`,
  st: ['<i>Olimpiade Sains Nasional</i> ditulis dengan huruf kapital karena merupakan nama kegiatan resmi.', 'Kata <i>ultrasonik</i> harus ditulis miring.', 'Frasa <i>salah seorang</i> seharusnya diganti <i>salah satu orang</i>.', 'Kata <i>menuturkan</i> bersinonim dengan <i>mengatakan</i>.'],
  a: [true, false, false, true],
  e: `(2) <i>Ultrasonik</i> sudah menjadi kata bahasa Indonesia, tidak dimiringkan. (3) <i>Salah seorang</i> sudah tepat untuk orang.` },

{ t: 'Kalimat efektif', d: 2, w: 'pbm3', q: `Kalimat (2) tidak efektif karena ...`,
  o: ['tidak memiliki subjek', 'unsur-unsur perinciannya tidak sejajar bentuknya', 'mengandung kata tidak baku', 'terlalu panjang', 'tanda komanya berlebihan'], a: 1,
  e: `<i>Menerapkan</i> dan <i>menjalin</i> berbentuk verba, sedangkan <i>pengembangan</i> nomina. Perbaikan: <i>mengembangkan keterampilan komunikasi</i>.` },
{ t: 'Kalimat efektif', d: 2, w: 'pbm3', q: `Perbaikan yang tepat untuk kalimat (6) adalah ...`,
  o: ['Kampus perlu mengevaluasi mitra magang secara berkala agar tujuan program tercapai.', 'Kampus perlu mengevaluasi mitra magang secara berkala, agar supaya tujuan program tercapai.', 'Kampus perlu untuk mengevaluasi mitra magang secara berkala-kala agar tujuan program tercapai.', 'Kampus perlu mengevaluasi mitra-mitra magang secara berkala supaya agar tujuan program tercapai.', 'Bagi kampus perlu mengevaluasi mitra magang secara berkala agar tujuan program tercapai.'], a: 0,
  e: `<i>Agar supaya</i> mubazir; cukup <i>agar</i>. Pilihan E kehilangan subjek.` },
{ t: 'Makna kata', d: 1, w: 'pbm3', q: `Makna kata **antusias** pada kalimat (3) adalah ...`,
  o: ['malas', 'bersemangat', 'berpengalaman', 'pendiam', 'teliti'], a: 1,
  e: `<i>Antusias</i> berarti bergairah atau bersemangat.` },
{ t: 'Kata baku', d: 1, w: 'pbm3', q: `Penulisan kata yang BAKU adalah ...`,
  o: ['photocopy', 'foto kopi', 'fotokopi', 'potokopi', 'fotocopy'], a: 2,
  e: `Bentuk baku: <i>fotokopi</i>, dengan kata kerja <i>memfotokopi</i> seperti pada kalimat (5).` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'pbm3', q: `Hubungan kalimat (5) dengan kalimat (4) adalah ...`,
  o: ['kalimat (5) menyimpulkan kalimat (4)', 'kalimat (5) memberi contoh keluhan pada kalimat (4)', 'kalimat (5) membantah kalimat (4)', 'kalimat (5) menyatakan sebab kalimat (4)', 'kalimat (5) menyatakan syarat'], a: 1,
  e: `Memfotokopi dan membuat minuman adalah contoh tugas yang tidak relevan.` },

{ t: 'Ejaan (EYD V)', d: 3, w: 'pbm4', q: `Penulisan judul buku pada kalimat (1) yang sesuai dengan EYD adalah ...`,
  o: ['"sejarah pangan nusantara"', '"Sejarah pangan nusantara"', '*Sejarah Pangan Nusantara* (ditulis miring tanpa tanda petik)', 'SEJARAH PANGAN NUSANTARA', '"Sejarah Pangan nusantara"'], a: 2,
  e: `Judul buku yang dikutip dalam kalimat ditulis dengan huruf miring, dan setiap kata diawali huruf kapital (kecuali kata tugas).` },
{ t: 'Tanda baca', d: 2, w: 'pbm4', q: `Perbaikan yang tepat untuk kalimat (4) adalah ...`,
  o: ['menghapus koma setelah <i>mengatakan</i>', 'meletakkan tanda titik sebelum tanda petik penutup', 'mengganti tanda petik dengan tanda kurung', 'menulis <i>pangan</i> dengan huruf kecil', 'menambahkan titik dua setelah <i>mengatakan</i>'], a: 1,
  e: `Tanda titik penutup kalimat langsung diletakkan di dalam tanda petik: <i>"... sebuah bangsa."</i>` },
{ t: 'Tanda baca', d: 2, w: 'pbm4', q: `Perbaikan yang tepat untuk kalimat (5) adalah ...`,
  o: ['menambahkan koma sebelum <i>dan</i>', 'menghapus kata <i>oleh</i>', 'mengganti koma dengan titik koma', 'menambahkan titik dua setelah <i>oleh</i>', 'menulis <i>budayawan</i> dengan kapital'], a: 0,
  e: `Pada perincian tiga unsur, koma juga dipakai sebelum <i>dan</i>: <i>sejarawan, budayawan, dan mahasiswa</i>.` },
{ t: 'Penyuntingan', d: 3, w: 'pbm4', q: `Kalimat yang TIDAK memerlukan perbaikan adalah ...`,
  o: ['kalimat (1)', 'kalimat (4)', 'kalimat (5)', 'kalimat (6)', 'kalimat (4) dan (5)'], a: 3,
  e: `(1) salah penulisan judul, (4) salah letak titik, (5) kurang koma. Kalimat (6) sudah benar.` },
{ t: 'Makna kata', d: 1, w: 'pbm4', q: `Kata **luring** pada kalimat (6) merupakan singkatan dari ...`,
  o: ['lurus daring', 'luar jaringan', 'lingkungan ruang', 'langsung ruang', 'luar ruangan'], a: 1,
  e: `<i>Luring</i> = luar jaringan, lawan dari <i>daring</i> (dalam jaringan).` }
];
}
{
const KD5 = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const PQ4 = ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas'];
T.Q.PK = [
{ t: 'Eksponen & logaritma', d: 3, q: `Jika $2^a=3$ dan $3^b=4$, maka nilai $ab$ adalah ...`,
  o: ['1', '$\\frac32$', '2', '3', '4'], a: 2,
  e: `$a=\\,{}^2\\log3$, $b=\\,{}^3\\log4$. $ab=\\,{}^2\\log3\\cdot\\,{}^3\\log4=\\,{}^2\\log4=2$.` },
{ t: 'Logaritma', d: 3, k: 'is', q: `Nilai $x$ yang memenuhi $\\,{}^2\\log(x+2)+\\,{}^2\\log(x-2)=5$ adalah ...`,
  a: 6,
  e: `$\\,{}^2\\log(x^2-4)=5\\Rightarrow x^2-4=32\\Rightarrow x=\\pm6$. Syarat $x>2$, jadi $x=6$.` },
{ t: 'Bentuk akar', d: 3, q: `Bentuk sederhana $\\sqrt{7+2\\sqrt{10}}$ adalah ...`,
  o: ['$\\sqrt7+\\sqrt{10}$', '$\\sqrt5+\\sqrt2$', '$\\sqrt5-\\sqrt2$', '$2\\sqrt5+1$', '$\\sqrt{17}$'], a: 1,
  e: `$\\sqrt{a+b+2\\sqrt{ab}}=\\sqrt a+\\sqrt b$ dengan $a+b=7$, $ab=10$: $a=5$, $b=2$.` },
{ t: 'SPLDV', d: 2, q: `Harga 3 apel dan 2 jeruk Rp16.000, sedangkan 2 apel dan 3 jeruk Rp14.000. Harga 1 apel dan 4 jeruk adalah ...`,
  o: ['Rp10.000', 'Rp11.000', 'Rp12.000', 'Rp13.000', 'Rp14.000'], a: 2,
  e: `Jumlah: $5(a+j)=30.000$, $a+j=6.000$. Selisih: $a-j=2.000$. $a=4.000$, $j=2.000$. $4.000+8.000=12.000$.` },
{ t: 'Persamaan kuadrat', d: 3, q: `Akar-akar persamaan $x^2-6x+k=0$ adalah $\\alpha$ dan $\\beta$. Jika $\\alpha^2+\\beta^2=20$, nilai $k$ adalah ...`,
  o: ['4', '6', '8', '10', '16'], a: 2,
  e: `$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=36-2k=20\\Rightarrow k=8$.` },
{ t: 'Pertidaksamaan', d: 3, q: `Himpunan penyelesaian $|x-1|>2x$ adalah ...`,
  o: ['$x<\\frac13$', '$x>\\frac13$', '$x<-1$', '$-1<x<\\frac13$', '$x<-1$ atau $x>\\frac13$'], a: 0,
  e: `Untuk $x\\ge1$: $x-1>2x\\Rightarrow x<-1$, tidak memenuhi. Untuk $x<1$: $1-x>2x\\Rightarrow x<\\frac13$. Jadi $x<\\frac13$.` },
{ t: 'Fungsi kuadrat', d: 2, q: `Grafik fungsi kuadrat melalui titik $(0,3)$, $(1,0)$, dan $(3,0)$. Nilai minimum fungsi tersebut adalah ...`,
  o: ['$-3$', '$-2$', '$-1$', '0', '1'], a: 2,
  e: `$f(x)=a(x-1)(x-3)$, $f(0)=3a=3$, $a=1$. Minimum di $x=2$: $f(2)=(1)(-1)=-1$.` },
{ t: 'Fungsi linear', d: 2, q: `Diketahui $f(x)=ax+b$ dengan $f(1)=5$ dan $f(3)=11$. Nilai $f(f(1))$ adalah ...`,
  o: ['11', '14', '17', '20', '23'], a: 2,
  e: `$2a=6$, $a=3$, $b=2$. $f(f(1))=f(5)=17$.` },
{ t: 'Fungsi invers', d: 2, q: `Jika $f(x)=2^{x-1}$, maka $f^{-1}(8)=$ ...`,
  o: ['2', '3', '4', '7', '9'], a: 2,
  e: `$2^{x-1}=8=2^3\\Rightarrow x=4$.` },
{ t: 'Barisan', d: 3, q: `Jumlah $n$ suku pertama suatu deret adalah $S_n=n^2+2n$. Suku ke-5 deret tersebut adalah ...`,
  o: ['9', '11', '13', '24', '35'], a: 1,
  e: `$U_5=S_5-S_4=35-24=11$.` },
{ t: 'Deret tak hingga', d: 3, q: `Diketahui deret $8+4+2+1+\\dots$. Jumlah semua suku pada urutan genap ($4+1+\\frac14+\\dots$) adalah ...`,
  o: ['$\\frac{16}3$', '$\\frac{32}3$', '8', '16', '5'], a: 0,
  e: `Suku urutan genap membentuk deret geometri dengan $a=4$ dan $r=\\frac14$. Jumlah $\\dfrac4{1-\\frac14}=\\dfrac{16}3$.` },
{ t: 'Geometri analitik', d: 2, q: `Jarak titik $(3,4)$ ke garis $3x+4y-5=0$ adalah ...`,
  o: ['2', '3', '4', '5', '6'], a: 2,
  e: `$\\dfrac{|9+16-5|}{\\sqrt{9+16}}=\\dfrac{20}5=4$.` },
{ t: 'Geometri', d: 2, q: `Luas segitiga dengan titik sudut $(0,0)$, $(4,0)$, dan $(1,3)$ adalah ...`,
  o: ['4', '5', '6', '8', '12'], a: 2,
  e: `Alas 4 (pada sumbu $x$), tinggi 3. Luas $\\frac12\\cdot4\\cdot3=6$.` },
{ t: 'Statistika', d: 3, q: `Rata-rata enam data adalah 12. Setelah ditambah dua data, yaitu $x$ dan $2x$, rata-ratanya menjadi 15. Nilai $x$ adalah ...`,
  o: ['12', '14', '16', '18', '24'], a: 2,
  e: `$72+3x=8\\times15=120\\Rightarrow x=16$.` },
{ t: 'Peluang', d: 2, q: `Sebuah bilangan dipilih acak dari 1 sampai 20. Peluang terpilih bilangan kelipatan 3 atau kelipatan 5 adalah ...`,
  o: ['$\\frac{2}{5}$', '$\\frac{9}{20}$', '$\\frac12$', '$\\frac{11}{20}$', '$\\frac{1}{20}$'], a: 1,
  e: `Kelipatan 3: 6, kelipatan 5: 4, keduanya (15): 1. $6+4-1=9$, peluang $\\frac9{20}$.` },
{ t: 'Kaidah pencacahan', d: 3, q: `Banyak diagonal pada segi-10 beraturan adalah ...`,
  o: ['20', '30', '35', '40', '45'], a: 2,
  e: `$C(10,2)-10=45-10=35$, atau $\\dfrac{n(n-3)}2=\\dfrac{10\\cdot7}2=35$.` },
{ t: 'Perbandingan kuantitatif', d: 2, q: `$x>1$.
P = $x^3$
Q = $x^2$
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 0,
  e: `$P-Q=x^2(x-1)>0$ untuk $x>1$.` },
{ t: 'Perbandingan kuantitatif', d: 3, q: `P = rata-rata bilangan bulat dari 1 sampai 99
Q = median bilangan bulat dari 1 sampai 99
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 2,
  e: `Data simetris: rata-rata $\\frac{1+99}2=50$ dan median (data ke-50) $=50$.` },
{ t: 'Kecukupan data', d: 3, q: `Berapakah nilai $x$?
(1) $x^2-5x+6=0$
(2) $x$ adalah bilangan prima ganjil.`,
  o: KD5, a: 2,
  e: `(1) $x=2$ atau $x=3$. (2) banyak kemungkinan. Bersama: $x=3$.` },
{ t: 'Barisan aritmetika', d: 3, k: 'bs', q: `Suatu barisan aritmetika memiliki suku pertama 20 dan beda $-3$. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Suku ke-7 adalah 2.', 'Suku negatif pertama adalah suku ke-8.', 'Jumlah $n$ suku pertama mencapai nilai terbesar saat $n=7$.', 'Jumlah 14 suku pertama bernilai negatif.'],
  a: [true, true, true, false],
  e: `$U_n=23-3n$. $U_7=2$, $U_8=-1$. Jumlah terbesar dicapai saat semua suku positif dijumlahkan ($n=7$, $S_7=77$). $S_{14}=7(40-39)=7>0$.` }
];
}
{
T.W.lbi1 = { judul: 'Ketika Antibiotik Tak Lagi Ampuh', teks: `Antibiotik pernah dijuluki obat ajaib. Infeksi yang dahulu mematikan, seperti radang paru-paru akibat bakteri, menjadi mudah disembuhkan. Namun, keampuhan itu kini terancam oleh resistansi antimikroba: kemampuan bakteri bertahan dari obat yang semestinya membunuhnya.
Resistansi muncul melalui seleksi alam. Dalam satu populasi bakteri, selalu ada sebagian kecil yang secara kebetulan memiliki mutasi yang membuatnya lebih tahan. Ketika antibiotik digunakan, bakteri yang rentan mati, sedangkan yang tahan bertahan dan berkembang biak. Penggunaan antibiotik yang tidak tepat, misalnya untuk flu yang disebabkan virus atau berhenti minum obat sebelum waktunya, mempercepat proses ini.
Masalahnya diperparah oleh lambatnya penemuan antibiotik baru. Pengembangan obat memerlukan biaya besar, sementara antibiotik baru justru dianjurkan dipakai sehemat mungkin agar tidak cepat kehilangan khasiat. Bagi perusahaan farmasi, kondisi ini kurang menguntungkan. Karena itu, sejumlah ahli mengusulkan skema pendanaan publik untuk riset antibiotik, layaknya pendanaan pemadam kebakaran: dibayar untuk selalu siap, bukan berdasarkan seberapa sering dipakai.` };
T.W.lbi2 = { judul: 'Mobil Listrik Bukan Jawaban Tunggal', teks: `Insentif pajak untuk mobil listrik sering dipromosikan sebagai jalan pintas menuju udara bersih. Saya tidak menolak mobil listrik, tetapi kita perlu jujur tentang batasannya.
Pertama, sebagian besar listrik di negeri ini masih dihasilkan pembangkit batu bara. Emisi memang berpindah dari knalpot di jalan ke cerobong pembangkit, tetapi tidak hilang. Kedua, mobil listrik tetap mobil: ia memakan ruang jalan yang sama dan tetap terjebak dalam kemacetan yang sama. Ketiga, insentif itu sebagian besar dinikmati kelas menengah atas yang mampu membeli mobil baru.
Anggaran yang sama akan lebih bermanfaat bila dialihkan untuk memperbanyak bus listrik dan memperbaiki trotoar. Satu bus mengangkut puluhan orang, dan trotoar yang layak membuat perjalanan jarak pendek bisa ditempuh tanpa kendaraan sama sekali. Elektrifikasi kendaraan pribadi boleh berjalan, tetapi jangan sampai menjadi alasan untuk menunda pembenahan transportasi umum.` };
T.W.lbi3 = { judul: 'Pemakaian Air Rumah Tangga', teks: `Rata-rata pemakaian air rumah tangga di Kota M (liter per orang per hari) menurut keperluan:
| Keperluan | 2019 | 2024 |
|---|---|---|
| Mandi | 60 | 50 |
| Toilet | 40 | 30 |
| Mencuci pakaian | 25 | 25 |
| Memasak dan minum | 10 | 10 |
| Lain-lain (menyiram, mencuci kendaraan) | 15 | 20 |
| **Total** | **150** | **135** |
Sejak 2020, pemerintah kota membagikan kepala pancuran hemat air dan mewajibkan kloset hemat air pada bangunan baru. Jumlah penduduk kota naik dari 800.000 menjadi 900.000 orang pada periode yang sama.` };
T.W.lbi4 = { judul: 'Warung Pak Darto', teks: `Warung kopi Pak Darto tidak pernah memasang papan nama. Orang mengenalnya dari bau kopi tubruk dan suara radio tua yang memutar lagu keroncong setiap sore. Di bangku kayunya, tukang becak duduk bersebelahan dengan pegawai bank, dan mahasiswa berdebat dengan pensiunan guru.
Ketika kafe-kafe baru bermunculan di ujung jalan, dengan lampu gantung dan menu berbahasa Inggris, anak Pak Darto menyarankan agar warung direnovasi. "Pasang wifi, Pak. Ganti radio itu," katanya. Pak Darto hanya tersenyum, menuang kopi ke gelas belimbing, dan berkata, "Orang datang ke sini bukan untuk wifi."
Bulan lalu, radio tua itu rusak. Selama seminggu warung terasa asing. Pelanggan tetap datang, tetapi percakapan terasa kaku, seperti orang yang lupa lirik lagu yang biasa dinyanyikan. Pada hari kedelapan, seorang mahasiswa yang biasa duduk di pojok datang membawa radio bekas yang ia beli di pasar loak. "Lagunya kurang lengkap tanpa ini, Pak," katanya.` };
T.W.lbi5 = { judul: 'Jalur Rempah', teks: `Jauh sebelum kapal-kapal Eropa tiba, perairan Nusantara sudah menjadi simpul perdagangan dunia. Cengkih dari Maluku dan pala dari Banda diperdagangkan hingga ke India, Tiongkok, Timur Tengah, dan akhirnya Eropa. Jaringan pelayaran dan perdagangan ini kini dikenal sebagai Jalur Rempah.
Jalur Rempah bukan sekadar lalu lintas barang. Bersama kapal dagang, berpindah pula bahasa, agama, teknologi, dan seni. Bahasa Melayu berkembang menjadi bahasa pergaulan di pelabuhan-pelabuhan karena dibutuhkan para pedagang dari berbagai bangsa untuk berkomunikasi. Kota-kota pelabuhan tumbuh menjadi tempat bertemunya beragam budaya.
Namun, kekayaan rempah juga membawa petaka. Persaingan memperebutkan monopoli memicu kekerasan dan penjajahan, yang dampaknya dirasakan masyarakat penghasil rempah selama berabad-abad. Upaya mengangkat kembali sejarah Jalur Rempah hari ini, karena itu, perlu menampilkan kedua sisi tersebut: kejayaan pertukaran budaya sekaligus luka yang ditinggalkannya.` };
T.W.lbi6 = { judul: 'Sekolah Lima Hari atau Enam Hari?', teks: `**Teks A**
Sekolah lima hari memberi siswa dua hari penuh bersama keluarga. Waktu ini penting untuk istirahat, kegiatan minat, dan kebersamaan. Guru pun memiliki waktu lebih untuk menyiapkan pembelajaran. Jam belajar yang lebih panjang per hari memang melelahkan, tetapi dapat diatasi dengan jeda istirahat yang cukup dan kegiatan yang bervariasi.
**Teks B**
Bagi banyak siswa di daerah, sekolah lima hari justru menyulitkan. Pulang sore berarti tiba di rumah menjelang malam karena jarak sekolah yang jauh dan angkutan yang terbatas. Sebagian siswa juga membantu orang tua bekerja sepulang sekolah. Kebijakan hari sekolah sebaiknya diserahkan kepada sekolah dan daerah sesuai kondisi setempat, bukan diseragamkan secara nasional.` };
T.Q.LBI = [
{ t: 'Gagasan utama', d: 2, w: 'lbi1', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Antibiotik adalah obat ajaib yang menyembuhkan semua penyakit.', 'Resistansi antimikroba mengancam keampuhan antibiotik, diperparah lambatnya penemuan obat baru, sehingga diperlukan skema pendanaan berbeda.', 'Perusahaan farmasi tidak peduli kesehatan.', 'Flu disebabkan oleh bakteri.', 'Pemadam kebakaran perlu dana lebih besar.'], a: 1,
  e: `Teks membahas ancaman resistansi, penyebabnya, kendala penemuan obat baru, dan usulan pendanaan publik.` },
{ t: 'Informasi tersurat', d: 2, w: 'lbi1', q: `Berdasarkan teks, penggunaan antibiotik yang mempercepat resistansi adalah ...`,
  o: ['meminum antibiotik sampai habis sesuai resep', 'memakai antibiotik untuk flu yang disebabkan virus', 'memakai antibiotik untuk radang paru-paru akibat bakteri', 'menyimpan antibiotik di tempat sejuk', 'berkonsultasi dengan dokter'], a: 1,
  e: `Paragraf kedua menyebut penggunaan untuk flu akibat virus dan berhenti sebelum waktunya.` },
{ t: 'Informasi tersirat', d: 3, w: 'lbi1', q: `Mengapa kondisi pasar antibiotik baru "kurang menguntungkan" bagi perusahaan farmasi?`,
  o: ['Antibiotik baru tidak dapat dipatenkan.', 'Biaya pengembangan tinggi, sedangkan obatnya dianjurkan dipakai sesedikit mungkin sehingga penjualannya rendah.', 'Antibiotik baru tidak ampuh.', 'Pemerintah melarang penjualan antibiotik.', 'Bakteri tidak lagi menyebabkan penyakit.'], a: 1,
  e: `Biaya besar bertemu penjualan yang sengaja dibatasi demi menjaga khasiat.` },
{ t: 'Analogi', d: 3, w: 'lbi1', q: `Perbandingan dengan pemadam kebakaran pada paragraf ketiga dimaksudkan untuk menjelaskan bahwa ...`,
  o: ['antibiotik dapat memadamkan api', 'riset antibiotik sebaiknya didanai karena kesiapannya, bukan karena banyaknya obat yang terjual', 'perusahaan farmasi harus menjadi lembaga negara', 'antibiotik hanya dipakai dalam keadaan darurat kebakaran', 'pemadam kebakaran jarang dipakai'], a: 1,
  e: `Pemadam kebakaran dibayar untuk selalu siap, bukan per kejadian. Analogi itu menjelaskan model pendanaan yang tidak bergantung volume penjualan.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi1', q: `Tentukan apakah setiap pernyataan berikut DAPAT disimpulkan dari teks (Benar) atau TIDAK (Salah).`,
  st: ['Antibiotik menyebabkan bakteri bermutasi menjadi tahan.', 'Bakteri yang tahan antibiotik sudah ada dalam populasi sebelum antibiotik digunakan.', 'Penggunaan antibiotik memberi keuntungan bertahan hidup bagi bakteri yang tahan.', 'Teks menganjurkan penghentian penggunaan antibiotik.'],
  a: [false, true, true, false],
  e: `(1) Teks menyebut mutasi terjadi "secara kebetulan", antibiotik hanya menyeleksi. (2) "Selalu ada sebagian kecil" yang tahan. (3) Yang rentan mati, yang tahan berkembang biak. (4) Teks menganjurkan penggunaan tepat dan riset, bukan penghentian.` },

{ t: 'Sikap penulis', d: 2, w: 'lbi2', q: `Sikap penulis terhadap mobil listrik adalah ...`,
  o: ['menolak sepenuhnya', 'menerima, tetapi menilai insentifnya tidak boleh menggeser prioritas transportasi umum', 'mendukung tanpa syarat', 'tidak peduli', 'menganggapnya penyebab utama polusi'], a: 1,
  e: `"Saya tidak menolak mobil listrik" dan "elektrifikasi ... boleh berjalan, tetapi jangan ... menunda pembenahan transportasi umum".` },
{ t: 'Struktur argumen', d: 2, w: 'lbi2', q: `Argumen kedua penulis pada paragraf kedua menekankan bahwa mobil listrik ...`,
  o: ['lebih mahal daripada mobil biasa', 'tidak mengurangi masalah kemacetan dan penggunaan ruang jalan', 'menghasilkan emisi di knalpot', 'hanya dibeli orang miskin', 'tidak bisa diisi daya di rumah'], a: 1,
  e: `"Mobil listrik tetap mobil: ia memakan ruang jalan yang sama dan tetap terjebak dalam kemacetan yang sama."` },
{ t: 'Melemahkan argumen', d: 3, w: 'lbi2', q: `Informasi yang paling MELEMAHKAN argumen pertama penulis adalah ...`,
  o: ['Harga mobil listrik terus turun.', 'Pemerintah menargetkan porsi pembangkit energi terbarukan melampaui batu bara dalam lima tahun ke depan.', 'Mobil listrik lebih senyap.', 'Banyak orang menyukai desain mobil listrik.', 'Bus listrik lebih mahal daripada bus diesel.'], a: 1,
  e: `Argumen pertama: listrik masih dari batu bara sehingga emisi hanya berpindah. Jika pembangkit beralih ke energi terbarukan, argumen ini melemah.` },
{ t: 'Informasi tersirat', d: 3, w: 'lbi2', q: `Argumen ketiga penulis menyiratkan bahwa insentif mobil listrik ...`,
  o: ['tidak adil karena manfaatnya lebih banyak dinikmati kelompok mampu', 'terlalu kecil nilainya', 'harus diberikan kepada pembangkit listrik', 'meningkatkan kemacetan', 'sudah dihapus'], a: 0,
  e: `Insentif dinikmati kelas menengah atas yang mampu membeli mobil baru, menyiratkan masalah keadilan distribusi.` },
{ t: 'Tujuan penulis', d: 2, w: 'lbi2', q: `Tujuan utama penulis adalah ...`,
  o: ['menjelaskan cara kerja baterai mobil listrik', 'meyakinkan pembaca agar anggaran diprioritaskan untuk transportasi umum dan pejalan kaki', 'mempromosikan merek mobil tertentu', 'menceritakan pengalaman mengendarai mobil listrik', 'mengkritik kelas menengah'], a: 1,
  e: `Paragraf terakhir berisi usulan pengalihan anggaran ke bus listrik dan trotoar.` },

{ t: 'Membaca data', d: 1, w: 'lbi3', q: `Keperluan yang mengalami penurunan pemakaian air terbesar dari 2019 ke 2024 adalah ...`,
  o: ['mandi', 'toilet', 'mandi dan toilet (sama besar)', 'mencuci pakaian', 'lain-lain'], a: 2,
  e: `Mandi turun 10 L dan toilet turun 10 L, sama besar.` },
{ t: 'Membaca data', d: 2, w: 'lbi3', q: `Persentase penurunan total pemakaian air per orang dari 2019 ke 2024 adalah ...`,
  o: ['5%', '10%', '15%', '20%', '25%'], a: 1,
  e: `$\\dfrac{150-135}{150}=10\\%$.` },
{ t: 'Membaca data', d: 3, w: 'lbi3', q: `Total pemakaian air rumah tangga seluruh kota per hari pada 2024 dibandingkan 2019 ...`,
  o: ['turun 10%', 'turun 1,25%', 'naik sekitar 1,25%', 'naik 12,5%', 'tidak berubah'], a: 2,
  e: `2019: $800.000\\times150=120$ juta L. 2024: $900.000\\times135=121{,}5$ juta L. Naik $\\frac{1{,}5}{120}=1{,}25\\%$. Pemakaian per orang turun, tetapi total naik karena penduduk bertambah.` },
{ t: 'Memperkuat argumen', d: 3, w: 'lbi3', q: `Pemerintah kota mengklaim program kepala pancuran dan kloset hemat air berhasil. Data dalam teks yang paling sejalan dengan klaim tersebut adalah ...`,
  o: ['pemakaian untuk memasak tetap', 'penurunan pemakaian terjadi tepat pada keperluan mandi dan toilet', 'pemakaian lain-lain naik', 'jumlah penduduk naik', 'pemakaian untuk mencuci pakaian tetap'], a: 1,
  e: `Program menyasar pancuran (mandi) dan kloset (toilet), dan justru dua keperluan itu yang turun.` },
{ t: 'Membaca data', d: 3, k: 'bs', w: 'lbi3', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan teks.`,
  st: ['Pada 2024, mandi menyumbang lebih dari sepertiga pemakaian air per orang.', 'Pemakaian untuk keperluan lain-lain naik sepertiga.', 'Semua jenis keperluan mengalami penurunan pemakaian air.', 'Penghematan dari mandi dan toilet lebih besar daripada total penurunan pemakaian per orang.'],
  a: [true, true, false, true],
  e: `(1) $50:135\\approx37\\%$. (2) 15 ke 20 naik $\\frac5{15}$. (3) Lain-lain naik; mencuci dan memasak tetap. (4) Hemat 20 L, total turun 15 L karena lain-lain naik 5 L.` },

{ t: 'Teks sastra', d: 2, w: 'lbi4', q: `Penggambaran pelanggan warung pada paragraf pertama menunjukkan bahwa warung Pak Darto ...`,
  o: ['hanya untuk orang kaya', 'menjadi tempat berbaur orang dari berbagai latar belakang', 'sepi pengunjung', 'khusus untuk mahasiswa', 'menjual makanan mahal'], a: 1,
  e: `Tukang becak, pegawai bank, mahasiswa, dan pensiunan guru duduk bersama.` },
{ t: 'Teks sastra', d: 3, w: 'lbi4', q: `Ucapan Pak Darto "Orang datang ke sini bukan untuk wifi" menyiratkan bahwa ...`,
  o: ['Pak Darto tidak mampu membayar wifi', 'nilai warung terletak pada suasana dan kebersamaan, bukan fasilitas modern', 'pelanggan membenci teknologi', 'kafe di ujung jalan akan tutup', 'anaknya tidak menyukai kopi'], a: 1,
  e: `Pak Darto meyakini daya tarik warungnya adalah suasana dan interaksi, yang tergambar pada paragraf pertama.` },
{ t: 'Majas', d: 2, w: 'lbi4', q: `Frasa "seperti orang yang lupa lirik lagu yang biasa dinyanyikan" menggambarkan ...`,
  o: ['pelanggan yang bernyanyi', 'suasana percakapan yang canggung karena kehilangan sesuatu yang biasa menjadi bagian dari kebersamaan', 'radio yang memutar lagu baru', 'mahasiswa yang lupa pelajaran', 'Pak Darto yang sakit'], a: 1,
  e: `Simile itu menggambarkan kekakuan percakapan setelah radio, pengiring kebiasaan sehari-hari, hilang.` },
{ t: 'Teks sastra', d: 3, w: 'lbi4', q: `Tindakan mahasiswa pada akhir cerita menunjukkan bahwa ...`,
  o: ['mahasiswa itu ingin menjual radio', 'pelanggan ikut merasa memiliki warung dan menjaga suasananya', 'Pak Darto meminta pelanggan membelikan radio', 'radio baru lebih bagus', 'mahasiswa itu ingin warung direnovasi'], a: 1,
  e: `Ia membeli radio atas inisiatif sendiri karena "lagunya kurang lengkap tanpa ini", tanda rasa memiliki.` },
{ t: 'Amanat', d: 2, w: 'lbi4', q: `Amanat yang paling tepat dari cerita adalah ...`,
  o: ['Ikutilah selalu perkembangan zaman.', 'Hal-hal sederhana yang dijaga bersama dapat menjadi perekat sebuah komunitas.', 'Jangan membeli barang di pasar loak.', 'Kafe modern lebih baik daripada warung.', 'Anak harus menuruti nasihat orang tua.'], a: 1,
  e: `Radio tua dan suasana warung menjadi perekat yang dijaga bersama oleh pelanggan.` },

{ t: 'Gagasan utama', d: 2, w: 'lbi5', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Kapal Eropa pertama kali menemukan rempah Nusantara.', 'Jalur Rempah membawa pertukaran budaya sekaligus penderitaan, sehingga keduanya perlu ditampilkan.', 'Bahasa Melayu berasal dari Eropa.', 'Cengkih hanya diperdagangkan di Maluku.', 'Rempah tidak lagi bernilai.'], a: 1,
  e: `Teks menguraikan kejayaan pertukaran (P1–P2) dan petaka (P3), lalu menyimpulkan keduanya perlu ditampilkan.` },
{ t: 'Informasi tersurat', d: 1, w: 'lbi5', q: `Menurut teks, bahasa Melayu menjadi bahasa pergaulan di pelabuhan karena ...`,
  o: ['diwajibkan oleh penjajah', 'dibutuhkan pedagang dari berbagai bangsa untuk berkomunikasi', 'paling mudah ditulis', 'dipakai di Eropa', 'diajarkan di sekolah'], a: 1,
  e: `Paragraf kedua menyebut alasan itu secara langsung.` },
{ t: 'Informasi tersirat', d: 2, w: 'lbi5', q: `Kalimat pertama teks menyiratkan bahwa ...`,
  o: ['perdagangan rempah sudah berlangsung sebelum kedatangan bangsa Eropa', 'bangsa Eropa memulai perdagangan rempah', 'Nusantara tidak memiliki kapal', 'rempah hanya dijual ke Eropa', 'perdagangan rempah dimulai abad ke-20'], a: 0,
  e: `"Jauh sebelum kapal-kapal Eropa tiba, perairan Nusantara sudah menjadi simpul perdagangan."` },
{ t: 'Hubungan antarparagraf', d: 2, w: 'lbi5', q: `Hubungan paragraf ketiga dengan dua paragraf sebelumnya adalah ...`,
  o: ['memberi contoh tambahan kejayaan', 'menyajikan sisi gelap yang melengkapi gambaran positif sebelumnya', 'mengulang informasi paragraf pertama', 'membantah bahwa rempah pernah diperdagangkan', 'menjelaskan asal-usul bahasa Melayu'], a: 1,
  e: `<i>Namun</i> mengawali uraian petaka (monopoli, kekerasan, penjajahan) sebagai sisi lain.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'lbi5', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Pala berasal dari Banda.', 'Jalur Rempah hanya memindahkan barang dagangan.', 'Persaingan monopoli rempah berkaitan dengan munculnya penjajahan.', 'Penulis menyarankan agar sejarah Jalur Rempah ditampilkan hanya dari sisi kejayaannya.'],
  a: [true, false, true, false],
  e: `(2) Teks menyebut bahasa, agama, teknologi, dan seni ikut berpindah. (4) Penulis meminta kedua sisi ditampilkan.` },

{ t: 'Membandingkan teks', d: 2, w: 'lbi6', q: `Perbedaan pokok pandangan Teks A dan Teks B adalah ...`,
  o: ['Teks A menolak sekolah lima hari, Teks B mendukungnya.', 'Teks A mendukung sekolah lima hari, Teks B menilai kebijakan sebaiknya disesuaikan dengan kondisi daerah.', 'Keduanya menolak sekolah lima hari.', 'Keduanya mendukung sekolah enam hari.', 'Teks A membahas guru, Teks B membahas orang tua.'], a: 1,
  e: `A menekankan manfaat dua hari libur; B menyoroti kesulitan siswa di daerah dan meminta kebijakan tidak diseragamkan.` },
{ t: 'Membandingkan teks', d: 3, w: 'lbi6', q: `Kedua teks sama-sama mengakui bahwa ...`,
  o: ['sekolah lima hari membuat jam belajar per hari lebih panjang', 'siswa di daerah tidak perlu sekolah', 'guru tidak membutuhkan waktu persiapan', 'kebijakan harus seragam', 'angkutan di daerah memadai'], a: 0,
  e: `Teks A menyebut jam belajar lebih panjang per hari; Teks B menyebut siswa pulang sore. Keduanya mengakui hari sekolah menjadi lebih panjang.` },
{ t: 'Melemahkan argumen', d: 3, w: 'lbi6', q: `Pernyataan dalam Teks B yang paling langsung menanggapi solusi yang ditawarkan Teks A adalah ...`,
  o: ['Sebagian siswa membantu orang tua bekerja sepulang sekolah.', 'Pulang sore membuat siswa tiba menjelang malam karena jarak jauh dan angkutan terbatas.', 'Kebijakan diserahkan kepada sekolah.', 'Sekolah lima hari menyulitkan banyak siswa.', 'Kebijakan tidak boleh diseragamkan.'], a: 1,
  e: `Solusi Teks A (jeda istirahat, kegiatan bervariasi) hanya mengatasi rasa lelah di sekolah, tidak mengatasi masalah perjalanan pulang yang disebut Teks B.` },
{ t: 'Informasi tersirat', d: 2, w: 'lbi6', q: `Kelompok siswa yang paling diperhatikan Teks B adalah ...`,
  o: ['siswa di kota besar', 'siswa di daerah dengan jarak sekolah jauh dan angkutan terbatas', 'siswa berprestasi', 'siswa sekolah swasta', 'siswa yang tinggal di asrama'], a: 1,
  e: `Teks B menyebut "banyak siswa di daerah" dengan kendala jarak dan angkutan.` },
{ t: 'Membandingkan teks', d: 3, k: 'bs', w: 'lbi6', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan isi teks (Benar) atau TIDAK (Salah).`,
  st: ['Teks A menyebut manfaat sekolah lima hari bagi guru.', 'Teks B menolak sekolah lima hari di semua tempat.', 'Teks B mempertimbangkan peran ekonomi siswa dalam keluarga.', 'Teks A menganggap jam belajar panjang tidak melelahkan sama sekali.'],
  a: [true, false, true, false],
  e: `(1) Guru punya waktu lebih untuk persiapan. (2) Teks B meminta kebijakan disesuaikan daerah, bukan menolak di semua tempat. (3) Siswa membantu orang tua bekerja. (4) Teks A mengakui "memang melelahkan".` }
];
}
{
T.W.lbe1 = { judul: 'The Mystery of Sleep in Animals', teks: `Every animal studied so far, from fruit flies to whales, shows some form of sleep. This is puzzling, because sleep is dangerous: a sleeping animal cannot watch for predators or search for food. That evolution has preserved sleep despite these risks suggests it performs functions too important to give up.
Animals have developed remarkable ways to reduce the risks. Dolphins and some birds can sleep with one half of the brain at a time, keeping one eye open to watch their surroundings. Frigatebirds, which fly over the ocean for weeks without landing, take short naps of a few seconds while gliding. Giraffes, vulnerable on the open savanna, sleep for less than two hours a day, often in brief periods.
Scientists have proposed several functions of sleep, such as saving energy, repairing cells, and strengthening memories. Recent research on mice found that during sleep, the space between brain cells expands, allowing fluid to wash away waste products more effectively. No single theory, however, explains all the variation in how animals sleep, and many researchers now believe sleep serves multiple purposes at once.` };
T.W.lbe2 = { judul: 'Should Museums Return Cultural Objects?', teks: `Many of the world's largest museums display objects that were taken from other countries during periods of colonial rule. In recent years, governments and communities have increasingly requested the return of these items, arguing that they were acquired unfairly and hold deep cultural or religious meaning.
Some museums have responded positively. In 2023, for example, the Netherlands returned hundreds of objects to Indonesia and Sri Lanka after an independent committee found that they had been taken without consent. Supporters say such returns help repair historical injustices and allow communities to reconnect with their heritage.
Opponents raise practical concerns. They argue that major museums attract millions of visitors and can provide expert conservation, and that returning objects might set a precedent leading to the emptying of collections. Yet critics of this view point out that it assumes museums in the countries of origin are less capable, an assumption that is increasingly **untenable** as those institutions develop their own expertise.` };
T.W.lbe3 = { judul: 'Email: Volunteer Program', teks: `Subject: Beach Clean-Up Volunteers Needed – Saturday, 14 September
Dear Students,
The Environmental Club is organizing a beach clean-up at Pasir Putih Beach on Saturday, 14 September, from 6:30 to 10:00 a.m. Last year, 85 volunteers collected over 400 kilograms of waste, most of it plastic bottles and food packaging.
Transportation will be provided. Buses will leave the main campus gate at 5:45 a.m. sharp and return by 11:00 a.m. Volunteers should wear comfortable clothes and closed shoes, and bring a reusable water bottle; gloves and bags will be supplied.
Students who join will receive a certificate and four community service hours. Registration closes on Wednesday, 11 September, or when 120 places are filled, whichever comes first. Please register through the link on the club's website.
Best regards,
Nadia Putri
Coordinator, Environmental Club` };
T.W.lbe4 = { judul: 'Text 1 and Text 2: Social Media and Teenagers', teks: `**Text 1**
A large study of 10,000 teenagers found that those who spent more than three hours a day on social media were twice as likely to report symptoms of anxiety and depression. Researchers argue that constant comparison with others and exposure to online harassment are likely causes. They recommend strict time limits for young users.
**Text 2**
Studies linking social media to poor mental health often show only correlation. It is possible that teenagers who already feel anxious spend more time online seeking support or distraction. Moreover, the average effect sizes in many studies are small, comparable to the effect of eating potatoes regularly on well-being. Rather than focusing only on screen time, we should ask what teenagers do online and with whom.` };
T.Q.LBE = [
{ t: 'Main idea', d: 2, w: 'lbe1', q: `What is the main idea of the passage?`,
  o: ['Sleep is dangerous and should be avoided by animals.', 'Sleep is universal among animals despite its risks, and it likely serves several important functions.', 'Dolphins sleep more than giraffes.', 'Mice are the best animals for sleep research.', 'Scientists have fully explained why animals sleep.'], a: 1,
  e: `The passage presents the puzzle, adaptations that reduce risk, and multiple proposed functions.` },
{ t: 'Detail', d: 1, w: 'lbe1', q: `According to the passage, how do frigatebirds sleep during long flights?`,
  o: ['They land on ships.', 'They take naps of a few seconds while gliding.', 'They sleep for two hours on the water.', 'They do not sleep at all.', 'They sleep only at night on islands.'], a: 1,
  e: `"Take short naps of a few seconds while gliding."` },
{ t: 'Inference', d: 3, w: 'lbe1', q: `It can be inferred from the first paragraph that ...`,
  o: ['animals that do not sleep live longer', 'the benefits of sleep must outweigh its dangers', 'predators never sleep', 'sleep evolved only in mammals', 'fruit flies do not need memory'], a: 1,
  e: `Sleep has been preserved despite risks, which suggests its functions are too important to give up.` },
{ t: 'Vocabulary', d: 2, w: 'lbe1', q: `The word "vulnerable" in paragraph 2 is closest in meaning to ...`,
  o: ['strong', 'exposed to danger', 'hungry', 'tall', 'sleepy'], a: 1,
  e: `On the open savanna, giraffes are exposed to predators.` },
{ t: 'Organization', d: 3, k: 'bs', w: 'lbe1', q: `Decide whether each statement is True or False according to the passage.`,
  st: ['Dolphins can rest one half of the brain while the other half stays alert.', 'Giraffes sleep for more than two hours a day.', 'Research on mice suggests sleep helps clear waste from the brain.', 'Most researchers agree that sleep has only one main function.'],
  a: [true, false, true, false],
  e: `(2) Less than two hours. (4) Many researchers believe sleep serves multiple purposes.` },

{ t: 'Main idea', d: 2, w: 'lbe2', q: `The passage mainly discusses ...`,
  o: ['how museums attract visitors', 'the debate over returning cultural objects taken during colonial times', 'the history of the Netherlands', 'techniques of object conservation', 'why Sri Lanka built new museums'], a: 1,
  e: `The passage presents requests, positive responses, opposing concerns, and a response to those concerns.` },
{ t: 'Detail', d: 2, w: 'lbe2', q: `Why did the Netherlands return objects to Indonesia and Sri Lanka?`,
  o: ['Because the objects were damaged', 'Because a committee found they had been taken without consent', 'Because museums had no space', 'Because visitors complained', 'Because the objects were fake'], a: 1,
  e: `"After an independent committee found that they had been taken without consent."` },
{ t: 'Vocabulary', d: 3, w: 'lbe2', q: `The word "untenable" in the last paragraph is closest in meaning to ...`,
  o: ['difficult to defend', 'widely accepted', 'expensive', 'traditional', 'scientific'], a: 0,
  e: `The assumption becomes hard to defend as museums in origin countries develop expertise.` },
{ t: 'Inference', d: 3, w: 'lbe2', q: `What does the phrase "set a precedent" suggest the opponents fear?`,
  o: ['That one return will lead to many more requests and returns', 'That visitors will stop coming immediately', 'That objects will be stolen', 'That committees will be abolished', 'That conservation will become cheaper'], a: 0,
  e: `A precedent is an example that later cases follow, possibly "leading to the emptying of collections".` },
{ t: 'Attitude', d: 3, w: 'lbe2', q: `The author's attitude toward the opponents' argument in the last paragraph can best be described as ...`,
  o: ['fully supportive', 'questioning one of its assumptions', 'humorous', 'indifferent', 'confused'], a: 1,
  e: `The author presents a critique that the argument assumes origin-country museums are less capable.` },

{ t: 'Purpose', d: 1, w: 'lbe3', q: `What is the purpose of the email?`,
  o: ['To report last year\'s results only', 'To invite students to volunteer for a beach clean-up', 'To sell reusable bottles', 'To cancel an event', 'To announce a new club coordinator'], a: 1,
  e: `It gives event details and asks students to register.` },
{ t: 'Detail', d: 2, w: 'lbe3', q: `What should volunteers bring themselves?`,
  o: ['Gloves', 'Garbage bags', 'A reusable water bottle', 'A bus ticket', 'A certificate'], a: 2,
  e: `Gloves and bags are supplied; volunteers should bring a reusable water bottle.` },
{ t: 'Inference', d: 3, w: 'lbe3', q: `On Tuesday, 10 September, 120 students have already registered. What can be concluded?`,
  o: ['Students can still register until Wednesday.', 'Registration is closed.', 'More buses will be added.', 'The event will be cancelled.', 'Only club members can join.'], a: 1,
  e: `Registration closes on 11 September "or when 120 places are filled, whichever comes first".` },
{ t: 'Detail', d: 2, w: 'lbe3', q: `On average, about how much waste did each volunteer collect last year?`,
  o: ['About 2 kg', 'About 3.5 kg', 'About 4.7 kg', 'About 8.5 kg', 'About 12 kg'], a: 2,
  e: `400 kg ÷ 85 volunteers ≈ 4.7 kg (the text says "over 400", so slightly more).` },
{ t: 'Detail', d: 2, k: 'bs', w: 'lbe3', q: `Decide whether each statement is True or False according to the email.`,
  st: ['The bus leaves campus 45 minutes before the clean-up starts.', 'Volunteers may wear sandals.', 'Participants will receive community service hours.', 'Registration is done by replying to the email.'],
  a: [true, false, true, false],
  e: `(1) 5:45 to 6:30. (2) Closed shoes are required. (3) Four hours. (4) Through the link on the club's website.` },

{ t: 'Comparing texts', d: 2, w: 'lbe4', q: `What is the main difference between Text 1 and Text 2?`,
  o: ['Text 1 says social media is harmless; Text 2 says it is harmful.', 'Text 1 suggests social media causes mental health problems; Text 2 questions whether the evidence proves this.', 'Both texts recommend strict time limits.', 'Text 2 reports a larger study than Text 1.', 'Text 1 focuses on adults.'], a: 1,
  e: `Text 2 points out correlation, possible reverse causation, and small effect sizes.` },
{ t: 'Detail', d: 1, w: 'lbe4', q: `According to Text 1, what do researchers recommend?`,
  o: ['Banning social media', 'Strict time limits for young users', 'More online friends', 'Eating potatoes', 'Studying adults'], a: 1,
  e: `"They recommend strict time limits for young users."` },
{ t: 'Inference', d: 3, w: 'lbe4', q: `The comparison with "eating potatoes regularly" in Text 2 is used to suggest that ...`,
  o: ['potatoes are unhealthy', 'the measured effect of social media on well-being is very small', 'teenagers should eat more potatoes', 'social media causes weight gain', 'the study was about food'], a: 1,
  e: `The comparison illustrates a small effect size.` },
{ t: 'Reference', d: 2, w: 'lbe4', q: `In Text 2, "it is possible that teenagers who already feel anxious spend more time online" presents ...`,
  o: ['a recommendation', 'an alternative explanation (reverse causation)', 'a statistic', 'a definition', 'a personal story'], a: 1,
  e: `It suggests anxiety may cause more social media use, not the other way round.` },
{ t: 'Comparing texts', d: 3, k: 'bs', w: 'lbe4', q: `Decide whether each statement is True or False according to the texts.`,
  st: ['Text 1 identifies online comparison and harassment as possible causes.', 'Text 2 denies any link between social media use and anxiety.', 'Text 2 suggests looking at the type of online activity, not only time spent.', 'Both texts are based on the same study of 10,000 teenagers.'],
  a: [true, false, true, false],
  e: `(2) Text 2 accepts a correlation but questions causation. (4) Text 2 discusses studies in general.` }
];
}
{
T.W.pm1 = { judul: 'Tagihan Listrik Rumah', teks: `Sebuah rumah menggunakan peralatan listrik berikut setiap hari.
| Peralatan | Daya | Lama pemakaian per hari |
|---|---|---|
| AC | 800 W | 8 jam |
| Kulkas | 150 W | 24 jam |
| Lampu (10 buah) | 10 W per buah | 6 jam |
| Televisi | 100 W | 5 jam |
Tarif listrik Rp1.450 per kWh. Satu bulan dihitung 30 hari. (1 kWh = 1.000 W selama 1 jam)` };
T.W.pm2 = { judul: 'Gelas Jus', teks: `Sebuah gelas berbentuk tabung memiliki jari-jari alas 3,5 cm dan tinggi 12 cm. Sebuah teko berisi 2 liter jus. Gunakan $\\pi=\\frac{22}7$ dan 1 liter = 1.000 cm³.` };
T.W.pm3 = { judul: 'Penjualan Tiket Konser', teks: `| Kategori | Harga per tiket | Kuota | Terjual |
|---|---|---|---|
| VIP | Rp1.500.000 | 200 | 180 |
| Festival | Rp750.000 | 1.000 | 900 |
| Tribun | Rp400.000 | 1.500 | 1.350 |` };
T.W.pm4 = { judul: 'Sandi Loker', teks: `Loker siswa dikunci dengan sandi 4 digit. Setiap digit dipilih dari angka 0 sampai 9, dan angka 0 boleh berada di posisi pertama.` };
T.W.pm5 = { judul: 'Pertumbuhan Pengguna Aplikasi', teks: `Dua aplikasi belajar diluncurkan pada bulan yang sama.
• Aplikasi A memiliki 1.000 pengguna pada bulan pertama, dan jumlah penggunanya naik 20% dari bulan sebelumnya setiap bulan.
• Aplikasi B memiliki 1.500 pengguna pada bulan pertama, dan jumlah penggunanya bertambah 150 orang setiap bulan.` };
T.Q.PM = [
{ t: 'Energi listrik', d: 2, w: 'pm1', q: `Energi listrik yang digunakan rumah tersebut dalam sehari adalah ...`,
  o: ['9,6 kWh', '10,5 kWh', '11,1 kWh', '12,4 kWh', '14,0 kWh'], a: 2,
  e: `AC 6,4 + kulkas 3,6 + lampu 0,6 + TV 0,5 = 11,1 kWh.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm1', q: `Biaya listrik rumah tersebut selama satu bulan adalah ...`,
  o: ['Rp416.250', 'Rp456.750', 'Rp482.850', 'Rp497.400', 'Rp512.300'], a: 2,
  e: `$11{,}1\\times30=333$ kWh. $333\\times1.450=482.850$.` },
{ t: 'Persentase', d: 3, w: 'pm1', q: `AC diganti dengan AC inverter yang menghemat energi 40% dengan lama pemakaian sama. Penghematan biaya listrik per bulan adalah ...`,
  o: ['Rp76.800', 'Rp92.800', 'Rp111.360', 'Rp139.200', 'Rp193.140'], a: 2,
  e: `Hemat $0{,}4\\times6{,}4=2{,}56$ kWh per hari, atau $76{,}8$ kWh per bulan. $76{,}8\\times1.450=111.360$.` },
{ t: 'Energi listrik', d: 3, k: 'bs', w: 'pm1', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['AC menyumbang lebih dari separuh energi listrik harian.', 'Energi harian kulkas lebih besar daripada gabungan lampu dan televisi.', 'Mengurangi pemakaian televisi 1 jam per hari menghemat 3 kWh per bulan.', 'Mematikan seluruh lampu menghemat lebih dari 10% tagihan.'],
  a: [true, true, true, false],
  e: `(1) $6{,}4:11{,}1\\approx58\\%$. (2) 3,6 > 1,1. (3) $0{,}1\\times30=3$ kWh. (4) $0{,}6:11{,}1\\approx5{,}4\\%$.` },

{ t: 'Geometri ruang', d: 1, w: 'pm2', q: `Volume gelas jika terisi penuh adalah ...`,
  o: ['346,5 cm³', '385 cm³', '462 cm³', '528 cm³', '1.848 cm³'], a: 2,
  e: `$\\frac{22}7\\times3{,}5^2\\times12=\\frac{22}7\\times12{,}25\\times12=462$ cm³.` },
{ t: 'Geometri ruang', d: 2, w: 'pm2', q: `Jika setiap gelas diisi jus hingga $\\frac34$ tingginya, banyak gelas maksimum yang dapat diisi penuh sesuai takaran dari teko adalah ...`,
  o: ['4', '5', '6', '7', '8'], a: 1,
  e: `Satu gelas $\\frac34\\times462=346{,}5$ cm³. $2.000:346{,}5\\approx5{,}77$, jadi 5 gelas.` },
{ t: 'Geometri ruang', d: 3, w: 'pm2', q: `Ke dalam gelas yang terisi jus $\\frac34$ bagian dimasukkan kubus-kubus logam berusuk 2 cm yang tenggelam seluruhnya. Banyak kubus maksimum yang dapat dimasukkan tanpa membuat jus tumpah adalah ...`,
  o: ['12', '13', '14', '15', '16'], a: 2,
  e: `Ruang kosong $462-346{,}5=115{,}5$ cm³. Volume satu kubus 8 cm³. $14\\times8=112\\le115{,}5$, sedangkan $15\\times8=120$ melebihi. Jadi 14.` },
{ t: 'Geometri ruang', d: 2, k: 'is', w: 'pm2', q: `Tinggi jus di dalam gelas yang terisi $\\frac34$ bagian adalah ... cm.`,
  a: 9,
  e: `$\\frac34\\times12=9$ cm.` },

{ t: 'Persentase', d: 1, w: 'pm3', q: `Persentase seluruh tiket yang terjual dari total kuota adalah ...`,
  o: ['80%', '85%', '88%', '90%', '95%'], a: 3,
  e: `$\\dfrac{180+900+1.350}{200+1.000+1.500}=\\dfrac{2.430}{2.700}=90\\%$.` },
{ t: 'Aritmetika sosial', d: 2, w: 'pm3', q: `Total pendapatan dari penjualan tiket adalah ...`,
  o: ['Rp1.215.000.000', 'Rp1.350.000.000', 'Rp1.485.000.000', 'Rp1.650.000.000', 'Rp1.750.000.000'], a: 2,
  e: `VIP 270 juta + Festival 675 juta + Tribun 540 juta = 1,485 miliar.` },
{ t: 'Data', d: 2, w: 'pm3', q: `Kategori yang menyumbang pendapatan terbesar adalah ...`,
  o: ['VIP', 'Festival', 'Tribun', 'VIP dan Tribun sama', 'Festival dan Tribun sama'], a: 1,
  e: `Festival Rp675 juta, terbesar meskipun harga per tiketnya bukan yang termahal.` },
{ t: 'Data', d: 3, k: 'bs', w: 'pm3', q: `Tentukan apakah setiap pernyataan berikut Benar atau Salah.`,
  st: ['Setiap kategori terjual 90% dari kuotanya.', 'Pendapatan kategori VIP lebih dari 20% total pendapatan.', 'Jika sisa tiket Tribun terjual habis, pendapatan bertambah Rp60.000.000.', 'Rata-rata harga per tiket yang terjual lebih dari Rp600.000.'],
  a: [true, false, true, true],
  e: `(2) $270:1.485\\approx18{,}2\\%$. (3) $150\\times400.000=60$ juta. (4) $1.485.000.000:2.430\\approx611.111$.` },

{ t: 'Kaidah pencacahan', d: 1, w: 'pm4', q: `Banyak sandi yang mungkin jika digit boleh berulang adalah ...`,
  o: ['5.040', '6.561', '9.000', '10.000', '40'], a: 3,
  e: `$10^4=10.000$.` },
{ t: 'Kaidah pencacahan', d: 2, w: 'pm4', q: `Banyak sandi yang mungkin jika keempat digitnya harus berbeda adalah ...`,
  o: ['210', '2.520', '4.536', '5.040', '10.000'], a: 3,
  e: `$10\\cdot9\\cdot8\\cdot7=5.040$.` },
{ t: 'Kaidah pencacahan', d: 3, w: 'pm4', q: `Banyak sandi dengan digit pertama genap dan keempat digitnya berbeda adalah ...`,
  o: ['1.680', '2.016', '2.520', '2.880', '5.040'], a: 2,
  e: `Digit pertama genap: 0, 2, 4, 6, 8 (5 cara). Sisanya $9\\cdot8\\cdot7$. Total $5\\cdot504=2.520$.` },
{ t: 'Peluang', d: 3, w: 'pm4', q: `Sebuah sandi (digit boleh berulang) dibuat secara acak. Peluang sandi memuat paling sedikit satu angka 0 adalah ...`,
  o: ['0,1000', '0,3439', '0,4000', '0,6561', '0,9000'], a: 1,
  e: `$1-P(\\text{tanpa angka }0)=1-0{,}9^4=1-0{,}6561=0{,}3439$.` },

{ t: 'Barisan geometri', d: 1, w: 'pm5', q: `Banyak pengguna aplikasi A pada bulan ketiga adalah ...`,
  o: ['1.400', '1.440', '1.480', '1.500', '1.728'], a: 1,
  e: `$1.000\\times1{,}2^2=1.440$.` },
{ t: 'Barisan geometri', d: 2, w: 'pm5', q: `Pengguna aplikasi A pertama kali melebihi 2.000 orang pada bulan ke- ...`,
  o: ['4', '5', '6', '7', '8'], a: 1,
  e: `Bulan 4: 1.728. Bulan 5: $1.728\\times1{,}2=2.073{,}6$. Jadi bulan ke-5.` },
{ t: 'Pemodelan', d: 3, w: 'pm5', q: `Pengguna aplikasi A pertama kali lebih banyak daripada pengguna aplikasi B pada bulan ke- ...`,
  o: ['4', '5', '6', '7', '8'], a: 2,
  e: `Bulan 5: A ≈ 2.074, B = 2.100 (B masih unggul). Bulan 6: A ≈ 2.488, B = 2.250. Jadi bulan ke-6.` },
{ t: 'Barisan aritmetika', d: 2, k: 'is', w: 'pm5', q: `Banyak pengguna aplikasi B pada bulan ke-10 adalah ...`,
  a: 2850,
  e: `$1.500+9\\times150=2.850$.` }
];
}
})();
