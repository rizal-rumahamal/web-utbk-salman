T.W.ppu1 = { judul: 'Pangan Lokal', teks: `(1) Ketergantungan pada beras sebagai makanan pokok membuat ketahanan pangan Indonesia rentan terhadap gagal panen. (2) Padahal, Nusantara memiliki beragam sumber karbohidrat lokal seperti sagu, jagung, sorgum, dan umbi-umbian. (3) Sagu, misalnya, dapat tumbuh di lahan rawa yang tidak cocok untuk padi dan hampir tidak memerlukan pupuk. (4) Sayangnya, pangan lokal **kerap** dianggap sebagai makanan kelas dua. (5) Stigma ini membuat permintaan pangan lokal rendah sehingga petani enggan membudidayakannya. (6) Beberapa daerah mulai mengolah sagu dan sorgum menjadi mi, roti, dan kue kering agar lebih diminati generasi muda. (7) Harga gandum dunia pun berfluktuasi mengikuti situasi geopolitik di negara-negara produsen. (8) Diversifikasi pangan, dengan demikian, bukan sekadar soal selera, melainkan strategi menjaga ketahanan pangan nasional.` };
T.W.ppu2 = { judul: 'Polusi Cahaya', teks: `(1) Langit malam di kota-kota besar kini nyaris tanpa bintang. (2) Penyebabnya adalah polusi cahaya, yaitu cahaya buatan berlebihan yang terpancar ke arah langit. (3) Selain mengganggu pengamatan astronomi, polusi cahaya mengacaukan jam biologis makhluk hidup. (4) Tukik yang baru menetas, misalnya, bergerak menuju lampu-lampu di tepi pantai **alih-alih** ke laut. (5) Pada manusia, paparan cahaya terang pada malam hari **menekan** produksi melatonin, hormon yang mengatur siklus tidur. (6) .... (7) Lampu jalan yang diberi tudung agar cahayanya mengarah ke bawah, misalnya, dapat mengurangi pendaran ke langit tanpa mengurangi terangnya jalan.` };
T.W.ppu4 = { judul: 'Mahasiswa Bekerja Paruh Waktu', teks: `Semakin banyak mahasiswa yang bekerja paruh waktu. Survei terhadap 3.000 mahasiswa di lima kota menunjukkan 45% responden bekerja sambil kuliah, naik dari 30% lima tahun lalu. Alasan utama mereka adalah membantu biaya hidup yang terus meningkat.
Bekerja paruh waktu memberi pengalaman yang tidak diperoleh di ruang kuliah. Mahasiswa belajar mengatur waktu, berkomunikasi dengan pelanggan, dan bertanggung jawab atas tugas nyata. Keterampilan ini kerap menjadi nilai tambah saat melamar pekerjaan setelah lulus.
Namun, jam kerja yang panjang membawa risiko. Survei yang sama menemukan bahwa mahasiswa yang bekerja lebih dari 20 jam per minggu **dikaitkan** dengan IPK yang lebih rendah dan masa studi yang lebih lama dibanding mahasiswa yang bekerja kurang dari 10 jam per minggu.
Kampus dapat berperan dengan memperluas program kerja di lingkungan kampus, seperti asisten laboratorium atau petugas perpustakaan, dengan jam kerja yang menyesuaikan jadwal kuliah. Dengan cara itu, mahasiswa memperoleh penghasilan tanpa mengorbankan studinya.` };
T.Q.PPU = [
{ t: 'Makna kata', d: 1, w: 'ppu1', q: `Kata **kerap** pada kalimat (4) bermakna ...`,
  o: ['jarang', 'sering', 'selalu', 'terpaksa', 'sengaja'], a: 1,
  e: `<i>Kerap</i> berarti sering. Kata <i>selalu</i> terlalu mutlak dan maknanya berbeda.` },
{ t: 'Kepaduan paragraf', d: 2, w: 'ppu1', q: `Kalimat yang paling tidak mendukung kepaduan teks tersebut adalah ...`,
  o: ['kalimat (2)', 'kalimat (3)', 'kalimat (5)', 'kalimat (6)', 'kalimat (7)'], a: 4,
  e: `Teks membahas pangan lokal sebagai alternatif beras. Kalimat (7) tentang fluktuasi harga gandum dunia tidak terhubung dengan kalimat sebelum dan sesudahnya, sehingga merusak kepaduan.` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu1', q: `Hubungan isi kalimat (5) terhadap kalimat (4) adalah ...`,
  o: ['kalimat (5) menyatakan sebab dari kalimat (4)', 'kalimat (5) menyatakan akibat dari kalimat (4)', 'kalimat (5) memberi contoh kalimat (4)', 'kalimat (5) membantah kalimat (4)', 'kalimat (5) menyimpulkan kalimat (4)'], a: 1,
  e: `Kalimat (4) menyebut anggapan makanan kelas dua; kalimat (5) menjelaskan dampaknya: permintaan rendah dan petani enggan menanam. Jadi (5) akibat dari (4).` },
{ t: 'Gagasan utama', d: 3, w: 'ppu1', q: `Gagasan utama teks tersebut adalah ...`,
  o: ['Sagu dapat tumbuh di lahan rawa tanpa pupuk.', 'Generasi muda lebih menyukai mi dan roti.', 'Diversifikasi pangan lokal penting bagi ketahanan pangan, tetapi terhambat anggapan negatif masyarakat.', 'Harga beras lebih mahal daripada harga sagu.', 'Petani tidak mau menanam padi.'], a: 2,
  e: `Teks dibuka dengan masalah ketergantungan beras, menawarkan pangan lokal, menyebut hambatan stigma, dan menyimpulkan pentingnya diversifikasi. Pilihan A dan B hanya rincian; D dan E tidak disebut.` },
{ t: 'Rujukan', d: 2, w: 'ppu1', q: `Frasa <i>stigma ini</i> pada kalimat (5) merujuk pada ...`,
  o: ['ketergantungan pada beras', 'gagal panen', 'anggapan bahwa pangan lokal adalah makanan kelas dua', 'harga pangan lokal yang mahal', 'keengganan petani menanam sagu'], a: 2,
  e: `<i>Stigma ini</i> merujuk ke isi kalimat sebelumnya: pangan lokal dianggap makanan kelas dua.` },

{ t: 'Kepaduan paragraf', d: 3, w: 'ppu2', q: `Kalimat yang paling tepat untuk mengisi bagian (6) adalah ...`,
  o: ['Melatonin juga dapat diperoleh dari suplemen.', 'Untungnya, polusi cahaya termasuk masalah lingkungan yang relatif mudah diatasi.', 'Penyu termasuk hewan yang dilindungi undang-undang.', 'Bintang paling terang di langit malam adalah Sirius.', 'Oleh karena itu, manusia harus tidur lebih awal.'], a: 1,
  e: `Kalimat (7) memberi contoh solusi ("misalnya, lampu bertudung"). Kalimat (6) harus memperkenalkan bahwa masalah itu dapat diatasi. Pilihan B menjembatani uraian dampak (3–5) dengan solusi (7).` },
{ t: 'Hubungan antarkalimat', d: 2, w: 'ppu2', q: `Hubungan kalimat (4) dengan kalimat (3) adalah ...`,
  o: ['sebab-akibat', 'pertentangan', 'contoh dari pernyataan umum', 'perbandingan', 'simpulan'], a: 2,
  e: `Kalimat (3) menyatakan polusi cahaya mengacaukan jam biologis makhluk hidup. Kalimat (4) memberi contoh (tukik), ditandai kata <i>misalnya</i>.` },
{ t: 'Makna kata', d: 2, w: 'ppu2', q: `Kata **menekan** pada kalimat (5) paling tepat digantikan oleh ...`,
  o: ['mendorong', 'menghambat', 'meratakan', 'memaksa', 'menyentuh'], a: 1,
  e: `Paparan cahaya membuat produksi melatonin berkurang. Dalam konteks ini <i>menekan</i> berarti menghambat atau mengurangi.` },
{ t: 'Makna kata', d: 2, w: 'ppu2', q: `Ungkapan **alih-alih** pada kalimat (4) bermakna ...`,
  o: ['bersama dengan', 'bukannya; sebagai ganti dari', 'sebelum', 'agar dapat', 'karena'], a: 1,
  e: `Tukik seharusnya ke laut, tetapi justru ke lampu. <i>Alih-alih</i> berarti bukannya atau sebagai ganti dari.` },
{ t: 'Simpulan', d: 3, w: 'ppu2', q: `Pernyataan yang SESUAI dengan isi teks adalah ...`,
  o: ['Polusi cahaya hanya merugikan para astronom.', 'Lampu jalan harus dimatikan pada malam hari.', 'Polusi cahaya berdampak pada hewan maupun manusia.', 'Melatonin dihasilkan oleh lampu jalan.', 'Tukik tertarik pada suara ombak.'], a: 2,
  e: `Teks menyebut dampak pada tukik (hewan) dan melatonin manusia. Pilihan A bertentangan, B tidak disarankan (yang disarankan tudung lampu), D dan E salah.` },

{ t: 'Bahasa buatan', d: 2, q: `Dalam suatu bahasa:
*kalo meni* = anak bermain
*kalo suta* = anak tidur
*deru suta* = ayah tidur
Terjemahan "ayah bermain" adalah ...`,
  o: ['kalo deru', 'meni deru', 'deru meni', 'suta meni', 'deru kalo'], a: 2,
  e: `<i>kalo</i> = anak, <i>deru</i> = ayah, <i>meni</i> = bermain, <i>suta</i> = tidur. Urutan subjek lalu predikat: <i>deru meni</i>.` },
{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*sel na* = saya makan
*sel nare* = saya sudah makan
*sel nato* = saya akan makan
*ken bil* = kamu minum
Terjemahan "kamu akan minum" adalah ...`,
  o: ['ken bilre', 'ken tobil', 'bil kento', 'sel bilto', 'ken bilto'], a: 4,
  e: `Akhiran <i>-re</i> = sudah, <i>-to</i> = akan, dilekatkan pada kata kerja. <i>ken</i> = kamu, <i>bil</i> = minum. Jadi <i>ken bilto</i>.` },
{ t: 'Bahasa buatan', d: 3, q: `Dalam suatu bahasa:
*tan lo mera* = tiga apel merah
*pa lo kuni* = dua apel kuning
*tan sema kuni* = tiga pisang kuning
Terjemahan "dua pisang merah" adalah ...`,
  o: ['pa sema mera', 'sema pa mera', 'pa mera sema', 'tan sema mera', 'pa lo mera'], a: 0,
  e: `<i>tan</i> = tiga, <i>pa</i> = dua, <i>lo</i> = apel, <i>sema</i> = pisang, <i>mera</i> = merah, <i>kuni</i> = kuning. Urutan: bilangan–benda–warna. Jadi <i>pa sema mera</i>.` },
{ t: 'Pembentukan kata', d: 2, q: `Kata berimbuhan *pe-/peN-* yang bermakna "alat" terdapat pada ...`,
  o: ['pelari', 'penggaris', 'pemalu', 'petinju', 'pendaki'], a: 1,
  e: `<i>Penggaris</i> adalah alat untuk menggaris. Pelari, petinju, pendaki bermakna pelaku; pemalu bermakna orang yang bersifat malu.` },
{ t: 'Pembentukan kata', d: 2, q: `Kata ulang yang bermakna "saling" terdapat pada ...`,
  o: ['rumah-rumah', 'tolong-menolong', 'berlari-lari', 'sayur-mayur', 'kemerah-merahan'], a: 1,
  e: `<i>Tolong-menolong</i> berarti saling menolong. Yang lain bermakna jamak, berulang, beragam, dan agak (menyerupai).` },

{ t: 'Hubungan antarparagraf', d: 2, w: 'ppu4', q: `Hubungan paragraf ketiga dengan paragraf kedua adalah ...`,
  o: ['Paragraf ketiga memberi contoh manfaat pada paragraf kedua.', 'Paragraf ketiga menyajikan sisi risiko yang berlawanan dengan manfaat di paragraf kedua.', 'Paragraf ketiga menyimpulkan paragraf kedua.', 'Paragraf ketiga menjelaskan penyebab paragraf kedua.', 'Paragraf ketiga mengulang isi paragraf kedua.'], a: 1,
  e: `Paragraf kedua membahas manfaat bekerja; paragraf ketiga diawali <i>Namun</i> dan membahas risikonya.` },
{ t: 'Gagasan utama', d: 2, w: 'ppu4', q: `Gagasan utama paragraf keempat adalah ...`,
  o: ['Mahasiswa sebaiknya tidak bekerja.', 'Kampus dapat menyediakan pekerjaan dengan jam fleksibel agar mahasiswa bekerja tanpa mengorbankan studi.', 'Asisten laboratorium bergaji tinggi.', 'Perpustakaan kampus kekurangan petugas.', 'Jadwal kuliah harus diubah.'], a: 1,
  e: `Paragraf keempat menawarkan peran kampus: program kerja di kampus dengan jam yang menyesuaikan jadwal kuliah.` },
{ t: 'Makna kata', d: 2, w: 'ppu4', q: `Kata **dikaitkan** pada paragraf ketiga paling tepat bermakna ...`,
  o: ['dipastikan menyebabkan', 'dihubungkan', 'dibandingkan', 'diikat', 'dipisahkan'], a: 1,
  e: `Survei menunjukkan hubungan, bukan kepastian sebab-akibat. <i>Dikaitkan</i> berarti dihubungkan. Pilihan A terlalu kuat untuk data survei.` },
{ t: 'Struktur teks', d: 3, w: 'ppu4', q: `Urutan isi teks secara keseluruhan adalah ...`,
  o: ['fenomena – manfaat – risiko – usulan solusi', 'definisi – sejarah – contoh – simpulan', 'masalah – penyebab – akibat – penutup', 'pendapat – bantahan – contoh – pendapat', 'tesis – argumen – argumen – penegasan ulang'], a: 0,
  e: `P1 fenomena (data peningkatan), P2 manfaat, P3 risiko, P4 usulan peran kampus.` },
{ t: 'Simpulan', d: 3, k: 'bs', w: 'ppu4', q: `Tentukan apakah setiap pernyataan berikut SESUAI dengan teks (Benar) atau TIDAK (Salah).`,
  st: ['Persentase mahasiswa yang bekerja naik 15 poin persen dalam lima tahun.', 'Semua mahasiswa yang bekerja memiliki IPK rendah.', 'Biaya hidup menjadi alasan utama mahasiswa bekerja.', 'Bekerja kurang dari 10 jam per minggu dikaitkan dengan masa studi yang lebih lama.'],
  a: [true, false, true, false],
  e: `(1) 30% menjadi 45%. (2) Hanya yang bekerja lebih dari 20 jam/minggu yang dikaitkan dengan IPK lebih rendah. (3) Tersurat di paragraf pertama. (4) Justru kelompok di atas 20 jam yang masa studinya lebih lama.` }
];
