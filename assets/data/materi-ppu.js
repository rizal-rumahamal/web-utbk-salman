/* Materi Pengetahuan dan Pemahaman Umum (PPU) — kisi-kisi SNBT */
MATERI.PPU = {
intro: `<p>PPU mengukur pemahaman bahasa Indonesia tertulis secara umum: makna kata dalam konteks, pembentukan kata, gagasan dan hubungan antarbagian teks, serta kepaduan paragraf. Ada <b>20 soal dalam 15 menit</b>, jadi rata-rata kurang dari 1 menit per soal.</p>
<div class="box tip"><b>Kunci sukses PPU:</b> selalu baca kalimat di sekitar kata atau bagian yang ditanyakan. Hampir semua jawaban PPU ditentukan oleh <b>konteks</b>, bukan hafalan kamus.</div>`,
topik: [

{ id: 'makna', judul: 'Makna kata dan ungkapan dalam konteks', ring: 'Sinonim, antonim, makna kontekstual, polisemi, homonim, dan ungkapan.',
html: `<h3>Jenis makna yang sering diuji</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Makna leksikal</b></td><td>makna kata seperti di kamus. <i>Kaki</i> = anggota badan untuk berjalan.</td></tr>
<tr><td><b>Makna kontekstual</b></td><td>makna kata dalam kalimat tertentu. <i>Kaki gunung</i> = bagian bawah gunung.</td></tr>
<tr><td><b>Denotasi dan konotasi</b></td><td>makna lugas lawan makna tambahan yang berisi nilai rasa (<i>wanita</i> vs <i>perempuan</i>, <i>gerombolan</i> bernilai rasa negatif).</td></tr>
<tr><td><b>Polisemi</b></td><td>satu kata dengan beberapa makna yang <b>masih berhubungan</b> (<i>kepala</i> sekolah, <i>kepala</i> surat).</td></tr>
<tr><td><b>Homonim</b></td><td>bentuk sama, makna <b>tidak berhubungan</b> (<i>bisa</i> ular, <i>bisa</i> datang). Homofon: bunyi sama, tulisan beda (<i>bank</i>, <i>bang</i>). Homograf: tulisan sama, lafal beda (<i>apel</i> buah, <i>apel</i> upacara).</td></tr>
<tr><td><b>Hiponim dan hipernim</b></td><td><i>mawar</i> adalah hiponim dari <i>bunga</i>; <i>bunga</i> adalah hipernimnya.</td></tr></table></div>
<h3>Strategi soal "makna kata dalam teks"</h3>
<ol><li>Tutup kata yang ditanya, lalu tebak kata pengganti dari kalimat di sekitarnya.</li><li>Uji setiap pilihan dengan <b>memasukkannya ke kalimat</b>. Pilihan yang benar tidak mengubah maksud kalimat.</li><li>Waspadai pilihan yang benar menurut kamus tetapi tidak cocok dengan konteks.</li></ol>
<div class="box">Contoh: "Pemerintah <b>menggodok</b> aturan baru." Secara leksikal <i>menggodok</i> = merebus. Dalam konteks ini maknanya <b>membahas dan mematangkan</b>.</div>
<h3>Ungkapan dan peribahasa</h3>
<p>Ungkapan (idiom) maknanya tidak dapat ditebak dari unsur-unsurnya: <i>buah tangan</i> (oleh-oleh), <i>naik daun</i> (sedang populer), <i>angkat tangan</i> (menyerah), <i>kambing hitam</i> (orang yang dipersalahkan).</p>`,
contoh: [
{ d: 2, q: `Kenaikan harga beras pada awal tahun ini dipicu oleh <b>anjloknya</b> produksi di beberapa sentra padi akibat kemarau panjang.
Kata yang paling tepat menggantikan kata bercetak tebal adalah ...`,
  o: ['merosotnya', 'hilangnya', 'tertundanya', 'terhentinya', 'berpindahnya'], a: 0,
  e: `<i>Anjlok</i> berarti turun tajam. Dalam konteks produksi akibat kemarau, produksi turun, bukan hilang seluruhnya atau berhenti. Pengganti yang mempertahankan makna adalah <b>merosotnya</b>.` },
{ d: 3, q: `Kata <b>kepala</b> pada kalimat berikut yang merupakan polisemi dari makna "bagian tubuh paling atas" dan bermakna "bagian yang paling depan" terdapat pada kalimat ...`,
  o: ['Kepala desa memimpin rapat warga.', 'Kepala kereta api itu berwarna merah.', 'Ia memikirkan masalah itu sampai kepalanya pusing.', 'Kepala surat itu memuat logo sekolah.', 'Setiap kepala keluarga wajib hadir.'], a: 1,
  e: `Makna yang diminta adalah "bagian paling depan". <i>Kepala kereta</i> adalah lokomotif, bagian paling depan rangkaian. <i>Kepala desa</i> dan <i>kepala keluarga</i> bermakna pemimpin, <i>kepala surat</i> bermakna bagian paling atas, dan kalimat C memakai makna leksikal.` }
],
latihan: [
{ d: 2, q: `Para peneliti masih <b>menakar</b> dampak kebijakan tersebut terhadap daya beli masyarakat berpenghasilan rendah.
Makna kata bercetak tebal dalam kalimat tersebut adalah ...`,
  o: ['menimbang berat', 'memperkirakan besarnya', 'mengurangi jumlah', 'menolak pelaksanaan', 'menyebarluaskan hasil'], a: 1,
  e: `<i>Menakar</i> secara leksikal adalah mengukur dengan takaran. Dalam konteks "dampak kebijakan", artinya <b>memperkirakan besarnya</b> dampak.` },
{ d: 2, q: `Pasangan kata yang hubungan maknanya SAMA dengan <i>mawar : bunga</i> adalah ...`,
  o: ['roda : mobil', 'pena : menulis', 'gurami : ikan', 'guru : sekolah', 'padi : beras'], a: 2,
  e: `<i>Mawar</i> adalah jenis (hiponim) dari <i>bunga</i>. Gurami adalah jenis ikan. Roda adalah bagian mobil, pena adalah alat untuk menulis, guru bekerja di sekolah, dan padi diolah menjadi beras.` },
{ d: 3, q: `(1) Startup itu <b>gulung tikar</b> setelah dua tahun beroperasi. (2) Ia selalu menjadi <b>kambing hitam</b> setiap kali proyek gagal. (3) Produk lokal kini mulai <b>naik daun</b> di kalangan remaja. (4) Tim itu <b>angkat tangan</b> menghadapi masalah teknis tersebut.
Ungkapan yang bermakna positif terdapat pada nomor ...`,
  o: ['(1)', '(2)', '(3)', '(4)', '(1) dan (4)'], a: 2,
  e: `<i>Gulung tikar</i> = bangkrut, <i>kambing hitam</i> = yang dipersalahkan, <i>angkat tangan</i> = menyerah. Hanya <i>naik daun</i> (makin populer) yang bermakna positif.` },
{ d: 3, k: 'bs', q: `Tentukan apakah setiap pasangan kata berikut merupakan <b>homonim</b> (bentuk sama, makna tidak berhubungan). Pilih Benar jika homonim, Salah jika bukan.`,
  st: ['<i>bisa</i> (racun ular) dan <i>bisa</i> (dapat)', '<i>kaki</i> (manusia) dan <i>kaki</i> (meja)', '<i>genting</i> (atap) dan <i>genting</i> (gawat)', '<i>mata</i> (pisau) dan <i>mata</i> (pelajaran)'],
  a: [true, false, true, false],
  e: `Bisa (racun/dapat) dan genting (atap/gawat) maknanya tidak berhubungan, jadi homonim. Kaki meja dan mata pisau/pelajaran adalah perluasan makna dari bagian tubuh (masih berhubungan), jadi polisemi.` },
{ d: 3, q: `Bacalah kalimat berikut.
"Meskipun disebut <b>bersahaja</b>, rumah kepala desa itu tetap tertata rapi dan nyaman ditinggali."
Penggunaan kata <i>meskipun</i> menunjukkan bahwa penulis menganggap kata bercetak tebal bisa disalahpahami sebagai ...`,
  o: ['mewah dan berlebihan', 'sederhana sehingga terkesan kurang terurus', 'kuno dan tidak modern', 'luas dan megah', 'tertutup bagi tamu'], a: 1,
  e: `<i>Bersahaja</i> berarti sederhana. Konjungsi <i>meskipun</i> menandai pertentangan: penulis menepis anggapan bahwa rumah sederhana pasti tidak rapi dan tidak nyaman. Jadi kesalahpahaman yang ditepis adalah "sederhana sehingga kurang terurus".` }
] },

{ id: 'kata', judul: 'Pembentukan kata, imbuhan, dan kata serapan', ring: 'Makna afiks, kata berimbuhan yang tepat, kata ulang, kata serapan.',
html: `<h3>Imbuhan dan maknanya</h3>
<table class="t"><tr><th>Imbuhan</th><th>Makna umum</th><th>Contoh</th></tr>
<tr><td>me-</td><td>melakukan; menjadi</td><td>menulis; menguning</td></tr>
<tr><td>ber-</td><td>mempunyai; memakai; melakukan</td><td>bersepeda; berdasi; berlari</td></tr>
<tr><td>ter-</td><td>paling; tidak sengaja; dapat di-</td><td>tertinggi; terjatuh; terbaca</td></tr>
<tr><td>pe-/peN-</td><td>pelaku; alat</td><td>penulis; penggaris</td></tr>
<tr><td>-an</td><td>hasil; tempat; alat</td><td>tulisan; pangkalan</td></tr>
<tr><td>pe-an / peN-an</td><td>proses; tempat</td><td>penulisan; penginapan</td></tr>
<tr><td>ke-an</td><td>keadaan; terlalu; terkena</td><td>keadilan; kebesaran; kehujanan</td></tr>
<tr><td>-kan / -i</td><td>kausatif; lokatif/berulang</td><td>menaikkan; menaiki</td></tr>
</table>
<h3>Peluluhan (KTSP)</h3>
<p>Fonem awal <b>k, t, s, p</b> luluh bila mendapat me-/pe-: <i>kirim → mengirim, tulis → menulis, sapu → menyapu, pukul → memukul</i>. Pengecualian: kluster (<i>mentraktir, memproduksi, mengkritik</i>) dan beberapa kata serapan yang lazim tidak luluh (<i>mempunyai</i> tetap luluh, <i>mengkaji</i> dan <i>mengaji</i> berbeda makna).</p>
<div class="box">Bandingkan: <b>pengkajian</b> (proses mengkaji, telaah) dan <b>pengajian</b> (kegiatan mengaji).</div>
<h3>Proses lain</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Reduplikasi</b></td><td>utuh (<i>rumah-rumah</i>), berimbuhan (<i>berlari-lari</i>), berubah bunyi (<i>sayur-mayur</i>), dwipurwa (<i>tetangga</i>). Maknanya bisa jamak, berulang, saling, atau menyerupai (<i>kuda-kuda</i>).</td></tr>
<tr><td><b>Pemajemukan</b></td><td><i>rumah sakit, kambing hitam</i>.</td></tr>
<tr><td><b>Kata serapan</b></td><td>diserap dengan penyesuaian ejaan (<i>system → sistem, effective → efektif, quality → kualitas, analysis → analisis</i>).</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Imbuhan <b>ke-an</b> pada kata berikut yang bermakna "terlalu" adalah ...`,
  o: ['kehujanan', 'kebesaran', 'keadilan', 'kedatangan', 'kepulauan'], a: 1,
  e: `<i>Kebesaran</i> (bajunya kebesaran) = terlalu besar. Kehujanan = terkena, keadilan = hal/keadaan adil, kedatangan = peristiwa datang, kepulauan = kumpulan pulau.` },
{ d: 3, q: `Kalimat yang menggunakan kata berimbuhan secara TEPAT adalah ...`,
  o: ['Pemerintah sedang mengkaji ulang tarif listrik.', 'Panitia merubah jadwal lomba.', 'Ia mensukseskan acara itu.', 'Petani mempelajari cara menanam padi organik dan mempraktekkannya.', 'Kami menyintai tanah air.'], a: 0,
  e: `<i>Mengkaji</i> (dari <i>kaji</i>, berarti menelaah) baku. Bentuk baku lainnya: <i>mengubah</i> (bukan merubah), <i>menyukseskan</i>, <i>mempraktikkan</i>, <i>mencintai</i>.` }
],
latihan: [
{ d: 2, q: `Kata berimbuhan <b>pe-an</b> yang bermakna "tempat" terdapat pada kalimat ...`,
  o: ['Penulisan laporan harus selesai besok.', 'Kami menginap di penginapan dekat pantai.', 'Pemeriksaan kesehatan dilakukan rutin.', 'Pendidikan adalah hak setiap warga.', 'Pembangunan jembatan ditunda.'], a: 1,
  e: `<i>Penginapan</i> = tempat menginap. Yang lain bermakna proses atau hal (penulisan, pemeriksaan, pendidikan, pembangunan).` },
{ d: 2, q: `Perhatikan kata-kata berikut: (1) mempesona, (2) memengaruhi, (3) mentaati, (4) menerjemahkan, (5) mengkoordinir.
Kata yang baku adalah ...`,
  o: ['(1) dan (3)', '(2) dan (4)', '(3) dan (5)', '(1) dan (5)', '(2) dan (5)'], a: 1,
  e: `Fonem p dan t luluh: <i>memesona, menaati</i>. <i>Memengaruhi</i> dan <i>menerjemahkan</i> baku. <i>Mengkoordinir</i> seharusnya <i>mengoordinasi</i> atau <i>mengoordinasikan</i>.` },
{ d: 3, q: `Hubungan makna imbuhan pada <i>menaiki : menaikkan</i> sama dengan ...`,
  o: ['menulis : tulisan', 'mendekati : mendekatkan', 'berlari : pelari', 'terbaca : membaca', 'kebesaran : membesar'], a: 1,
  e: `<i>Menaiki</i> = naik ke (lokatif), <i>menaikkan</i> = membuat naik (kausatif). <i>Mendekati</i> = datang dekat ke, <i>mendekatkan</i> = membuat dekat. Polanya sama, -i lawan -kan dengan dasar yang sama.` },
{ d: 3, k: 'bs', q: `Tentukan apakah penulisan kata serapan berikut sudah BAKU (Benar) atau TIDAK BAKU (Salah).`,
  st: ['analisis', 'kwalitas', 'efektif', 'sistim'], a: [true, false, true, false],
  e: `Baku: <i>analisis, efektif</i>. Tidak baku: <i>kwalitas</i> (baku: kualitas) dan <i>sistim</i> (baku: sistem).` },
{ d: 3, q: `"Para pedagang di pasar itu menjajakan <b>sayur-mayur</b> sejak subuh, sementara anak-anak bermain <b>kuda-kudaan</b> di halaman."
Makna kedua bentuk ulang bercetak tebal secara berurutan adalah ...`,
  o: ['jamak dan beragam; tiruan/menyerupai', 'saling; berulang-ulang', 'jamak; saling', 'intensitas; jamak', 'beragam; berulang-ulang'], a: 0,
  e: `<i>Sayur-mayur</i> (ulang berubah bunyi) = berbagai jenis sayur, jamak dan beragam. <i>Kuda-kudaan</i> (ulang + -an) = mainan yang menyerupai kuda.` }
] },

