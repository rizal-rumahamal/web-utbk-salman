/* Materi Pengetahuan Kuantitatif (PK) — kisi-kisi SNBT */
MATERI.PK = {
intro: `<p>PK menguji konsep matematika dasar: bilangan, aljabar, fungsi, geometri, statistika, dan peluang. Ada <b>20 soal dalam 20 menit</b>. Selain pilihan ganda biasa, muncul format <b>perbandingan kuantitatif (P vs Q)</b> dan <b>kecukupan data</b>.</p>
<div class="box tip"><b>Kunci sukses PK:</b> kuasai sifat-sifat (eksponen, logaritma, akar persamaan) agar tidak perlu menghitung panjang. Untuk soal P vs Q dan kecukupan data, Anda sering tidak perlu menghitung sampai angka akhir.</div>`,
topik: [

{ id: 'bilangan', judul: 'Bilangan, eksponen, akar, dan logaritma', ring: 'Sifat eksponen, bentuk akar, rasionalisasi, dan sifat logaritma.',
html: `<h3>Sifat eksponen</h3>
<div class="tw"><table class="t kv"><tr><th>Sifat</th><th>Rumus</th></tr>
<tr><td><b>Perkalian & pembagian</b></td><td>$a^m\\cdot a^n=a^{m+n}$, $\\;a^m:a^n=a^{m-n}$</td></tr>
<tr><td><b>Pangkat dari pangkat</b></td><td>$(a^m)^n=a^{mn}$</td></tr>
<tr><td><b>Pangkat nol & negatif</b></td><td>$a^0=1$, $\\;a^{-n}=\\dfrac1{a^n}$</td></tr>
<tr><td><b>Pangkat pecahan</b></td><td>$a^{\\frac mn}=\\sqrt[n]{a^m}$</td></tr></table></div>
<div class="box tip">Trik: faktorkan pangkat terkecil. $2^{10}+2^8=2^8(2^2+1)=5\\cdot2^8$.</div>
<h3>Bentuk akar</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Sederhanakan</b></td><td>$\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$.</td></tr>
<tr><td><b>Rasionalisasi</b></td><td>$\\dfrac{a}{\\sqrt b-\\sqrt c}=\\dfrac{a(\\sqrt b+\\sqrt c)}{b-c}$.</td></tr></table></div>
<h3>Sifat logaritma</h3>
<p>$\\,{}^a\\log b=c \\iff a^c=b$ dengan $a>0,\\ a\\ne1,\\ b>0$.</p>
<div class="tw"><table class="t kv"><tr><th>Sifat</th><th>Rumus</th></tr>
<tr><td><b>Penjumlahan</b></td><td>$\\,{}^a\\log(bc)=\\,{}^a\\log b+\\,{}^a\\log c$</td></tr>
<tr><td><b>Pengurangan</b></td><td>$\\,{}^a\\log\\dfrac bc=\\,{}^a\\log b-\\,{}^a\\log c$</td></tr>
<tr><td><b>Pangkat</b></td><td>$\\,{}^a\\log b^n=n\\cdot\\,{}^a\\log b$, $\\;\\,{}^{a^m}\\log b^n=\\dfrac nm\\,{}^a\\log b$</td></tr>
<tr><td><b>Ganti basis</b></td><td>$\\,{}^a\\log b=\\dfrac{\\,{}^c\\log b}{\\,{}^c\\log a}$</td></tr>
<tr><td><b>Rantai</b></td><td>$\\,{}^a\\log b\\cdot\\,{}^b\\log c=\\,{}^a\\log c$</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Nilai dari $\\dfrac{2^{10}+2^{8}}{2^{9}-2^{7}}$ adalah ...`,
  o: ['$\\dfrac{10}{3}$', '$\\dfrac53$', '$2$', '$4$', '$3$'], a: 0,
  e: `Pembilang $=2^8(4+1)=5\\cdot2^8$. Penyebut $=2^7(4-1)=3\\cdot2^7$. Hasil $=\\dfrac{5\\cdot2^8}{3\\cdot2^7}=\\dfrac{10}{3}$.` },
{ d: 3, q: `Jika $\\,{}^2\\log3=a$ dan $\\,{}^3\\log5=b$, maka $\\,{}^6\\log15=$ ...`,
  o: ['$\\dfrac{a+b}{1+a}$', '$\\dfrac{a(1+b)}{1+a}$', '$\\dfrac{ab}{1+a}$', '$\\dfrac{1+ab}{a}$', '$\\dfrac{a(1+b)}{1+b}$'], a: 1,
  e: `Ubah ke basis 2. $\\,{}^2\\log5=\\,{}^2\\log3\\cdot\\,{}^3\\log5=ab$.
$\\,{}^6\\log15=\\dfrac{\\,{}^2\\log3+\\,{}^2\\log5}{\\,{}^2\\log2+\\,{}^2\\log3}=\\dfrac{a+ab}{1+a}=\\dfrac{a(1+b)}{1+a}$.` }
],
latihan: [
{ d: 1, q: `Hasil dari $\\sqrt{50}-\\sqrt{18}+\\sqrt8$ adalah ...`,
  o: ['$2\\sqrt2$', '$3\\sqrt2$', '$4\\sqrt2$', '$5\\sqrt2$', '$6\\sqrt2$'], a: 2,
  e: `$5\\sqrt2-3\\sqrt2+2\\sqrt2=4\\sqrt2$.` },
{ d: 2, q: `Bentuk sederhana $\\dfrac{4}{\\sqrt5-1}$ adalah ...`,
  o: ['$\\sqrt5-1$', '$\\sqrt5+1$', '$4\\sqrt5+4$', '$\\dfrac{\\sqrt5+1}{4}$', '$2\\sqrt5+2$'], a: 1,
  e: `$\\dfrac{4(\\sqrt5+1)}{5-1}=\\sqrt5+1$.` },
{ d: 2, q: `Jika $3^x=5$, maka nilai $9^{x+1}$ adalah ...`,
  o: ['$45$', '$75$', '$125$', '$225$', '$405$'], a: 3,
  e: `$9^{x+1}=9\\cdot(3^x)^2=9\\cdot25=225$.` },
{ d: 2, k: 'is', q: `Nilai dari $\\,{}^2\\log8+\\,{}^3\\log27-\\,{}^5\\log\\dfrac1{25}$ adalah ...`,
  a: 8,
  e: `$3+3-(-2)=8$.` },
{ d: 3, q: `Suatu koloni bakteri membelah menjadi dua kali lipat setiap 20 menit. Mula-mula terdapat 500 bakteri. Waktu yang diperlukan agar jumlahnya menjadi 32.000 bakteri adalah ...`,
  o: ['1 jam', '1 jam 40 menit', '2 jam', '2 jam 20 menit', '3 jam 20 menit'], a: 2,
  e: `$32.000:500=64=2^6$, artinya 6 kali pembelahan. $6\\times20=120$ menit $=2$ jam.` }
] },

