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