{ id: 'gagasan', judul: 'Gagasan utama dan hubungan antarkalimat', ring: 'Kalimat utama, gagasan pokok, informasi pendukung, hubungan sebab-akibat, pertentangan, dan perincian.',
html: `<h3>Menentukan gagasan utama</h3>
<p>Gagasan utama adalah inti yang dijelaskan oleh seluruh paragraf. Letak kalimat utama:</p>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Deduktif</b></td><td>di awal paragraf.</td></tr>
<tr><td><b>Induktif</b></td><td>di akhir, biasanya diawali <i>jadi, dengan demikian, oleh karena itu</i>.</td></tr>
<tr><td><b>Campuran</b></td><td>di awal dan ditegaskan lagi di akhir.</td></tr>
<tr><td><b>Ineratif</b></td><td>di tengah paragraf.</td></tr></table></div>
<div class="box tip">Uji: kalimat utama bersifat <b>umum</b>, dan kalimat lain menjawab "mengapa/bagaimana/contohnya apa" tentang kalimat itu. Jika suatu kalimat bisa dihapus tanpa mengubah inti paragraf, itu kalimat penjelas.</div>
<h3>Hubungan antarkalimat</h3>
<table class="t"><tr><th>Hubungan</th><th>Penanda</th></tr>
<tr><td>Sebab-akibat</td><td>oleh karena itu, akibatnya, sebab, karena itu</td></tr>
<tr><td>Pertentangan</td><td>namun, akan tetapi, sebaliknya, meskipun demikian</td></tr>
<tr><td>Penambahan</td><td>selain itu, di samping itu, bahkan</td></tr>
<tr><td>Perincian/contoh</td><td>misalnya, contohnya, yaitu, antara lain</td></tr>
<tr><td>Penegasan/simpulan</td><td>jadi, dengan demikian, singkatnya</td></tr>
<tr><td>Urutan waktu</td><td>kemudian, setelah itu, sebelumnya</td></tr></table>
<p>Soal HOTS sering meminta hubungan kalimat <b>tanpa</b> konjungsi. Tanyakan: apakah kalimat kedua <b>menjelaskan penyebab</b>, <b>menunjukkan akibat</b>, <b>membantah</b>, atau <b>memberi contoh</b> kalimat pertama?</p>`,
contoh: [
{ d: 2, q: `(1) Mikroplastik kini ditemukan di hampir semua sampel air minum kemasan yang diuji. (2) Partikel berukuran kurang dari 5 mm itu berasal dari pecahan plastik yang terurai. (3) Penelitian di beberapa negara menunjukkan partikel ini juga terdapat pada garam dapur dan ikan. (4) Dampaknya terhadap kesehatan jangka panjang masih diteliti. (5) Oleh karena itu, para ahli menyarankan pengurangan penggunaan plastik sekali pakai sebagai langkah pencegahan.
Gagasan utama paragraf tersebut adalah ...`,
  o: ['Ukuran partikel mikroplastik', 'Penelitian mikroplastik di berbagai negara', 'Persebaran mikroplastik yang luas dan perlunya pencegahan', 'Dampak mikroplastik bagi kesehatan', 'Bahaya garam dapur dan ikan'], a: 2,
  e: `Kalimat (1) dan (3) menunjukkan mikroplastik tersebar luas; kalimat (5) menyimpulkan perlunya pencegahan. Kalimat (2) dan (4) hanya penjelas. Gagasan utamanya mencakup keduanya: persebaran luas dan perlunya pencegahan.` },
{ d: 3, q: `(1) Kota itu membangun jalur sepeda sepanjang 40 km pada 2023. (2) Setahun kemudian, jumlah pesepeda harian justru turun 10%.
Hubungan kalimat (2) terhadap kalimat (1) adalah ...`,
  o: ['sebab', 'akibat yang diharapkan', 'pertentangan dengan harapan', 'contoh', 'penegasan'], a: 2,
  e: `Pembangunan jalur sepeda seharusnya menaikkan jumlah pesepeda. Kata <i>justru</i> menandai hasil yang berlawanan dengan harapan, jadi hubungannya pertentangan.` }
],
latihan: [
{ d: 2, q: `(1) Banyak siswa mengira belajar semalam suntuk sebelum ujian adalah cara paling efektif. (2) Padahal, penelitian memori menunjukkan otak memperkuat ingatan saat tidur. (3) Belajar dengan jeda beberapa hari juga terbukti menghasilkan ingatan lebih tahan lama. (4) Jadi, pola belajar berjarak dengan tidur cukup lebih efektif daripada belajar semalam suntuk.
Letak kalimat utama paragraf tersebut adalah ...`,
  o: ['kalimat (1), deduktif', 'kalimat (2), ineratif', 'kalimat (3), ineratif', 'kalimat (4), induktif', 'kalimat (1) dan (4), campuran'], a: 3,
  e: `Kalimat (1) adalah anggapan yang kemudian dibantah, bukan gagasan utama. Kalimat (2) dan (3) adalah bukti, dan kalimat (4) yang diawali <i>jadi</i> menyimpulkan. Paragraf induktif.` },
{ d: 2, q: `(1) Harga cabai naik hampir dua kali lipat pekan ini. (2) Curah hujan tinggi membuat banyak tanaman cabai di sentra produksi busuk sebelum dipanen.
Hubungan kalimat (2) terhadap kalimat (1) adalah ...`,
  o: ['akibat', 'sebab', 'pertentangan', 'perbandingan', 'syarat'], a: 1,
  e: `Kalimat (2) menjelaskan mengapa harga naik: tanaman busuk sehingga pasokan turun. Jadi kalimat (2) adalah sebab.` },
{ d: 3, q: `(1) Ekonomi sirkular menekankan penggunaan ulang material selama mungkin. (2) Dalam sistem ini, produk dirancang agar mudah diperbaiki dan didaur ulang. (3) ... (4) Dengan begitu, limbah yang masuk ke tempat pembuangan akhir dapat ditekan.
Kalimat yang paling tepat untuk mengisi bagian (3) adalah ...`,
  o: ['Plastik adalah bahan yang paling sulit terurai di alam.', 'Komponen produk yang rusak dapat diganti tanpa membuang seluruh produk.', 'Ekonomi linear menghasilkan banyak lapangan kerja.', 'Banyak negara belum memiliki tempat pembuangan akhir modern.', 'Harga barang daur ulang sering lebih mahal.'], a: 1,
  e: `Kalimat (3) harus melanjutkan (2) tentang desain mudah diperbaiki, dan menjadi dasar (4) tentang berkurangnya limbah. Hanya pilihan B yang menyambung keduanya.` },
{ d: 3, k: 'bs', q: `(1) Kebiasaan membaca di Indonesia sering dinilai rendah. (2) Namun, survei terbaru menunjukkan waktu membaca daring remaja mencapai tiga jam per hari. (3) Sebagian besar waktu itu dihabiskan untuk membaca unggahan media sosial yang pendek. (4) Karena itu, persoalannya mungkin bukan jumlah waktu membaca, melainkan kedalaman bacaan.
Tentukan Benar atau Salah setiap pernyataan berikut.`,
  st: ['Kalimat (2) membantah anggapan pada kalimat (1).', 'Kalimat (3) memberi rincian tentang kalimat (2).', 'Kalimat (4) menyimpulkan bahwa remaja Indonesia malas membaca.', 'Gagasan utama paragraf terletak pada kalimat (4).'],
  a: [true, true, false, true],
  e: `(1) Benar: <i>namun</i> + data tiga jam membantah anggapan rendah. (2) Benar: kalimat (3) merinci jenis bacaan. (3) Salah: kalimat (4) justru menggeser masalah ke kedalaman, bukan menyatakan malas. (4) Benar: paragraf induktif dengan simpulan di akhir.` },
{ d: 3, q: `Paragraf 1: Pemerintah daerah memberi subsidi pupuk kepada petani padi sejak 2022.
Paragraf 2: Data dinas pertanian menunjukkan produktivitas padi tidak berubah signifikan dalam dua tahun terakhir. Sebagian petani mengaku menjual kembali pupuk subsidi karena lahannya sudah terlalu asam untuk dipupuk.
Hubungan isi paragraf 2 terhadap paragraf 1 adalah ...`,
  o: ['memberi contoh keberhasilan kebijakan', 'menunjukkan kebijakan belum mencapai tujuannya disertai kemungkinan penyebabnya', 'menjelaskan latar belakang kebijakan', 'membandingkan dua kebijakan berbeda', 'menyimpulkan bahwa subsidi harus dihapus'], a: 1,
  e: `Paragraf 2 menyajikan data bahwa produktivitas tidak naik (tujuan belum tercapai) dan alasan yang mungkin (pupuk dijual kembali, lahan asam). Paragraf itu tidak menyimpulkan subsidi harus dihapus.` }
] },

