/* Pembelajaran Learning Camp Perintis 2027: Kelas Dasar, Learning Camp 1, Pekanan, Learning Camp 2.
   Setiap sesi: { id, judul, tanggal, subtes, sub:[submateri], html (materi), contoh:[soal], latihan:[soal post test] }.
   Format soal sama dengan materi (pg / bs / is). Sesi tanpa html/latihan tampil sebagai "segera diunggah". */
window.BELAJAR = (() => {
const hari = (n, tgl) => ({ id: 'h' + n, judul: 'Hari ' + n, tanggal: tgl });
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));

const KD = [
/* ---------------- HARI 1 ---------------- */
{ id: 'h1', judul: 'Operasi Matematika Dasar', tanggal: 'Selasa, 15 Desember 2026', subtes: 'PK / PM',
  sub: ['Operasi MTK dasar', 'Operasi pecahan, desimal, persentase', 'Sistem koordinat'],
  html: `<h3>Urutan operasi</h3>
<div class="tw"><table class="t kv"><tr><th>Urutan</th><th>Operasi</th></tr>
<tr><td><b>1. Kurung</b></td><td>$(\\;)$ dikerjakan paling dulu</td></tr>
<tr><td><b>2. Pangkat dan akar</b></td><td>$a^n$, $\\sqrt a$</td></tr>
<tr><td><b>3. Kali dan bagi</b></td><td>$\\times$, $\\div$, dikerjakan dari <b>kiri ke kanan</b></td></tr>
<tr><td><b>4. Tambah dan kurang</b></td><td>$+$, $-$, dikerjakan dari <b>kiri ke kanan</b></td></tr></table></div>
<div class="box warn">Kali dan bagi setingkat, jadi kerjakan yang lebih kiri dulu: $12\\div3\\times2=4\\times2=8$, bukan $12\\div6=2$.</div>
<h3>Sifat operasi untuk hitung cepat</h3>
<div class="tw"><table class="t kv"><tr><th>Sifat</th><th>Bentuk</th><th>Contoh hitung cepat</th></tr>
<tr><td><b>Komutatif</b></td><td>$a+b=b+a$, $\\;a\\times b=b\\times a$</td><td>$4\\times37\\times25=(4\\times25)\\times37=3.700$</td></tr>
<tr><td><b>Asosiatif</b></td><td>$(a+b)+c=a+(b+c)$</td><td>$198+57+2=(198+2)+57=257$</td></tr>
<tr><td><b>Distributif</b></td><td>$a(b+c)=ab+ac$</td><td>$99\\times37=(100-1)\\times37=3.663$</td></tr></table></div>
<h3>Operasi pecahan</h3>
<div class="tw"><table class="t kv"><tr><th>Operasi</th><th>Rumus</th></tr>
<tr><td><b>Tambah / kurang</b></td><td>$\\dfrac ab\\pm\\dfrac cd=\\dfrac{ad\\pm bc}{bd}$ (atau samakan penyebut dengan KPK)</td></tr>
<tr><td><b>Kali</b></td><td>$\\dfrac ab\\times\\dfrac cd=\\dfrac{ac}{bd}$</td></tr>
<tr><td><b>Bagi</b></td><td>$\\dfrac ab\\div\\dfrac cd=\\dfrac ab\\times\\dfrac dc$</td></tr>
<tr><td><b>Pecahan campuran</b></td><td>$2\\tfrac13=\\dfrac{7}{3}$</td></tr></table></div>
<div class="box tip">Sebelum mengalikan, coret dulu faktor yang sama: $\\dfrac{4}{9}\\times\\dfrac{3}{8}=\\dfrac{1}{3}\\times\\dfrac{1}{2}=\\dfrac16$.</div>
<h3>Pangkat dan akar</h3>
<div class="tw"><table class="t kv"><tr><th>Sifat</th><th>Rumus</th></tr>
<tr><td><b>Kali / bagi</b></td><td>$a^m\\cdot a^n=a^{m+n}$, $\\;a^m\\div a^n=a^{m-n}$</td></tr>
<tr><td><b>Pangkat dari pangkat</b></td><td>$(a^m)^n=a^{mn}$</td></tr>
<tr><td><b>Pangkat nol dan negatif</b></td><td>$a^0=1$, $\\;a^{-n}=\\dfrac1{a^n}$</td></tr>
<tr><td><b>Perkalian akar</b></td><td>$\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$, misal $\\sqrt{72}=\\sqrt{36}\\sqrt2=6\\sqrt2$</td></tr>
<tr><td><b>Akar sejenis</b></td><td>$p\\sqrt a+q\\sqrt a=(p+q)\\sqrt a$</td></tr>
<tr><td><b>Merasionalkan</b></td><td>$\\dfrac{a}{\\sqrt b}=\\dfrac{a\\sqrt b}{b}$</td></tr></table></div>
<h3>Pecahan, desimal, dan persen</h3>
<div class="tw"><table class="t"><tr><th>Pecahan</th><th>Desimal</th><th>Persen</th></tr>
<tr><td>$\\frac12$</td><td>0,5</td><td>50%</td></tr><tr><td>$\\frac14$</td><td>0,25</td><td>25%</td></tr>
<tr><td>$\\frac34$</td><td>0,75</td><td>75%</td></tr><tr><td>$\\frac15$</td><td>0,2</td><td>20%</td></tr>
<tr><td>$\\frac18$</td><td>0,125</td><td>12,5%</td></tr><tr><td>$\\frac13$</td><td>0,333…</td><td>33,3%</td></tr></table></div>
<p>Pecahan ke desimal: bagi pembilang dengan penyebut. Desimal ke persen: kali 100. Desimal ke pecahan: tulis di atas 10, 100, atau 1.000 lalu sederhanakan ($0{,}125=\\frac{125}{1000}=\\frac18$).</p>
<h3>Persen dan persentase perubahan</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus</th></tr>
<tr><td><b>$p\\%$ dari $x$</b></td><td>$\\dfrac{p}{100}\\times x$</td></tr>
<tr><td><b>Naik $p\\%$</b></td><td>$x\\left(1+\\dfrac p{100}\\right)$</td></tr>
<tr><td><b>Turun $p\\%$</b></td><td>$x\\left(1-\\dfrac p{100}\\right)$</td></tr>
<tr><td><b>Persen terhadap total</b></td><td>$\\dfrac{\\text{bagian}}{\\text{total}}\\times100\\%$</td></tr>
<tr><td><b>Persentase perubahan</b></td><td>$\\dfrac{\\text{baru}-\\text{lama}}{\\text{lama}}\\times100\\%$</td></tr></table></div>
<div class="box warn">Naik 20% lalu turun 20% <b>tidak</b> kembali ke harga awal: $100\\times1{,}2\\times0{,}8=96$.</div>
<h3>Sistem koordinat</h3>
<div class="tw"><table class="t"><tr><th>Kuadran</th><th>Tanda $(x,y)$</th><th>Contoh</th></tr>
<tr><td>I (kanan atas)</td><td>$(+,+)$</td><td>$(3,2)$</td></tr><tr><td>II (kiri atas)</td><td>$(-,+)$</td><td>$(-3,2)$</td></tr>
<tr><td>III (kiri bawah)</td><td>$(-,-)$</td><td>$(-3,-2)$</td></tr><tr><td>IV (kanan bawah)</td><td>$(+,-)$</td><td>$(3,-2)$</td></tr></table></div>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus</th></tr>
<tr><td><b>Jarak dua titik</b></td><td>$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$</td></tr>
<tr><td><b>Titik tengah</b></td><td>$M=\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)$</td></tr>
<tr><td><b>Gradien</b></td><td>$m=\\dfrac{y_2-y_1}{x_2-x_1}$</td></tr>
<tr><td><b>Cermin sumbu $x$</b></td><td>$(x,y)\\to(x,-y)$</td></tr>
<tr><td><b>Cermin sumbu $y$</b></td><td>$(x,y)\\to(-x,y)$</td></tr>
<tr><td><b>Cermin titik asal</b></td><td>$(x,y)\\to(-x,-y)$</td></tr></table></div>
<h3>Tips UTBK</h3>
<ol><li>Kerjakan sesuai urutan operasi.</li><li>Sederhanakan pecahan dan akar sejak awal.</li><li>Cari cara hitung cepat: distributif dan pemisalan.</li></ol>`,
  contoh: [
  { t: 'Urutan operasi', d: 1, q: `Hasil dari $12+6\\div3\\times2-4$ adalah ...`,
    o: ['8', '12', '14', '16', '20'], a: 1,
    e: `$=12+2\\times2-4$<br>$=12+4-4$<br>$=12$` },
  { t: 'Urutan operasi', d: 2, q: `Hasil dari $5+3(8-2)^2\\div4$ adalah ...`,
    o: ['29', '32', '50', '83', '113'], a: 1,
    e: `Kurung dulu: $=5+3\\cdot6^2\\div4$<br>Pangkat: $=5+3\\cdot36\\div4$<br>Kali-bagi dari kiri: $=5+108\\div4=5+27$<br>$=32$` },
  { t: 'Hitung cepat', d: 2, q: `Hasil dari $99\\times37+37$ adalah ...`,
    o: ['3.600', '3.700', '3.663', '3.737', '37.000'], a: 1,
    e: `Sifat distributif: $37\\times(99+1)=37\\times100=3.700$.` },
  { t: 'Pecahan', d: 2, q: `Hasil dari $\\dfrac12+\\dfrac13\\times\\dfrac34$ adalah ...`,
    o: ['$\\dfrac58$', '$\\dfrac34$', '$\\dfrac56$', '$\\dfrac{7}{12}$', '$1$'], a: 1,
    e: `Kali dulu: $\\dfrac13\\times\\dfrac34=\\dfrac14$.<br>$\\dfrac12+\\dfrac14=\\dfrac34$.` },
  { t: 'Persen', d: 2, q: `Harga sebuah baju Rp150.000. Harganya naik 20%, kemudian turun 20% dari harga setelah kenaikan. Harga akhir baju adalah ...`,
    o: ['Rp120.000', 'Rp144.000', 'Rp150.000', 'Rp156.000', 'Rp180.000'], a: 1,
    e: `$150.000\\times1{,}2=180.000$.<br>$180.000\\times0{,}8=144.000$.` },
  { t: 'Sistem koordinat', d: 2, q: `Diketahui titik $A(1,2)$ dan $B(7,10)$. Jarak $AB$ dan titik tengah $AB$ berturut-turut adalah ...`,
    o: ['8 dan $(4,6)$', '10 dan $(4,6)$', '10 dan $(3,4)$', '14 dan $(4,6)$', '$\\sqrt{28}$ dan $(8,12)$'], a: 1,
    e: `$d=\\sqrt{6^2+8^2}=\\sqrt{100}=10$.<br>$M=\\left(\\dfrac{1+7}2,\\dfrac{2+10}2\\right)=(4,6)$.` }
  ],
  latihan: [
  { t: 'Urutan operasi', d: 1, q: `Hasil dari $24\\div4\\times3-2^3$ adalah ...`,
    o: ['$-6$', '2', '10', '16', '18'], a: 2,
    e: `$24\\div4=6$, $6\\times3=18$, $18-8=10$.` },
  { t: 'Akar', d: 1, q: `Bentuk sederhana dari $\\sqrt{72}-\\sqrt8$ adalah ...`,
    o: ['$8$', '$\\sqrt{64}$', '$4\\sqrt2$', '$6\\sqrt2$', '$8\\sqrt2$'], a: 2,
    e: `$6\\sqrt2-2\\sqrt2=4\\sqrt2$.` },
  { t: 'Persen', d: 1, k: 'is', q: `Hasil dari 15% dari 80 ditambah 25% dari 60 adalah ...`,
    a: 27, e: `$12+15=27$.` },
  { t: 'Pecahan', d: 1, q: `Hasil dari $\\dfrac23\\div\\dfrac49$ adalah ...`,
    o: ['$\\dfrac{8}{27}$', '$\\dfrac23$', '$\\dfrac32$', '$\\dfrac{27}{8}$', '$6$'], a: 2,
    e: `$\\dfrac23\\times\\dfrac94=\\dfrac{18}{12}=\\dfrac32$.` },
  { t: 'Desimal', d: 1, q: `Bilangan $0{,}375$ jika diubah menjadi pecahan paling sederhana adalah ...`,
    o: ['$\\dfrac{3}{75}$', '$\\dfrac{3}{8}$', '$\\dfrac{3}{5}$', '$\\dfrac{37}{100}$', '$\\dfrac{5}{8}$'], a: 1,
    e: `$\\dfrac{375}{1000}=\\dfrac38$.` },
  { t: 'Akar', d: 2, q: `Bentuk rasional dari $\\dfrac{6}{\\sqrt3}$ adalah ...`,
    o: ['$2$', '$\\sqrt3$', '$2\\sqrt3$', '$3\\sqrt3$', '$6\\sqrt3$'], a: 2,
    e: `$\\dfrac{6}{\\sqrt3}\\times\\dfrac{\\sqrt3}{\\sqrt3}=\\dfrac{6\\sqrt3}{3}=2\\sqrt3$.` },
  { t: 'Persen', d: 2, k: 'is', q: `Di sebuah kelas terdapat 40 siswa, 30% di antaranya perempuan. Dari siswa perempuan, 25% memakai kacamata. Banyak siswa perempuan yang memakai kacamata adalah ... orang.`,
    a: 3, e: `Perempuan $=0{,}3\\times40=12$. Berkacamata $=0{,}25\\times12=3$.` },
  { t: 'Persentase perubahan', d: 2, q: `Harga barang naik dari Rp80.000 menjadi Rp92.000. Persentase kenaikannya adalah ...`,
    o: ['12%', '13%', '15%', '18%', '20%'], a: 2,
    e: `$\\dfrac{92.000-80.000}{80.000}\\times100\\%=\\dfrac{12}{80}\\times100\\%=15\\%$.` },
  { t: 'Sistem koordinat', d: 2, q: `Titik $P(-3,4)$ dicerminkan terhadap sumbu $x$. Bayangan titik $P$ dan letaknya adalah ...`,
    o: ['$(3,4)$, kuadran I', '$(-3,-4)$, kuadran III', '$(3,-4)$, kuadran IV', '$(-3,4)$, kuadran II', '$(4,-3)$, kuadran IV'], a: 1,
    e: `Cermin sumbu $x$: $(x,y)\\to(x,-y)$, jadi $(-3,-4)$, yaitu $x<0$ dan $y<0$ (kuadran III).` },
  { t: 'Gradien', d: 2, k: 'is', q: `Gradien garis yang melalui titik $(2,1)$ dan $(6,9)$ adalah ...`,
    a: 2, e: `$m=\\dfrac{9-1}{6-2}=\\dfrac84=2$.` }
  ] },

/* ---------------- HARI 2 ---------------- */
{ id: 'h2', judul: 'Bilangan', tanggal: 'Rabu, 16 Desember 2026', subtes: 'PM',
  sub: ['Teori dan jenis bilangan', 'Sifat-sifat bilangan', 'KPK, FPB, dan aplikasinya'],
  html: `<h3>Jenis bilangan</h3>
<div class="tw"><table class="t kv"><tr><th>Jenis</th><th>Pengertian</th><th>Contoh</th></tr>
<tr><td><b>Asli</b></td><td>bilangan untuk membilang</td><td>1, 2, 3, …</td></tr>
<tr><td><b>Cacah</b></td><td>bilangan asli dan nol</td><td>0, 1, 2, …</td></tr>
<tr><td><b>Bulat</b></td><td>bilangan cacah dan lawannya</td><td>…, −2, −1, 0, 1, 2, …</td></tr>
<tr><td><b>Rasional</b></td><td>dapat ditulis $\\dfrac ab$ ($a,b$ bulat, $b\\ne0$)</td><td>$\\frac34$, $-5$, $0{,}333\\ldots$</td></tr>
<tr><td><b>Irasional</b></td><td>tidak dapat ditulis sebagai pecahan; desimalnya tidak berulang</td><td>$\\sqrt2$, $\\sqrt5$, $\\pi$</td></tr>
<tr><td><b>Prima</b></td><td>tepat punya dua faktor: 1 dan dirinya</td><td>2, 3, 5, 7, 11, 13, …</td></tr>
<tr><td><b>Komposit</b></td><td>lebih dari 1 dan bukan prima</td><td>4, 6, 8, 9, 10, …</td></tr></table></div>
<div class="box warn">1 <b>bukan</b> bilangan prima. 2 adalah satu-satunya bilangan prima yang genap. $\\sqrt{16}=4$ dan $\\frac{22}{7}$ termasuk rasional.</div>
<h3>Sifat ganjil dan genap</h3>
<div class="tw"><table class="t"><tr><th>Operasi</th><th>Hasil</th></tr>
<tr><td>genap ± genap</td><td>genap</td></tr><tr><td>ganjil ± ganjil</td><td>genap</td></tr>
<tr><td>genap ± ganjil</td><td>ganjil</td></tr><tr><td>genap × bilangan apa pun</td><td>genap</td></tr>
<tr><td>ganjil × ganjil</td><td>ganjil</td></tr></table></div>
<h3>Ciri habis dibagi</h3>
<div class="tw"><table class="t kv"><tr><th>Habis dibagi</th><th>Ciri</th></tr>
<tr><td><b>2</b></td><td>angka satuan genap</td></tr>
<tr><td><b>3</b></td><td>jumlah angka-angkanya habis dibagi 3</td></tr>
<tr><td><b>4</b></td><td>dua angka terakhir habis dibagi 4</td></tr>
<tr><td><b>5</b></td><td>angka satuan 0 atau 5</td></tr>
<tr><td><b>6</b></td><td>habis dibagi 2 dan 3</td></tr>
<tr><td><b>8</b></td><td>tiga angka terakhir habis dibagi 8</td></tr>
<tr><td><b>9</b></td><td>jumlah angka-angkanya habis dibagi 9</td></tr>
<tr><td><b>11</b></td><td>selisih jumlah angka posisi ganjil dan genap habis dibagi 11</td></tr></table></div>
<h3>Angka satuan bilangan berpangkat</h3>
<p>Angka satuan hasil pemangkatan berulang dengan siklus. Contoh siklus 7: 7, 9, 3, 1 (panjang 4). Untuk $7^{n}$, lihat sisa $n\\div4$.</p>
<h3>Faktorisasi prima, FPB, dan KPK</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Cara</th></tr>
<tr><td><b>Faktorisasi prima</b></td><td>tulis sebagai perkalian bilangan prima: $72=2^3\\times3^2$</td></tr>
<tr><td><b>FPB</b></td><td>faktor prima <b>yang sama</b>, pangkat <b>terkecil</b></td></tr>
<tr><td><b>KPK</b></td><td><b>semua</b> faktor prima, pangkat <b>terbesar</b></td></tr>
<tr><td><b>Hubungan dua bilangan</b></td><td>$\\text{FPB}(a,b)\\times\\text{KPK}(a,b)=a\\times b$</td></tr></table></div>
<h3>Kapan memakai KPK atau FPB?</h3>
<div class="tw"><table class="t kv"><tr><th>Gunakan</th><th>Ciri soal</th><th>Contoh</th></tr>
<tr><td><b>KPK</b></td><td>kejadian berulang yang <b>bertemu lagi / bersamaan</b></td><td>lampu berkedip, jadwal bus, ronda</td></tr>
<tr><td><b>FPB</b></td><td>membagi beberapa jenis barang <b>sama rata</b> ke sebanyak-banyaknya kelompok</td><td>paket sembako, kantong buah</td></tr></table></div>`,
  contoh: [
  { t: 'Jenis bilangan', d: 1, q: `Di antara bilangan berikut, yang merupakan bilangan irasional adalah ...`,
    o: ['$\\sqrt{16}$', '$0{,}333\\ldots$', '$\\sqrt5$', '$\\dfrac{22}{7}$', '$-3$'], a: 2,
    e: `$\\sqrt{16}=4$, $0{,}333\\ldots=\\frac13$, $\\frac{22}7$, dan $-3$ semuanya rasional. $\\sqrt5$ tidak dapat ditulis sebagai pecahan.` },
  { t: 'Ganjil genap', d: 2, q: `Jika $a$ bilangan ganjil dan $b$ bilangan genap, bilangan berikut yang pasti ganjil adalah ...`,
    o: ['$ab$', '$a+b$', '$2a$', '$b^2$', '$a^2b$'], a: 1,
    e: `Ganjil + genap = ganjil. Bentuk lain memuat faktor genap sehingga hasilnya genap.` },
  { t: 'Habis dibagi', d: 2, q: `Bilangan tiga angka $5a2$ habis dibagi 3, dengan $a$ sebuah angka. Jumlah semua nilai $a$ yang mungkin adalah ...`,
    o: ['10', '12', '15', '18', '21'], a: 2,
    e: `Jumlah angka $5+a+2=7+a$ harus kelipatan 3, jadi $a=2,5,8$.<br>$2+5+8=15$.` },
  { t: 'FPB dan KPK', d: 1, q: `FPB dan KPK dari 24 dan 36 berturut-turut adalah ...`,
    o: ['6 dan 72', '12 dan 72', '12 dan 144', '6 dan 144', '24 dan 36'], a: 1,
    e: `$24=2^3\\cdot3$, $36=2^2\\cdot3^2$.<br>FPB $=2^2\\cdot3=12$, KPK $=2^3\\cdot3^2=72$.` },
  { t: 'Aplikasi KPK', d: 2, q: `Lampu A berkedip setiap 6 detik, lampu B setiap 8 detik, dan lampu C setiap 10 detik. Ketiganya berkedip bersamaan pukul 08.00.00. Ketiganya akan berkedip bersamaan lagi pada pukul ...`,
    o: ['08.00.24', '08.01.00', '08.01.20', '08.02.00', '08.04.00'], a: 3,
    e: `KPK$(6,8,10)=120$ detik $=2$ menit.<br>Jadi pukul 08.02.00.` },
  { t: 'Aplikasi FPB', d: 2, q: `Sebanyak 48 apel, 60 jeruk, dan 36 salak akan dimasukkan ke kantong-kantong dengan isi setiap kantong sama. Banyak kantong paling banyak dan isi apel per kantong adalah ...`,
    o: ['6 kantong, 8 apel', '12 kantong, 4 apel', '12 kantong, 5 apel', '24 kantong, 2 apel', '4 kantong, 12 apel'], a: 1,
    e: `FPB$(48,60,36)=12$ kantong.<br>Setiap kantong: $48\\div12=4$ apel, 5 jeruk, 3 salak.` }
  ],
  latihan: [
  { t: 'Bilangan prima', d: 1, k: 'is', q: `Banyak bilangan prima di antara 10 dan 30 adalah ...`,
    a: 6, e: `11, 13, 17, 19, 23, 29.` },
  { t: 'Jenis bilangan', d: 2, q: `Pernyataan berikut yang benar adalah ...`,
    o: ['1 adalah bilangan prima terkecil.', 'Semua bilangan bulat adalah bilangan rasional.', 'Hasil kali dua bilangan irasional selalu irasional.', '$\\pi$ bilangan rasional karena sama dengan $\\frac{22}7$.', '0 bukan bilangan bulat.'], a: 1,
    e: `Bilangan bulat $n$ dapat ditulis $\\frac n1$. Pernyataan lain salah, misalnya $\\sqrt2\\times\\sqrt2=2$ rasional, dan $\\frac{22}7$ hanya pendekatan $\\pi$.` },
  { t: 'Ganjil genap', d: 1, q: `Jika $x$ dan $y$ bilangan ganjil, bilangan berikut yang pasti genap adalah ...`,
    o: ['$xy$', '$x+y$', '$x+2y$', '$x^2$', '$3x+2y$'], a: 1,
    e: `Ganjil + ganjil = genap.` },
  { t: 'Habis dibagi', d: 2, k: 'is', q: `Bilangan $471b$ habis dibagi 9, dengan $b$ sebuah angka. Nilai $b$ adalah ...`,
    a: 6, e: `$4+7+1+b=12+b$ harus kelipatan 9, sehingga $b=6$.` },
  { t: 'FPB', d: 1, q: `FPB dari 84 dan 126 adalah ...`,
    o: ['14', '21', '28', '42', '252'], a: 3,
    e: `$84=2^2\\cdot3\\cdot7$, $126=2\\cdot3^2\\cdot7$. FPB $=2\\cdot3\\cdot7=42$.` },
  { t: 'KPK', d: 1, q: `KPK dari 12, 18, dan 30 adalah ...`,
    o: ['60', '90', '120', '180', '360'], a: 3,
    e: `$12=2^2\\cdot3$, $18=2\\cdot3^2$, $30=2\\cdot3\\cdot5$. KPK $=2^2\\cdot3^2\\cdot5=180$.` },
  { t: 'FPB dan KPK', d: 2, k: 'is', q: `Hasil kali dua bilangan adalah 432 dan FPB keduanya 6. KPK kedua bilangan tersebut adalah ...`,
    a: 72, e: `FPB × KPK = hasil kali, jadi KPK $=432\\div6=72$.` },
  { t: 'Aplikasi KPK', d: 2, q: `Bus A berangkat setiap 15 menit dan bus B setiap 20 menit. Keduanya berangkat bersamaan pukul 06.00. Keduanya pertama kali berangkat bersamaan lagi pukul ...`,
    o: ['06.20', '06.35', '06.45', '07.00', '07.20'], a: 3,
    e: `KPK$(15,20)=60$ menit, jadi pukul 07.00.` },
  { t: 'Aplikasi FPB', d: 2, q: `Sebanyak 72 pensil dan 96 buku dibagikan sama rata kepada sebanyak-banyaknya anak. Setiap anak menerima buku sebanyak ...`,
    o: ['2', '3', '4', '6', '8'], a: 2,
    e: `FPB$(72,96)=24$ anak. Buku per anak $=96\\div24=4$.` },
  { t: 'Angka satuan', d: 3, q: `Angka satuan dari $7^{2026}$ adalah ...`,
    o: ['1', '3', '7', '9', '5'], a: 3,
    e: `Siklus angka satuan 7: 7, 9, 3, 1. $2026\\div4$ bersisa 2, sehingga angka satuannya sama dengan $7^2$, yaitu 9.` }
  ] },

/* ---------------- HARI 3 ---------------- */
{ id: 'h3', judul: 'Aljabar Dasar', tanggal: 'Kamis, 17 Desember 2026', subtes: 'PK',
  sub: ['Operasi aljabar sederhana', 'Penyederhanaan, faktorisasi, distribusi aljabar', 'Persamaan aljabar', 'Pertidaksamaan aljabar'],
  html: `<h3>Istilah dalam aljabar</h3>
<div class="tw"><table class="t kv"><tr><th>Istilah</th><th>Arti</th><th>Contoh pada $3x^2-5x+7$</th></tr>
<tr><td><b>Variabel</b></td><td>lambang pengganti bilangan</td><td>$x$</td></tr>
<tr><td><b>Koefisien</b></td><td>bilangan di depan variabel</td><td>3 dan $-5$</td></tr>
<tr><td><b>Konstanta</b></td><td>suku tanpa variabel</td><td>7</td></tr>
<tr><td><b>Suku sejenis</b></td><td>variabel dan pangkatnya sama</td><td>$3x^2$ dan $-x^2$</td></tr></table></div>
<h3>Operasi aljabar</h3>
<div class="tw"><table class="t kv"><tr><th>Operasi</th><th>Aturan</th><th>Contoh</th></tr>
<tr><td><b>Tambah / kurang</b></td><td>hanya suku sejenis yang digabung</td><td>$5x+2y-3x=2x+2y$</td></tr>
<tr><td><b>Distributif</b></td><td>$a(b+c)=ab+ac$</td><td>$-2(x-4)=-2x+8$</td></tr>
<tr><td><b>Kali dua suku</b></td><td>setiap suku dikali setiap suku</td><td>$(x+2)(x+3)=x^2+5x+6$</td></tr></table></div>
<h3>Bentuk istimewa</h3>
<div class="tw"><table class="t kv"><tr><th>Bentuk</th><th>Hasil</th></tr>
<tr><td><b>$(a+b)^2$</b></td><td>$a^2+2ab+b^2$</td></tr>
<tr><td><b>$(a-b)^2$</b></td><td>$a^2-2ab+b^2$</td></tr>
<tr><td><b>$(a+b)(a-b)$</b></td><td>$a^2-b^2$</td></tr>
<tr><td><b>$a^2+b^2$</b></td><td>$(a+b)^2-2ab$</td></tr></table></div>
<div class="box tip">Hitung cepat dengan selisih kuadrat: $101^2-99^2=(101+99)(101-99)=200\\times2=400$.</div>
<h3>Faktorisasi</h3>
<div class="tw"><table class="t kv"><tr><th>Jenis</th><th>Cara</th><th>Contoh</th></tr>
<tr><td><b>Faktor persekutuan</b></td><td>keluarkan faktor yang sama</td><td>$6x^2+9x=3x(2x+3)$</td></tr>
<tr><td><b>Selisih kuadrat</b></td><td>$a^2-b^2=(a+b)(a-b)$</td><td>$x^2-9=(x+3)(x-3)$</td></tr>
<tr><td><b>$x^2+bx+c$</b></td><td>cari $p,q$ dengan $p+q=b$ dan $pq=c$</td><td>$x^2-5x+6=(x-2)(x-3)$</td></tr>
<tr><td><b>$ax^2+bx+c$</b></td><td>cari dua bilangan berjumlah $b$ dan berhasil kali $ac$</td><td>$2x^2+7x+3=(2x+1)(x+3)$</td></tr></table></div>
<div class="box warn">Yang boleh dicoret hanya <b>faktor</b>, bukan suku: $\\dfrac{x+3}{x}\\ne3$, tetapi $\\dfrac{x(x+3)}{x}=x+3$ untuk $x\\ne0$.</div>
<h3>Persamaan</h3>
<ol><li>Hilangkan penyebut dengan mengalikan kedua ruas dengan KPK penyebut.</li><li>Kumpulkan suku bervariabel di satu ruas dan konstanta di ruas lain.</li><li>Persamaan kuadrat: jadikan ruas kanan 0, faktorkan, lalu setiap faktor sama dengan 0.</li></ol>
<h3>Pertidaksamaan</h3>
<div class="tw"><table class="t kv"><tr><th>Aturan</th><th>Penjelasan</th></tr>
<tr><td><b>Tambah / kurang</b></td><td>tanda tetap</td></tr>
<tr><td><b>Kali / bagi bilangan positif</b></td><td>tanda tetap</td></tr>
<tr><td><b>Kali / bagi bilangan negatif</b></td><td>tanda <b>dibalik</b>: $-2x\\ge6\\Rightarrow x\\le-3$</td></tr>
<tr><td><b>Kuadrat</b></td><td>cari pembuat nol, uji tanda di garis bilangan</td></tr></table></div>`,
  contoh: [
  { t: 'Operasi aljabar', d: 1, q: `Bentuk sederhana dari $3(2x-1)-2(x-4)$ adalah ...`,
    o: ['$4x-11$', '$4x+5$', '$4x-5$', '$8x+5$', '$4x+7$'], a: 1,
    e: `$=6x-3-2x+8$<br>$=4x+5$` },
  { t: 'Faktorisasi', d: 1, q: `Bentuk faktor dari $x^2-5x+6$ adalah ...`,
    o: ['$(x+2)(x+3)$', '$(x-2)(x-3)$', '$(x-1)(x-6)$', '$(x+1)(x-6)$', '$(x-2)(x+3)$'], a: 1,
    e: `Cari $p+q=-5$ dan $pq=6$: $p=-2$, $q=-3$.` },
  { t: 'Penyederhanaan', d: 2, q: `Bentuk sederhana dari $\\dfrac{x^2-9}{x^2+5x+6}$ adalah ...`,
    o: ['$\\dfrac{x-3}{x+2}$', '$\\dfrac{x+3}{x+2}$', '$\\dfrac{x-3}{x-2}$', '$\\dfrac{-9}{5x+6}$', '$\\dfrac{x-9}{x+6}$'], a: 0,
    e: `$=\\dfrac{(x+3)(x-3)}{(x+2)(x+3)}$<br>$=\\dfrac{x-3}{x+2}$` },
  { t: 'Persamaan', d: 2, q: `Nilai $x$ yang memenuhi $\\dfrac{x+1}{2}-\\dfrac{x-2}{3}=2$ adalah ...`,
    o: ['1', '3', '5', '7', '9'], a: 2,
    e: `Kalikan 6: $3(x+1)-2(x-2)=12$<br>$3x+3-2x+4=12$<br>$x=5$` },
  { t: 'Pertidaksamaan', d: 2, q: `Himpunan penyelesaian $5-2x\\ge11$ adalah ...`,
    o: ['$x\\ge3$', '$x\\le3$', '$x\\ge-3$', '$x\\le-3$', '$x\\le8$'], a: 3,
    e: `$-2x\\ge6$<br>Bagi $-2$, tanda dibalik: $x\\le-3$.` },
  { t: 'Pertidaksamaan kuadrat', d: 3, q: `Himpunan penyelesaian $x^2-x-12<0$ adalah ...`,
    o: ['$x<-3$ atau $x>4$', '$-3<x<4$', '$-4<x<3$', '$x<-4$ atau $x>3$', '$x<4$'], a: 1,
    e: `$(x-4)(x+3)<0$. Pembuat nol $-3$ dan $4$. Nilai negatif ada di antara keduanya: $-3<x<4$.` }
  ],
  latihan: [
  { t: 'Bentuk istimewa', d: 1, q: `Hasil dari $(2x+3)^2$ adalah ...`,
    o: ['$4x^2+9$', '$4x^2+6x+9$', '$4x^2+12x+9$', '$2x^2+12x+9$', '$4x^2+12x+6$'], a: 2,
    e: `$(2x)^2+2(2x)(3)+3^2=4x^2+12x+9$.` },
  { t: 'Hitung cepat', d: 1, k: 'is', q: `Hasil dari $101^2-99^2$ adalah ...`,
    a: 400, e: `$(101+99)(101-99)=200\\times2=400$.` },
  { t: 'Faktorisasi', d: 2, q: `Bentuk faktor dari $2x^2+7x+3$ adalah ...`,
    o: ['$(2x+3)(x+1)$', '$(2x+1)(x+3)$', '$(2x-1)(x-3)$', '$(x+1)(x+3)$', '$(2x+3)(x+3)$'], a: 1,
    e: `$ac=6$; dua bilangan berjumlah 7 dan berhasil kali 6: 1 dan 6.<br>$2x^2+x+6x+3=x(2x+1)+3(2x+1)=(2x+1)(x+3)$.` },
  { t: 'Bentuk istimewa', d: 3, k: 'is', q: `Jika $x+\\dfrac1x=5$, nilai $x^2+\\dfrac1{x^2}$ adalah ...`,
    a: 23, e: `$\\left(x+\\dfrac1x\\right)^2=x^2+2+\\dfrac1{x^2}=25$, jadi $x^2+\\dfrac1{x^2}=23$.` },
  { t: 'Persamaan linear', d: 1, k: 'is', q: `Nilai $x$ yang memenuhi $4(x-2)=2x+6$ adalah ...`,
    a: 7, e: `$4x-8=2x+6\\Rightarrow2x=14\\Rightarrow x=7$.` },
  { t: 'Persamaan kuadrat', d: 2, q: `Akar-akar persamaan $x^2-7x+10=0$ adalah ...`,
    o: ['$-2$ dan $-5$', '$2$ dan $5$', '$1$ dan $10$', '$-1$ dan $-10$', '$2$ dan $-5$'], a: 1,
    e: `$(x-2)(x-5)=0$, jadi $x=2$ atau $x=5$.` },
  { t: 'Pertidaksamaan linear', d: 1, q: `Himpunan penyelesaian $3x+2<5x-8$ adalah ...`,
    o: ['$x<5$', '$x>5$', '$x<-5$', '$x>-5$', '$x>3$'], a: 1,
    e: `$2+8<5x-3x\\Rightarrow10<2x\\Rightarrow x>5$.` },
  { t: 'Pertidaksamaan kuadrat', d: 2, q: `Himpunan penyelesaian $x^2-4x\\le0$ adalah ...`,
    o: ['$x\\le0$ atau $x\\ge4$', '$0\\le x\\le4$', '$-4\\le x\\le0$', '$x\\le4$', '$0<x<4$'], a: 1,
    e: `$x(x-4)\\le0$. Pembuat nol 0 dan 4, nilai tidak positif di antaranya (termasuk batas): $0\\le x\\le4$.` },
  { t: 'Penyederhanaan', d: 1, q: `Untuk $x\\ne2$, bentuk sederhana $\\dfrac{x^2-4}{x-2}$ adalah ...`,
    o: ['$x-2$', '$x+2$', '$x^2-2$', '$x+4$', '$2$'], a: 1,
    e: `$\\dfrac{(x+2)(x-2)}{x-2}=x+2$.` },
  { t: 'Soal cerita', d: 2, k: 'is', q: `Umur ayah sekarang tiga kali umur anaknya. Sepuluh tahun lagi, umur ayah dua kali umur anaknya. Jumlah umur ayah dan anak sekarang adalah ... tahun.`,
    a: 40, e: `Misal umur anak $a$: $3a+10=2(a+10)\\Rightarrow a=10$. Ayah 30 tahun. Jumlah 40.` }
  ] },

/* ---------------- HARI 4 ---------------- */
{ id: 'h4', judul: 'Perbandingan & Membaca Soal', tanggal: 'Jumat, 18 Desember 2026', subtes: 'PM / Umum',
  sub: ['Konsep perbandingan', 'Cara membaca dan mengambil informasi dari soal'],
  html: `<h3>Konsep perbandingan</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / cara</th></tr>
<tr><td><b>Menyederhanakan</b></td><td>bagi kedua suku dengan FPB; ubah pecahan/desimal ke bilangan bulat dulu: $0{,}5:1\\tfrac12=1:3$</td></tr>
<tr><td><b>Bagian dari total</b></td><td>$A:B=a:b$ dan $A+B=T$ maka $A=\\dfrac{a}{a+b}\\times T$</td></tr>
<tr><td><b>Diketahui selisih</b></td><td>$A-B=S$ maka $A=\\dfrac{a}{a-b}\\times S$</td></tr>
<tr><td><b>Menggabungkan</b></td><td>samakan suku yang sama: $A:B=2:3$, $B:C=4:5$ menjadi $8:12:15$</td></tr></table></div>
<h3>Perbandingan senilai dan berbalik nilai</h3>
<div class="tw"><table class="t kv"><tr><th>Jenis</th><th>Ciri</th><th>Rumus</th></tr>
<tr><td><b>Senilai</b></td><td>satu naik, yang lain ikut naik (barang dan harga)</td><td>$\\dfrac{x_1}{y_1}=\\dfrac{x_2}{y_2}$</td></tr>
<tr><td><b>Berbalik nilai</b></td><td>satu naik, yang lain turun (pekerja dan waktu)</td><td>$x_1\\cdot y_1=x_2\\cdot y_2$</td></tr>
<tr><td><b>Skala</b></td><td>jarak peta : jarak sebenarnya</td><td>samakan satuan; 1 km $=100.000$ cm</td></tr></table></div>
<h3>Cara membaca dan mengambil informasi dari soal</h3>
<ol><li><b>Baca pertanyaannya dulu</b>, supaya tahu informasi apa yang dicari.</li><li><b>Tandai data penting</b>: angka, satuan, dan kata kunci.</li><li>Tulis <b>diketahui</b> dan <b>ditanya</b> dengan singkat, beri nama variabel.</li><li><b>Terjemahkan</b> kalimat menjadi model matematika.</li><li>Kerjakan, lalu <b>cek</b> satuan dan kewajaran jawaban.</li></ol>
<div class="tw"><table class="t kv"><tr><th>Kata dalam soal</th><th>Model matematika</th></tr>
<tr><td><b>lebih dari / bertambah</b></td><td>$+$</td></tr>
<tr><td><b>kurang dari / berkurang / selisih</b></td><td>$-$ (perhatikan urutan: "5 kurang dari $x$" $=x-5$)</td></tr>
<tr><td><b>kali lipat / tiap / per</b></td><td>$\\times$</td></tr>
<tr><td><b>dibagi rata / setiap kelompok</b></td><td>$\\div$</td></tr>
<tr><td><b>perbandingan / berbanding</b></td><td>$:$</td></tr>
<tr><td><b>$p\\%$ dari</b></td><td>$\\times\\dfrac{p}{100}$</td></tr>
<tr><td><b>paling sedikit / minimal</b></td><td>$\\ge$</td></tr>
<tr><td><b>paling banyak / maksimal / tidak lebih dari</b></td><td>$\\le$</td></tr></table></div>
<div class="box warn">Perhatikan kata <b>tidak</b>, <b>kecuali</b>, <b>paling</b>, dan satuan (menit dan jam, cm dan km). Banyak jawaban salah berasal dari salah membaca, bukan salah menghitung.</div>`,
  contoh: [
  { t: 'Bagian dari total', d: 1, q: `Perbandingan uang Ani dan Budi adalah $3:5$. Jumlah uang mereka Rp480.000. Uang Budi adalah ...`,
    o: ['Rp180.000', 'Rp240.000', 'Rp288.000', 'Rp300.000', 'Rp320.000'], a: 3,
    e: `$\\dfrac{5}{3+5}\\times480.000=\\dfrac58\\times480.000=300.000$.` },
  { t: 'Menggabungkan perbandingan', d: 2, q: `Jika $A:B=2:3$ dan $B:C=4:5$, maka $A:C$ adalah ...`,
    o: ['$2:5$', '$8:15$', '$4:5$', '$6:5$', '$8:12$'], a: 1,
    e: `Samakan $B$: $A:B=8:12$ dan $B:C=12:15$.<br>Jadi $A:B:C=8:12:15$ dan $A:C=8:15$.` },
  { t: 'Diketahui selisih', d: 2, q: `Perbandingan kelereng Andi dan Budi $5:3$. Selisih kelereng mereka 12 butir. Jumlah kelereng mereka adalah ...`,
    o: ['24', '36', '40', '48', '60'], a: 3,
    e: `Selisih rasio $5-3=2$ bagian $=12$, jadi 1 bagian $=6$.<br>Jumlah $=8$ bagian $=48$.` },
  { t: 'Berbalik nilai', d: 2, q: `Sebuah pekerjaan selesai dalam 20 hari oleh 6 pekerja. Jika dikerjakan 8 pekerja, pekerjaan selesai dalam ... hari.`,
    o: ['12', '15', '18', '24', '26'], a: 1,
    e: `$6\\times20=8\\times x$<br>$x=\\dfrac{120}{8}=15$` },
  { t: 'Skala', d: 1, q: `Jarak dua kota pada peta berskala $1:250.000$ adalah 6 cm. Jarak sebenarnya adalah ...`,
    o: ['1,5 km', '15 km', '150 km', '25 km', '2,5 km'], a: 1,
    e: `$6\\times250.000=1.500.000$ cm $=15$ km.` },
  { t: 'Membaca soal', d: 2, q: `Harga 3 buku sama dengan harga 2 pulpen. Harga sebuah pulpen Rp6.000 lebih mahal daripada harga sebuah buku. Harga sebuah buku adalah ...`,
    o: ['Rp6.000', 'Rp9.000', 'Rp12.000', 'Rp18.000', 'Rp24.000'], a: 2,
    e: `Misal buku $b$, pulpen $p$. Diketahui: $3b=2p$ dan $p=b+6.000$.<br>$3b=2b+12.000\\Rightarrow b=12.000$.` }
  ],
  latihan: [
  { t: 'Menyederhanakan', d: 1, q: `Bentuk paling sederhana dari $0{,}25:1\\tfrac12$ adalah ...`,
    o: ['$1:3$', '$1:6$', '$2:3$', '$1:4$', '$3:1$'], a: 1,
    e: `$\\frac14:\\frac32$, kalikan 4: $1:6$.` },
  { t: 'Bagian dari total', d: 1, k: 'is', q: `Perbandingan siswa laki-laki dan perempuan $4:5$. Jumlah siswa 36 orang. Banyak siswa perempuan adalah ... orang.`,
    a: 20, e: `$\\dfrac59\\times36=20$.` },
  { t: 'Menggabungkan perbandingan', d: 2, k: 'is', q: `Diketahui $A:B=3:4$ dan $B:C=2:5$. Jika $C=40$, nilai $A+B+C$ adalah ...`,
    a: 68, e: `$A:B:C=3:4:10$. $10$ bagian $=40$, jadi 1 bagian $=4$. $A+B+C=17\\times4=68$.` },
  { t: 'Diketahui selisih', d: 2, k: 'is', q: `Perbandingan umur kakak dan adik $5:3$. Selisih umur mereka 6 tahun. Umur kakak adalah ... tahun.`,
    a: 15, e: `2 bagian $=6$, 1 bagian $=3$. Kakak $=5\\times3=15$.` },
  { t: 'Berbalik nilai', d: 2, q: `Persediaan pakan cukup untuk 40 ekor ayam selama 15 hari. Jika ayamnya 50 ekor, pakan tersebut cukup untuk ... hari.`,
    o: ['10', '12', '13', '18', '20'], a: 1,
    e: `$40\\times15=50\\times x\\Rightarrow x=12$.` },
  { t: 'Senilai', d: 1, q: `Harga 4 kg gula Rp56.000. Harga 7 kg gula adalah ...`,
    o: ['Rp84.000', 'Rp91.000', 'Rp98.000', 'Rp105.000', 'Rp112.000'], a: 2,
    e: `$56.000\\div4=14.000$ per kg; $7\\times14.000=98.000$.` },
  { t: 'Skala', d: 2, q: `Jarak sebenarnya dua tempat 24 km dan pada peta 8 cm. Skala peta tersebut adalah ...`,
    o: ['$1:3.000$', '$1:30.000$', '$1:300.000$', '$1:3.000.000$', '$1:192.000$'], a: 2,
    e: `$24$ km $=2.400.000$ cm. $2.400.000\\div8=300.000$.` },
  { t: 'Membaca soal', d: 2, q: `"Tujuh kurang dari dua kali suatu bilangan sama dengan 13." Bilangan tersebut adalah ...`,
    o: ['3', '6', '10', '$-3$', '20'], a: 2,
    e: `"7 kurang dari $2x$" berarti $2x-7$ (bukan $7-2x$). $2x-7=13\\Rightarrow x=10$.` },
  { t: 'Membaca soal', d: 2, k: 'is', q: `Uang Rina sama dengan $\\dfrac23$ uang Sinta. Jumlah uang mereka Rp150.000. Uang Sinta adalah Rp ...`,
    a: 90000, e: `Rina : Sinta $=2:3$. Sinta $=\\dfrac35\\times150.000=90.000$.` },
  { t: 'Soal cerita', d: 2, k: 'is', q: `Perbandingan panjang dan lebar sebuah persegi panjang $3:2$, dan kelilingnya 50 cm. Luas persegi panjang tersebut adalah ... cm².`,
    a: 150, e: `$p+l=25$, sehingga $p=15$, $l=10$. Luas $=150$ cm².` }
  ] }
];