{ id: 'aljabar', judul: 'Persamaan dan pertidaksamaan', ring: 'SPLDV, persamaan kuadrat, diskriminan, pertidaksamaan kuadrat, pecahan, dan nilai mutlak.',
html: `<h3>Sistem persamaan linear</h3>
<p>Gunakan eliminasi atau substitusi. Trik cepat: bila koefisien "bertukar" ($2x+3y$ dan $3x+2y$), <b>jumlahkan</b> dan <b>kurangkan</b> kedua persamaan.</p>
<h3>Persamaan kuadrat $ax^2+bx+c=0$</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / keterangan</th></tr>
<tr><td><b>Jumlah & hasil kali akar</b></td><td>$x_1+x_2=-\\dfrac ba$, $\\;x_1x_2=\\dfrac ca$</td></tr>
<tr><td><b>Diskriminan</b></td><td>$D=b^2-4ac$</td></tr>
<tr><td><b>$D>0$</b></td><td>dua akar real berbeda</td></tr>
<tr><td><b>$D=0$</b></td><td>akar kembar</td></tr>
<tr><td><b>$D<0$</b></td><td>tidak ada akar real</td></tr></table></div>
<h3>Pertidaksamaan</h3>
<ol><li>Pindahkan semua ke satu ruas, sehingga ruas kanan $0$.</li><li>Cari pembuat nol, lalu uji tanda pada garis bilangan.</li><li>Pecahan: penyebut <b>tidak boleh nol</b>, jadi titik penyebut selalu bulatan kosong.</li><li>Nilai mutlak: $|x|<a \\iff -a<x<a$\\; $\\;|x|>a\\iff x<-a$ atau $x>a$.</li></ol>`,
contoh: [
{ d: 2, q: `Harga 2 buku dan 3 pena Rp19.000, sedangkan harga 3 buku dan 2 pena Rp21.000. Harga 4 buku dan 1 pena adalah ...`,
  o: ['Rp21.000', 'Rp22.000', 'Rp23.000', 'Rp24.000', 'Rp25.000'], a: 2,
  e: `Jumlahkan: $5(b+p)=40.000$, jadi $b+p=8.000$. Kurangkan: $b-p=2.000$. Maka $b=5.000$ dan $p=3.000$. $4b+p=23.000$.` },
{ d: 3, q: `Banyak bilangan bulat $x$ yang memenuhi $|2x-3|<5$ adalah ...`,
  o: ['3', '4', '5', '6', '7'], a: 1,
  e: `$-5<2x-3<5 \\Rightarrow -2<2x<8 \\Rightarrow -1<x<4$. Bilangan bulat: 0, 1, 2, 3, jadi ada 4.` }
],
latihan: [
{ d: 1, q: `Himpunan penyelesaian $x^2-7x+10<0$ adalah ...`,
  o: ['$x<2$ atau $x>5$', '$2<x<5$', '$-5<x<-2$', '$2\\le x\\le5$', '$x<-5$ atau $x>-2$'], a: 1,
  e: `$(x-2)(x-5)<0$. Tanda negatif berada di antara akar: $2<x<5$.` },
{ d: 2, q: `Salah satu akar persamaan $x^2-6x+k=0$ adalah dua kali akar yang lain. Nilai $k$ adalah ...`,
  o: ['4', '6', '8', '9', '12'], a: 2,
  e: `Misal akarnya $r$ dan $2r$. $3r=6$, jadi $r=2$. $k=r\\cdot2r=2\\cdot4=8$.` },
{ d: 3, q: `Himpunan penyelesaian $\\dfrac{x-1}{x+2}\\ge0$ adalah ...`,
  o: ['$x\\le-2$ atau $x\\ge1$', '$x<-2$ atau $x\\ge1$', '$-2<x\\le1$', '$-2\\le x\\le1$', '$x\\ge1$'], a: 1,
  e: `Pembuat nol: $x=1$ (boleh, karena pembilang) dan $x=-2$ (tidak boleh, karena penyebut). Uji tanda: positif untuk $x<-2$ dan $x>1$. Jadi $x<-2$ atau $x\\ge1$.` },
{ d: 2, k: 'is', q: `Umur ayah sekarang tiga kali umur anaknya. Sepuluh tahun lagi, umur ayah dua kali umur anaknya. Jumlah umur mereka sekarang adalah ... tahun.`,
  a: 40,
  e: `$3a+10=2(a+10)\\Rightarrow a=10$. Ayah 30 tahun. Jumlah $40$.` },
{ d: 3, k: 'bs', q: `Diberikan persamaan $x^2+px+9=0$. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Jika $p=6$, persamaan memiliki akar kembar.', 'Jika $p=5$, persamaan memiliki dua akar real berbeda.', 'Jika $p=-10$, persamaan memiliki akar real.', 'Jika persamaan memiliki akar real, maka $|p|\\ge6$.'],
  a: [true, false, true, true],
  e: `$D=p^2-36$. (1) $D=0$, benar. (2) $D=25-36<0$, salah. (3) $D=64>0$, benar. (4) $D\\ge0\\iff p^2\\ge36\\iff|p|\\ge6$, benar.` }
] },

{ id: 'fungsi', judul: 'Fungsi: komposisi, invers, dan fungsi kuadrat', ring: 'Fungsi komposisi, fungsi invers, titik puncak, dan nilai optimum.',
html: `<h3>Komposisi dan invers</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Cara / rumus</th></tr>
<tr><td><b>Komposisi</b></td><td>$(f\\circ g)(x)=f(g(x))$: kerjakan $g$ dulu, baru $f$.</td></tr>
<tr><td><b>Invers</b></td><td>Tulis $y=f(x)$, nyatakan $x$ dalam $y$, lalu tukar.</td></tr>
<tr><td><b>Invers pecahan</b></td><td>$f(x)=\\dfrac{ax+b}{cx+d}\\Rightarrow f^{-1}(x)=\\dfrac{-dx+b}{cx-a}$</td></tr></table></div>
<h3>Fungsi kuadrat $f(x)=ax^2+bx+c$</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / keterangan</th></tr>
<tr><td><b>Sumbu simetri</b></td><td>$x_p=-\\dfrac b{2a}$</td></tr>
<tr><td><b>Nilai optimum</b></td><td>$y_p=f(x_p)=-\\dfrac D{4a}$</td></tr>
<tr><td><b>Arah grafik</b></td><td>$a>0$ terbuka ke atas (minimum); $a<0$ terbuka ke bawah (maksimum).</td></tr>
<tr><td><b>Dari titik potong sumbu $x$</b></td><td>$f(x)=a(x-x_1)(x-x_2)$</td></tr></table></div>
<div class="box tip">Soal cerita "keuntungan maksimum" atau "luas maksimum" hampir selalu fungsi kuadrat: cari titik puncaknya.</div>`,
contoh: [
{ d: 2, q: `Diketahui $f(x)=2x+1$ dan $g(x)=x^2-3$. Nilai $(g\\circ f)(2)-(f\\circ g)(2)$ adalah ...`,
  o: ['16', '17', '19', '21', '22'], a: 2,
  e: `$(g\\circ f)(2)=g(5)=22$. $(f\\circ g)(2)=f(1)=3$. Selisih $19$.` },
{ d: 3, q: `Jika $f(x)=\\dfrac{3x-1}{x+2}$, maka $f^{-1}(1)=$ ...`,
  o: ['$\\dfrac12$', '$\\dfrac23$', '$1$', '$\\dfrac32$', '$2$'], a: 3,
  e: `Cari $x$ dengan $f(x)=1$: $3x-1=x+2\\Rightarrow x=\\frac32$. Jadi $f^{-1}(1)=\\frac32$ (tidak perlu mencari rumus invers lengkap).` }
],
latihan: [
{ d: 1, q: `Titik puncak grafik $f(x)=x^2-4x+3$ adalah ...`,
  o: ['$(2,-1)$', '$(-2,15)$', '$(2,1)$', '$(4,3)$', '$(1,0)$'], a: 0,
  e: `$x_p=2$, $f(2)=4-8+3=-1$.` },
{ d: 2, q: `Jika $f(x+1)=2x+5$, maka $f(3)=$ ...`,
  o: ['7', '8', '9', '11', '13'], a: 2,
  e: `$x+1=3$ berarti $x=2$. $f(3)=2(2)+5=9$.` },
{ d: 3, q: `Grafik fungsi kuadrat memotong sumbu $x$ di $(1,0)$ dan $(5,0)$, serta melalui $(0,10)$. Nilai minimum fungsi tersebut adalah ...`,
  o: ['$-4$', '$-6$', '$-8$', '$-10$', '$-12$'], a: 2,
  e: `$f(x)=a(x-1)(x-5)$. $f(0)=5a=10$, jadi $a=2$. Puncak di $x=3$: $f(3)=2(2)(-2)=-8$.` },
{ d: 2, k: 'is', q: `Diketahui $f(x)=3x-2$ dan $(f\\circ g)(x)=6x+7$. Nilai $g(4)$ adalah ...`,
  a: 11,
  e: `$3g(x)-2=6x+7\\Rightarrow g(x)=2x+3$. $g(4)=11$.` },
{ d: 3, q: `Keuntungan sebuah usaha (dalam ribu rupiah) dari menjual $x$ unit per hari adalah $P(x)=-2x^2+40x-50$. Keuntungan maksimum per hari adalah ...`,
  o: ['Rp100.000', 'Rp130.000', 'Rp150.000', 'Rp180.000', 'Rp200.000'], a: 2,
  e: `$x_p=\\dfrac{-40}{2(-2)}=10$. $P(10)=-200+400-50=150$ ribu.` }
] },

{ id: 'barisan', judul: 'Barisan dan deret', ring: 'Aritmetika, geometri, deret tak hingga, dan pola bilangan dalam konteks.',
html: `<h3>Aritmetika (beda tetap $b$)</h3>
<p>$U_n=a+(n-1)b$, $\\;S_n=\\dfrac n2(2a+(n-1)b)=\\dfrac n2(a+U_n)$. Dari dua suku: $b=\\dfrac{U_q-U_p}{q-p}$.</p>
<h3>Geometri (rasio tetap $r$)</h3>
<p>$U_n=ar^{n-1}$, $\\;S_n=\\dfrac{a(r^n-1)}{r-1}$. Deret tak hingga (bila $|r|<1$): $S_\\infty=\\dfrac a{1-r}$.</p>
<div class="box">Bola jatuh dari tinggi $h$ dan memantul dengan rasio $r$: panjang lintasan total $=h+2\\cdot\\dfrac{hr}{1-r}$ (naik dan turun setiap pantulan).</div>
<h3>Barisan bertingkat</h3>
<p>Bila selisihnya membentuk barisan aritmetika (misal 2, 5, 10, 17), rumus suku ke-$n$ berbentuk kuadrat: $U_n=n^2+1$.</p>`,
contoh: [
{ d: 2, q: `Suku ke-3 dan ke-7 barisan aritmetika berturut-turut 11 dan 23. Jumlah 10 suku pertamanya adalah ...`,
  o: ['165', '175', '185', '195', '205'], a: 2,
  e: `$b=\\dfrac{23-11}{4}=3$, $a=11-6=5$. $S_{10}=5(10+27)=185$.` },
{ d: 3, q: `Sebuah bola dijatuhkan dari ketinggian 6 m. Setiap kali memantul, tingginya $\\frac23$ dari tinggi sebelumnya. Panjang lintasan bola sampai berhenti adalah ...`,
  o: ['18 m', '24 m', '30 m', '36 m', '42 m'], a: 2,
  e: `Lintasan $=6+2\\cdot\\dfrac{6\\cdot\\frac23}{1-\\frac23}=6+2\\cdot12=30$ m.` }
],
latihan: [
{ d: 1, q: `Suku ke-10 barisan $U_n=4n-1$ adalah ...`,
  o: ['36', '37', '39', '40', '41'], a: 2,
  e: `$U_{10}=40-1=39$.` },
{ d: 2, q: `Jumlah 6 suku pertama deret $3+6+12+\\dots$ adalah ...`,
  o: ['93', '96', '189', '192', '381'], a: 2,
  e: `$S_6=\\dfrac{3(2^6-1)}{2-1}=3\\cdot63=189$.` },
{ d: 2, q: `Rina menabung Rp50.000 pada bulan pertama. Setiap bulan berikutnya, tabungannya Rp10.000 lebih banyak dari bulan sebelumnya. Total tabungan selama satu tahun adalah ...`,
  o: ['Rp1.140.000', 'Rp1.200.000', 'Rp1.260.000', 'Rp1.320.000', 'Rp1.380.000'], a: 2,
  e: `$S_{12}=6(2\\cdot50.000+11\\cdot10.000)=6\\cdot210.000=1.260.000$.` },
{ d: 3, k: 'is', q: `Jumlah deret geometri tak hingga adalah 18 dan suku pertamanya 12. Suku kedua deret itu adalah ...`,
  a: 4,
  e: `$\\dfrac{12}{1-r}=18\\Rightarrow1-r=\\frac23\\Rightarrow r=\\frac13$. $U_2=12\\cdot\\frac13=4$.` },
{ d: 3, k: 'bs', q: `Diberikan barisan 2, 5, 10, 17, 26, ... Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Suku ke-10 adalah 101.', 'Selisih antarsuku membentuk barisan aritmetika.', 'Barisan tersebut adalah barisan aritmetika.', 'Setiap suku ke-$n$ dengan $n$ ganjil bernilai genap.'],
  a: [true, true, false, true],
  e: `$U_n=n^2+1$. (1) $101$, benar. (2) selisih 3, 5, 7, 9, benar. (3) selisihnya tidak tetap, salah. (4) $n$ ganjil membuat $n^2$ ganjil, sehingga $n^2+1$ genap, benar.` }
] },