{ id: 'kepaduan', judul: 'Kepaduan paragraf dan struktur teks', ring: 'Kohesi, koherensi, kalimat sumbang, urutan kalimat, dan pola pengembangan paragraf.',
html: `<h3>Paragraf yang padu</h3>
<div class="tw"><table class="t kv"><tr><th>Aspek</th><th>Penjelasan</th></tr>
<tr><td><b>Kohesi (kepaduan bentuk)</b></td><td>kalimat tersambung dengan penanda bahasa: kata ganti (<i>ia, tersebut, hal itu</i>), pengulangan kata kunci, sinonim, dan konjungsi antarkalimat</td></tr>
<tr><td><b>Koherensi (kepaduan makna)</b></td><td>semua kalimat membahas satu gagasan dan urutannya logis</td></tr></table></div>
<div class="box"><b>Kalimat sumbang</b> adalah kalimat yang tidak mendukung gagasan utama. Ciri khasnya: topiknya bergeser, misalnya paragraf tentang manfaat bersepeda tiba-tiba membahas harga sepeda impor.</div>
<h3>Menyusun urutan kalimat</h3>
<ol><li>Cari kalimat <b>pembuka</b>: berisi topik umum dan <b>tidak</b> diawali kata rujukan (<i>hal ini, oleh karena itu, selain itu</i>).</li><li>Kalimat yang memuat <i>tersebut, itu, ini</i> pasti didahului kalimat yang menyebut hal yang dirujuk.</li><li>Kalimat dengan <i>jadi, dengan demikian</i> biasanya di akhir.</li></ol>
<h3>Pola pengembangan paragraf</h3>
<p>Definisi, contoh/ilustrasi, perbandingan dan pertentangan, sebab-akibat, proses, klasifikasi, serta analogi.</p>`,
contoh: [
{ d: 2, q: `(1) Bersepeda ke sekolah memberi banyak manfaat. (2) Kegiatan ini melatih jantung dan memperkuat otot kaki. (3) Selain itu, bersepeda tidak menghasilkan emisi. (4) Harga sepeda impor naik karena pelemahan rupiah. (5) Siswa juga dapat menghemat uang transportasi.
Kalimat sumbang dalam paragraf tersebut adalah ...`,
  o: ['(1)', '(2)', '(3)', '(4)', '(5)'], a: 3,
  e: `Gagasan utama: manfaat bersepeda ke sekolah. Kalimat (4) membahas harga sepeda impor, yang tidak mendukung gagasan tersebut.` },
{ d: 3, q: `(1) Oleh karena itu, warga diminta tidak membuang minyak jelantah ke saluran air. (2) Minyak jelantah yang dibuang ke saluran akan membeku dan menyumbat pipa. (3) Minyak jelantah adalah minyak goreng bekas pakai. (4) Sumbatan tersebut dapat menyebabkan banjir saat hujan deras.
Urutan kalimat yang padu adalah ...`,
  o: ['(3), (2), (4), (1)', '(2), (3), (4), (1)', '(3), (4), (2), (1)', '(1), (3), (2), (4)', '(3), (1), (2), (4)'], a: 0,
  e: `Pembuka: definisi (3). Lalu (2) akibat dibuang ke saluran, (4) merujuk "sumbatan tersebut", dan (1) diawali "oleh karena itu" sebagai simpulan.` }
],
latihan: [
{ d: 2, q: `(1) Ia mulai menanam sayur di atap rumahnya. (2) Ia adalah seorang pensiunan guru yang tinggal di kota padat. (3) Hasil panennya kini dibagikan kepada tetangga. (4) Lahan di kota itu nyaris tidak tersisa untuk berkebun.
Urutan yang paling logis adalah ...`,
  o: ['(2), (4), (1), (3)', '(1), (2), (3), (4)', '(4), (2), (3), (1)', '(2), (1), (4), (3)', '(4), (1), (3), (2)'], a: 0,
  e: `Perkenalan tokoh (2), keadaan kota (4) yang menjadi alasan memakai atap, tindakan (1), lalu hasil (3).` },
{ d: 2, q: `Kata <b>tersebut</b> dalam kalimat "Kebijakan <b>tersebut</b> menuai protes" berfungsi sebagai penanda kohesi berupa ...`,
  o: ['konjungsi', 'pengulangan', 'pengacuan (referensi)', 'sinonim', 'elipsis'], a: 2,
  e: `<i>Tersebut</i> merujuk pada kebijakan yang sudah disebut sebelumnya, jadi berfungsi sebagai pengacuan.` },
{ d: 3, q: `(1) Lebah berperan penting dalam penyerbukan tanaman pangan. (2) Diperkirakan sepertiga makanan manusia bergantung pada penyerbukan hewan. (3) Madu lebah hutan dijual dengan harga tinggi di kota. (4) Sayangnya, populasi lebah menurun karena pestisida dan hilangnya habitat. (5) Penurunan ini dapat mengancam ketahanan pangan.
Perbaikan yang paling tepat agar paragraf padu adalah ...`,
  o: ['menghapus kalimat (2)', 'menghapus kalimat (3)', 'memindahkan kalimat (5) ke awal', 'mengganti <i>sayangnya</i> dengan <i>oleh karena itu</i>', 'menukar kalimat (1) dan (4)'], a: 1,
  e: `Topik paragraf adalah peran lebah dalam penyerbukan dan ancaman terhadapnya. Kalimat (3) tentang harga madu tidak mendukung topik itu, jadi dihapus.` },
{ d: 3, q: `Paragraf yang dikembangkan dengan pola <b>perbandingan dan pertentangan</b> adalah paragraf yang ...`,
  o: ['menjelaskan arti suatu istilah secara rinci', 'menguraikan langkah-langkah membuat sesuatu', 'membandingkan persamaan dan perbedaan dua hal', 'mengelompokkan sesuatu berdasarkan ciri', 'menjelaskan kejadian berurutan waktu'], a: 2,
  e: `Pola perbandingan dan pertentangan menonjolkan persamaan dan perbedaan dua hal. Pilihan lain masing-masing pola definisi, proses, klasifikasi, dan kronologis.` },
{ d: 3, k: 'bs', q: `(1) Tanaman hidroponik tumbuh tanpa tanah. (2) Tanaman ini mendapat nutrisi dari larutan yang dialirkan ke akar. (3) Sistem itu menghemat air hingga 90% dibanding pertanian biasa. (4) Hidroponik juga cocok untuk lahan sempit di perkotaan.
Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Kata <i>tanaman ini</i> pada kalimat (2) mengacu pada tanaman hidroponik.', 'Kata <i>sistem itu</i> pada kalimat (3) mengacu pada pertanian biasa.', 'Kata <i>juga</i> pada kalimat (4) menandai hubungan penambahan.', 'Paragraf tersebut memiliki kalimat sumbang.'],
  a: [true, false, true, false],
  e: `(1) Benar. (2) Salah: <i>sistem itu</i> merujuk sistem hidroponik yang dijelaskan pada (2). (3) Benar. (4) Salah: semua kalimat membahas hidroponik.` }
] },

{ id: 'buatan', judul: 'Analisis pola bahasa dan bahasa buatan', ring: 'Menemukan aturan struktur kata/kalimat dari data bahasa yang belum dikenal.',
html: `<h3>Soal bahasa buatan</h3>
<p>Soal memberi beberapa kalimat dalam bahasa yang tidak dikenal beserta artinya. Anda diminta menemukan arti kata atau menerjemahkan kalimat baru. Soal ini menguji <b>pemahaman struktur bahasa</b>, bukan hafalan.</p>
<h4>Langkah</h4>
<ol><li>Cari kata yang <b>muncul berulang</b> di dua kalimat, lalu cari arti yang juga berulang di terjemahannya.</li><li>Perhatikan <b>urutan</b>: apakah kata sifat di depan atau di belakang kata benda? Apakah predikat di akhir?</li><li>Perhatikan <b>imbuhan</b>: bagian kata yang berubah ketika makna jamak, lampau, atau negatif.</li><li>Uji hipotesis pada semua kalimat sebelum menjawab.</li></ol>
<div class="box">Contoh: <i>tako lumi</i> = rumah besar; <i>tako sere</i> = rumah kecil; <i>pana sere</i> = pohon kecil. Maka <i>tako</i> = rumah, <i>sere</i> = kecil, <i>lumi</i> = besar, <i>pana</i> = pohon, dan kata sifat di belakang kata benda. "Pohon besar" = <b>pana lumi</b>.</div>`,
contoh: [
{ d: 2, q: `Dalam suatu bahasa:
<i>miro kata pelu</i> = saya makan nasi
<i>siro kata bani</i> = kamu makan roti
<i>miro dosa bani</i> = saya membeli roti
Bagaimana mengatakan "kamu membeli nasi"?`,
  o: ['siro dosa pelu', 'miro dosa pelu', 'siro kata pelu', 'dosa siro pelu', 'siro pelu dosa'], a: 0,
  e: `<i>miro</i> = saya, <i>siro</i> = kamu, <i>kata</i> = makan, <i>dosa</i> = membeli, <i>pelu</i> = nasi, <i>bani</i> = roti. Urutan subjek–predikat–objek: <b>siro dosa pelu</b>.` },
{ d: 3, q: `Dalam suatu bahasa:
<i>lanu</i> = kucing; <i>lanuke</i> = kucing-kucing
<i>tori</i> = burung; <i>torike</i> = burung-burung
<i>lanu sipa</i> = kucing tidur; <i>lanuke sipaka</i> = kucing-kucing tidur
Terjemahan "burung-burung tidur" adalah ...`,
  o: ['tori sipa', 'torike sipa', 'tori sipaka', 'torike sipaka', 'sipaka torike'], a: 3,
  e: `Jamak benda ditandai -ke, dan kata kerja ikut berubah menjadi -ka saat subjek jamak (sipa → sipaka). Maka "burung-burung tidur" = <b>torike sipaka</b>.` }
],
latihan: [
{ d: 2, q: `Dalam suatu bahasa:
<i>bero nima</i> = air dingin
<i>bero sato</i> = air panas
<i>kuli sato</i> = teh panas
Arti <i>kuli nima</i> adalah ...`,
  o: ['air teh', 'teh dingin', 'teh panas', 'air dingin', 'dingin panas'], a: 1,
  e: `<i>bero</i> = air, <i>kuli</i> = teh, <i>nima</i> = dingin, <i>sato</i> = panas. <i>kuli nima</i> = teh dingin.` },
{ d: 3, q: `Dalam suatu bahasa:
<i>ana pomi</i> = dia berlari
<i>ana pomiru</i> = dia sudah berlari
<i>ana tomi</i> = dia tidak berlari
<i>eno lesa</i> = kami menulis
Terjemahan "kami sudah menulis" adalah ...`,
  o: ['eno lesaru', 'eno tesa', 'eno lesa ru', 'ru eno lesa', 'eno telesaru'], a: 0,
  e: `Akhiran <i>-ru</i> menandai "sudah" (pomi → pomiru). Penanda negatif mengganti huruf awal p menjadi t, dan itu tidak dibutuhkan di sini. "Kami sudah menulis" = <b>eno lesaru</b>.` },
{ d: 3, q: `Dalam suatu bahasa:
<i>gim aro pa</i> = buku merah itu
<i>gim leto pa</i> = buku biru itu
<i>sun aro ki</i> = tas merah ini
Terjemahan "tas biru itu" adalah ...`,
  o: ['sun leto ki', 'sun aro pa', 'sun leto pa', 'leto sun pa', 'gim leto ki'], a: 2,
  e: `<i>gim</i> = buku, <i>sun</i> = tas, <i>aro</i> = merah, <i>leto</i> = biru, <i>pa</i> = itu, <i>ki</i> = ini. Urutan: benda–sifat–penunjuk. "Tas biru itu" = <b>sun leto pa</b>.` },
{ d: 3, k: 'bs', q: `Dalam suatu bahasa:
<i>rimo</i> = rumah; <i>rimosa</i> = di rumah; <i>rimota</i> = ke rumah
<i>palu</i> = pasar; <i>palusa</i> = di pasar
<i>ni tok rimota</i> = saya pergi ke rumah
Tentukan Benar atau Salah setiap terjemahan berikut.`,
  st: ['<i>paluta</i> = ke pasar', '<i>ni tok palusa</i> = saya pergi ke pasar', '<i>ni tok paluta</i> = saya pergi ke pasar', '<i>rimo</i> = di rumah'],
  a: [true, false, true, false],
  e: `Akhiran -sa = di, -ta = ke. Jadi <i>paluta</i> = ke pasar dan "saya pergi ke pasar" = <i>ni tok paluta</i>. <i>palusa</i> berarti di pasar, dan <i>rimo</i> hanya berarti rumah.` },
{ d: 3, q: `Dalam suatu bahasa:
<i>keli mapa sun</i> = anak itu membaca buku
<i>sun mapa keli</i> = buku itu dibaca anak
<i>doro mapa ria</i> = guru itu membaca surat
Terjemahan "surat itu dibaca guru" adalah ...`,
  o: ['doro mapa ria', 'ria mapa doro', 'ria doro mapa', 'mapa ria doro', 'doro ria mapa'], a: 1,
  e: `Bentuk pasif dibuat dengan menukar posisi pelaku dan sasaran, kata kerja tetap di tengah (keli mapa sun → sun mapa keli). Jadi doro mapa ria → <b>ria mapa doro</b>.` }
] }
]
};