const P = [
  { id: 'kd', nama: 'Kelas Dasar', warna: '#1273b8', jadwal: 'Sel–Jum, 15–18 Desember 2026 · 20.00–21.30 WIB', ring: 'Fondasi PK dan Penalaran Matematika dalam 4 malam: operasi dasar, bilangan, aljabar, dan perbandingan.', sesi: KD },
  { id: 'lc1', nama: 'Learning Camp 1', warna: '#0a3d62', jadwal: 'Sen, 21 Desember 2026 – Jum, 1 Januari 2027 · 07.30–16.05 WIB', ring: '12 hari belajar intensif: materi pagi, drilling soal sore bersama tutor.',
    sesi: range(12, n => hari(n, ['21 Des', '22 Des', '23 Des', '24 Des', '25 Des', '26 Des', '27 Des', '28 Des', '29 Des', '30 Des', '31 Des', '1 Jan'][n - 1])) },
  { id: 'pekanan', nama: 'Pekanan', warna: '#36a3e0', jadwal: 'Januari – Maret 2027 · Sabtu atau Minggu', ring: '10 pekan belajar: materi pengajar, drilling soal, dan motivasi akbar.',
    sesi: range(10, n => ({ id: 'p' + n, judul: 'Pekan ' + n, tanggal: ['Sab, 9 Jan', 'Min, 17 Jan', 'Sab, 23 Jan', 'Sab, 30 Jan', 'Sab, 6 Feb', 'Min, 14 Feb', 'Sab, 20 Feb', 'Min, 28 Feb', 'Sab, 6 Mar', 'Min, 14 Mar'][n - 1] })) },
  { id: 'lc2', nama: 'Learning Camp 2', warna: '#072c47', jadwal: 'Min, 28 Maret – Sab, 3 April 2027 · 07.30–16.05 WIB', ring: '7 hari klinik topik lemah dan simulasi menjelang UTBK.',
    sesi: range(7, n => hari(n, ['28 Mar', '29 Mar', '30 Mar', '31 Mar', '1 Apr', '2 Apr', '3 Apr'][n - 1])) }
];
return { program: P };
})();