{ id: 'geometri', judul: 'Geometri dan persamaan garis', ring: 'Gradien, garis sejajar/tegak lurus, jarak, Pythagoras, luas, dan volume.',
html: `<h3>Persamaan garis</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus</th></tr>
<tr><td><b>Gradien dua titik</b></td><td>$m=\\dfrac{y_2-y_1}{x_2-x_1}$</td></tr>
<tr><td><b>Gradien dari $ax+by+c=0$</b></td><td>$m=-\\dfrac ab$</td></tr>
<tr><td><b>Persamaan garis</b></td><td>$y-y_1=m(x-x_1)$</td></tr>
<tr><td><b>Sejajar / tegak lurus</b></td><td>$m_1=m_2$ / $m_1\\cdot m_2=-1$</td></tr>
<tr><td><b>Jarak dua titik</b></td><td>$\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$</td></tr></table></div>
<h3>Bangun datar dan ruang</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Tripel Pythagoras</b></td><td>3-4-5, 5-12-13, 8-15-17, 7-24-25 (dan kelipatannya).</td></tr>
<tr><td><b>Segitiga siku-siku</b></td><td>jari-jari lingkaran luar = setengah hipotenusa.</td></tr>
<tr><td><b>Lingkaran</b></td><td>$L=\\pi r^2$, $K=2\\pi r$. Kubus: $V=s^3$, $L=6s^2$, diagonal ruang $s\\sqrt3$. Tabung: $V=\\pi r^2t$.</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Garis $g$ melalui $(1,2)$ dan $(3,8)$. Persamaan garis yang melalui $(2,1)$ dan tegak lurus $g$ adalah ...`,
  o: ['$x+3y=5$', '$3x-y=5$', '$x-3y=-1$', '$3x+y=7$', '$x+3y=7$'], a: 0,
  e: `$m_g=\\dfrac62=3$, maka gradien tegak lurus $-\\frac13$. $y-1=-\\frac13(x-2)\\Rightarrow3y-3=-x+2\\Rightarrow x+3y=5$.` },
{ d: 3, q: `Sebuah segitiga siku-siku memiliki sisi siku-siku 6 cm dan 8 cm. Luas lingkaran luar segitiga tersebut adalah ...`,
  o: ['$16\\pi$ cm²', '$20\\pi$ cm²', '$25\\pi$ cm²', '$36\\pi$ cm²', '$100\\pi$ cm²'], a: 2,
  e: `Hipotenusa 10 cm adalah diameter lingkaran luar, jadi $r=5$. Luas $25\\pi$.` }
],
latihan: [
{ d: 1, q: `Jarak titik $(1,2)$ dan $(4,6)$ adalah ...`,
  o: ['3', '4', '5', '6', '7'], a: 2,
  e: `$\\sqrt{3^2+4^2}=5$.` },
{ d: 2, q: `Sebuah lingkaran berada tepat di dalam persegi bersisi 14 cm (menyinggung keempat sisi). Luas daerah persegi di luar lingkaran adalah ... ($\\pi=\\frac{22}7$)`,
  o: ['28 cm²', '42 cm²', '56 cm²', '98 cm²', '154 cm²'], a: 1,
  e: `$196-\\frac{22}7\\cdot49=196-154=42$ cm².` },
{ d: 2, q: `Persamaan garis yang melalui $(3,1)$ dan sejajar garis $2x-3y+6=0$ adalah ...`,
  o: ['$2x-3y-3=0$', '$3x-2y-7=0$', '$2x+3y-9=0$', '$2x-3y+3=0$', '$3x+2y-11=0$'], a: 0,
  e: `Gradien $\\frac23$. $y-1=\\frac23(x-3)\\Rightarrow3y-3=2x-6\\Rightarrow2x-3y-3=0$.` },
{ d: 2, k: 'is', q: `Sebuah kubus memiliki volume 64 cm³. Luas permukaan kubus tersebut adalah ... cm².`,
  a: 96,
  e: `$s=4$. $L=6\\cdot16=96$.` },
{ d: 3, q: `Tangga sepanjang 5 m bersandar pada dinding tegak, dengan kaki tangga 3 m dari dinding. Jika kaki tangga digeser 1 m menjauhi dinding, ujung atas tangga turun sejauh ...`,
  o: ['0,5 m', '1 m', '1,5 m', '2 m', '3 m'], a: 1,
  e: `Mula-mula tinggi $\\sqrt{25-9}=4$ m. Setelah digeser, jarak kaki 4 m dan tinggi $\\sqrt{25-16}=3$ m. Turun $1$ m.` }
] },

