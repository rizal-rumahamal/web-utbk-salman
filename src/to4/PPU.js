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