{ id: 'statistika', judul: 'Statistika', ring: 'Rata-rata, median, modus, kuartil, rata-rata gabungan, dan perubahan data.',
html: `<h3>Ukuran pemusatan</h3>
<div class="tw"><table class="t kv"><tr><th>Ukuran</th><th>Rumus / arti</th></tr>
<tr><td><b>Rata-rata</b></td><td>$\\bar x=\\dfrac{\\sum x}{n}$</td></tr>
<tr><td><b>Rata-rata gabungan</b></td><td>$\\bar x=\\dfrac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}$</td></tr>
<tr><td><b>Median</b></td><td>nilai tengah data terurut</td></tr>
<tr><td><b>Modus</b></td><td>nilai yang paling sering muncul</td></tr></table></div>
<h3>Ukuran letak dan penyebaran</h3>
<div class="tw"><table class="t kv"><tr><th>Ukuran</th><th>Rumus / arti</th></tr>
<tr><td><b>Kuartil</b></td><td>$Q_1, Q_2, Q_3$ membagi data menjadi empat bagian</td></tr>
<tr><td><b>Jangkauan</b></td><td>$x_{maks}-x_{min}$</td></tr>
<tr><td><b>Jangkauan antarkuartil</b></td><td>$Q_3-Q_1$</td></tr>
<tr><td><b>Simpangan baku</b></td><td>seberapa jauh data menyebar dari rata-rata</td></tr></table></div>
<h3>Transformasi data</h3>
<table class="t"><tr><th>Setiap data</th><th>Rata-rata, median, modus</th><th>Jangkauan, simpangan baku</th></tr>
<tr><td>ditambah $k$</td><td>bertambah $k$</td><td>tetap</td></tr>
<tr><td>dikali $k$</td><td>dikali $k$</td><td>dikali $|k|$</td></tr></table>
<div class="box tip">Data ditambah/diganti: kerjakan lewat <b>jumlah</b>, bukan rata-rata. Jumlah baru $=$ jumlah lama $\\pm$ perubahan.</div>`,
contoh: [
{ d: 2, q: `Data: 4, 5, 5, 6, 7, 8, 9. Median dan modus data tersebut berturut-turut adalah ...`,
  o: ['5 dan 6', '6 dan 5', '6 dan 6', '5 dan 5', '7 dan 5'], a: 1,
  e: `7 data, median adalah data ke-4 yaitu 6. Modus 5 (muncul dua kali).` },
{ d: 3, q: `Rata-rata 10 data adalah 70. Jika satu data bernilai 52 diganti dengan $x$, rata-ratanya menjadi 72. Nilai $x$ adalah ...`,
  o: ['70', '72', '74', '76', '92'], a: 1,
  e: `Jumlah berubah dari 700 menjadi 720, naik 20. Jadi $x=52+20=72$.` }
],
latihan: [
{ d: 2, q: `Data: 2, 4, 5, 7, 8, 10, 12, 15. Jangkauan antarkuartil data tersebut adalah ...`,
  o: ['5,5', '6', '6,5', '7', '13'], a: 2,
  e: `$Q_1=\\frac{4+5}2=4{,}5$, $Q_3=\\frac{10+12}2=11$. $Q_3-Q_1=6{,}5$.` },
{ d: 2, q: `Sekumpulan data memiliki rata-rata 10 dan simpangan baku 2. Setiap data dikali 2 lalu ditambah 3. Rata-rata dan simpangan baku yang baru adalah ...`,
  o: ['23 dan 7', '23 dan 4', '20 dan 4', '13 dan 2', '23 dan 2'], a: 1,
  e: `Rata-rata $2(10)+3=23$. Simpangan baku hanya terpengaruh perkalian: $2\\cdot2=4$.` },
{ d: 3, q: `Rata-rata nilai satu kelas 75. Rata-rata siswa laki-laki 70 dan rata-rata siswa perempuan 78. Perbandingan banyak siswa laki-laki dan perempuan adalah ...`,
  o: ['2 : 3', '3 : 5', '5 : 3', '3 : 2', '1 : 2'], a: 1,
  e: `$70L+78P=75(L+P)\\Rightarrow3P=5L\\Rightarrow L:P=3:5$.` },
{ d: 3, k: 'is', q: `Lima bilangan bulat memiliki rata-rata 8, median 9, modus tunggal 10, dan jangkauan 7. Bilangan terkecilnya adalah ...`,
  a: 3,
  e: `Urutkan $a\\le b\\le9\\le d\\le e$. Modus tunggal 10 memaksa $d=e=10$. Jangkauan 7 berarti $a=3$. Jumlah 40, jadi $b=40-3-9-20=8$. Data: 3, 8, 9, 10, 10.` },
{ d: 3, k: 'bs', q: `Data: 3, 3, 4, 6, 9. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Rata-rata lebih besar dari median.', 'Modus lebih kecil dari median.', 'Jika 9 diganti 19, median berubah.', 'Jika 9 diganti 19, rata-rata bertambah 2.'],
  a: [true, true, false, true],
  e: `Rata-rata 5, median 4, modus 3. (3) median tetap 4. (4) jumlah naik 10, dibagi 5 data, rata-rata naik 2.` }
] },

{ id: 'peluang', judul: 'Kaidah pencacahan dan peluang', ring: 'Aturan perkalian, permutasi, kombinasi, peluang kejadian, dan peluang bersyarat.',
html: `<h3>Aturan pencacahan</h3>
<div class="tw"><table class="t kv"><tr><th>Aturan</th><th>Kapan & rumus</th></tr>
<tr><td><b>Aturan perkalian</b></td><td>tahapan berurutan: kalikan banyak pilihan tiap tahap</td></tr>
<tr><td><b>Permutasi</b></td><td>urutan diperhatikan: $P(n,r)=\\dfrac{n!}{(n-r)!}$</td></tr>
<tr><td><b>Permutasi unsur sama</b></td><td>$\\dfrac{n!}{k_1!k_2!\\dots}$</td></tr>
<tr><td><b>Permutasi melingkar</b></td><td>$(n-1)!$</td></tr>
<tr><td><b>Kombinasi</b></td><td>urutan tidak diperhatikan: $C(n,r)=\\dfrac{n!}{r!(n-r)!}$</td></tr></table></div>
<div class="box tip">Tanya diri sendiri: jika dua orang terpilih bertukar posisi, apakah hasilnya berbeda? Jika ya (ketua–wakil), pakai permutasi. Jika tidak (anggota tim), pakai kombinasi.</div>
<h3>Peluang</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Rumus / cara</th></tr>
<tr><td><b>Peluang</b></td><td>$P(A)=\\dfrac{n(A)}{n(S)}$</td></tr>
<tr><td><b>Komplemen</b></td><td>$P(A^c)=1-P(A)$</td></tr>
<tr><td><b>Paling sedikit satu</b></td><td>$1-P(\\text{tidak ada sama sekali})$</td></tr>
<tr><td><b>Bertahap (pohon)</b></td><td>kalikan sepanjang cabang, jumlahkan antarcabang</td></tr></table></div>`,
contoh: [
{ d: 2, q: `Banyak susunan huruf dari kata KARTU jika huruf K harus di posisi pertama adalah ...`,
  o: ['12', '24', '60', '96', '120'], a: 1,
  e: `K tetap di depan, empat huruf lain disusun bebas: $4!=24$.` },
{ d: 3, q: `Sebuah kotak berisi 5 bola merah dan 3 bola biru. Diambil 2 bola sekaligus secara acak. Peluang terambil keduanya merah adalah ...`,
  o: ['$\\dfrac{5}{14}$', '$\\dfrac{25}{64}$', '$\\dfrac{5}{8}$', '$\\dfrac{3}{14}$', '$\\dfrac{10}{56}$'], a: 0,
  e: `$\\dfrac{C(5,2)}{C(8,2)}=\\dfrac{10}{28}=\\dfrac5{14}$.` }
],
latihan: [
{ d: 1, q: `Dari 8 calon akan dipilih ketua, sekretaris, dan bendahara. Banyak susunan pengurus yang mungkin adalah ...`,
  o: ['56', '112', '168', '336', '512'], a: 3,
  e: `Jabatan berbeda, urutan diperhatikan: $8\\cdot7\\cdot6=336$.` },
{ d: 2, q: `Dari 6 siswa laki-laki dan 4 siswa perempuan akan dibentuk tim beranggotakan 3 orang dengan paling sedikit 1 perempuan. Banyak tim yang mungkin adalah ...`,
  o: ['80', '96', '100', '116', '120'], a: 2,
  e: `Semua tim $C(10,3)=120$, dikurangi tim tanpa perempuan $C(6,3)=20$. Hasil 100.` },
{ d: 2, q: `Dua dadu dilempar bersamaan. Peluang jumlah mata dadu 8 adalah ...`,
  o: ['$\\dfrac1{9}$', '$\\dfrac5{36}$', '$\\dfrac16$', '$\\dfrac7{36}$', '$\\dfrac2{9}$'], a: 1,
  e: `(2,6), (3,5), (4,4), (5,3), (6,2): 5 dari 36.` },
{ d: 3, k: 'is', q: `Banyak susunan berbeda yang dapat dibentuk dari semua huruf kata SALMAN adalah ...`,
  a: 360,
  e: `6 huruf dengan A muncul dua kali: $\\dfrac{6!}{2!}=360$.` },
{ d: 3, q: `Peluang hari hujan adalah 0,3. Jika hujan, peluang Dimas terlambat 0,5. Jika tidak hujan, peluang ia terlambat 0,1. Peluang Dimas terlambat pada hari tertentu adalah ...`,
  o: ['0,15', '0,20', '0,22', '0,30', '0,60'], a: 2,
  e: `$0{,}3\\cdot0{,}5+0{,}7\\cdot0{,}1=0{,}15+0{,}07=0{,}22$.` }
] },

{ id: 'pqkd', judul: 'Perbandingan kuantitatif dan kecukupan data', ring: 'Format soal P vs Q dan kecukupan data (pernyataan 1 dan 2).',
html: `<h3>Perbandingan kuantitatif (P vs Q)</h3>
<p>Bandingkan dua besaran. Pilihan selalu: <b>P > Q</b>, <b>Q > P</b>, <b>P = Q</b>, atau <b>informasi tidak cukup</b>.</p>
<ul><li>Hitung $P-Q$ atau $P/Q$ secara umum, jangan hanya mencoba satu angka.</li><li>Bila hubungan berubah tergantung nilai variabel (misal $x$ bisa positif atau negatif), jawabannya <b>tidak dapat ditentukan</b>.</li><li>Uji nilai khusus: 0, 1, negatif, pecahan.</li></ul>
<h3>Kecukupan data</h3>
<p>Anda <b>tidak perlu</b> menjawab pertanyaannya, cukup menilai apakah informasi yang tersedia memadai. Pilihan baku:</p>
<ol type="A"><li>Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.</li><li>Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.</li><li>DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.</li><li>Pernyataan (1) SAJA cukup dan (2) SAJA cukup.</li><li>Pernyataan (1) dan (2) tidak cukup.</li></ol>
<div class="box tip">Urutan kerja: uji (1) sendiri, lalu (2) sendiri. Hanya jika keduanya gagal, uji gabungannya.</div>`,
contoh: [
{ d: 2, q: `$x>0$.
P = $(x+1)^2$
Q = $x^2+1$
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 0,
  e: `$P-Q=2x>0$ untuk $x>0$. Jadi $P>Q$.` },
{ d: 3, q: `Berapakah nilai $x+y$?
(1) $2x+2y=10$
(2) $x-y=1$`,
  o: ['Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan (2) SAJA cukup.', 'Pernyataan (1) dan (2) tidak cukup.'], a: 0,
  e: `(1) langsung memberi $x+y=5$, cukup. (2) hanya memberi selisih, tidak cukup.` }
],
latihan: [
{ d: 2, q: `$x^2=16$.
P = $x$
Q = $4$
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 3,
  e: `$x=4$ atau $x=-4$. Jika $x=4$, $P=Q$\\; jika $x=-4$, $Q>P$. Tidak dapat ditentukan.` },
{ d: 1, q: `P = 25% dari 80
Q = 80% dari 25
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 2,
  e: `$0{,}25\\cdot80=20$ dan $0{,}8\\cdot25=20$. Sama.` },
{ d: 3, q: `Apakah bilangan bulat $n$ genap?
(1) $n^2$ genap
(2) $n+3$ ganjil`,
  o: ['Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan (2) SAJA cukup.', 'Pernyataan (1) dan (2) tidak cukup.'], a: 3,
  e: `(1) Kuadrat bilangan ganjil selalu ganjil, jadi $n^2$ genap memastikan $n$ genap. (2) $n+3$ ganjil berarti $n$ genap. Masing-masing cukup.` },
{ d: 3, q: `Berapakah luas sebuah persegi panjang?
(1) Kelilingnya 20 cm.
(2) Panjangnya tiga kali lebarnya.`,
  o: ['Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan (2) SAJA cukup.', 'Pernyataan (1) dan (2) tidak cukup.'], a: 2,
  e: `(1) saja memberi $p+l=10$, banyak kemungkinan. (2) saja hanya perbandingan. Bersama: $l=2{,}5$, $p=7{,}5$, luas $18{,}75$ cm².` },
{ d: 3, q: `$a$ dan $b$ bilangan bulat positif dengan $a+b=10$.
P = $ab$
Q = $25$
Hubungan P dan Q yang tepat adalah ...`,
  o: ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan'], a: 3,
  e: `Hasil kali terbesar saat $a=b=5$, yaitu $P=25=Q$. Untuk pasangan lain, misal $a=1,b=9$, $P=9<Q$. Karena bisa sama atau lebih kecil, hubungannya tidak dapat ditentukan.` }
] }
]
};
