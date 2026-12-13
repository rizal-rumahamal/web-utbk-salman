const DS = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const NO4 = ['(1), (2), dan (3) yang benar', '(1) dan (3) yang benar', '(2) dan (4) yang benar', 'Hanya (4) yang benar', 'Semua pernyataan benar'];
T.Q.PK = [
{ t: 'Fungsi', d: 2, q: `Fungsi $f^{-1}$ merupakan invers fungsi $f$, dengan $f(2x+7)=\\dfrac{2x+3}{7-4x}$. Nilai dari $f^{-1}(-7)$ adalah ...`,
  o: ['2', '3', '5', '7', '11'], a: 4,
  e: `$f^{-1}(-7)=t$ berarti $f(t)=-7$. Misalkan $t=2x+7$:
$\\dfrac{2x+3}{7-4x}=-7 \\Rightarrow 2x+3=-49+28x \\Rightarrow 52=26x \\Rightarrow x=2$.
Maka $t=2(2)+7=11$.` },
{ t: 'Eksponen & logaritma', d: 3, q: `Jika $a={}^9\\log 36+{}^3\\log 16\\cdot{}^4\\log\\left(\\tfrac{3}{2}\\sqrt2\\right)$, maka nilai dari $2a-8$ adalah ...`,
  o: ['$3$', '$2$', '$-2$', '$-3$', '$-4$'], a: 2,
  e: `\${}^9\\log 36={}^3\\log 6$.
\${}^3\\log 16\\cdot{}^4\\log\\left(\\tfrac32\\sqrt2\\right)=2\\cdot{}^3\\log4\\cdot{}^4\\log\\left(\\tfrac32\\sqrt2\\right)=2\\cdot{}^3\\log\\left(\\tfrac32\\sqrt2\\right)={}^3\\log\\tfrac{9}{2}$.
$a={}^3\\log\\left(6\\cdot\\tfrac92\\right)={}^3\\log27=3$, sehingga $2a-8=-2$.` },
{ t: 'Peluang', d: 2, q: `Dua mata dadu dilempar secara bersama. Peluang mata dadu berjumlah 7 dengan mata dadu kedua tidak lebih besar dari mata dadu pertama adalah ...`,
  o: ['$\\frac{7}{36}$', '$\\frac{1}{12}$', '$\\frac{1}{6}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'], a: 1,
  e: `Pasangan (dadu 1, dadu 2) berjumlah 7 dengan dadu 2 ≤ dadu 1: (4,3), (5,2), (6,1). Ada 3 dari 36 kemungkinan, jadi peluangnya $\\frac{3}{36}=\\frac1{12}$.` },
{ t: 'Barisan & deret', d: 3, q: `Diketahui suatu barisan aritmetika dengan nilai suku ke-7 adalah 41. Berapakah banyak suku pada barisan tersebut?
Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Suku ke-3 barisan tersebut adalah 17.
(2) Jumlah suku ke-2 dan suku ke-$n$ barisan tersebut adalah 100.`,
  o: DS, a: 2,
  e: `$U_7=a+6b=41$.
(1) saja: $a+2b=17$ memberi $b=6, a=5$, tetapi suku terakhir tidak diketahui, jadi banyak suku belum bisa ditentukan.
(2) saja: $U_2+U_n=100$, tetapi $a$ dan $b$ belum diketahui.
Bersama: $U_2=11$, sehingga $U_n=89=5+(n-1)6 \\Rightarrow n=15$. Keduanya bersama cukup.` },
{ t: 'Fungsi kuadrat', d: 2, q: `Diketahui grafik fungsi $f$ terbentuk dengan rumus $f(x)=x^2+9x-36$. Pernyataan yang benar ditunjukkan oleh nomor ...
(1) Titik potong terhadap sumbu $x$ adalah $(-3,0)$ dan $(12,0)$.
(2) Titik potong terhadap sumbu $y$ adalah $(0,-36)$.
(3) Sumbu simetri grafik fungsi tersebut adalah $x=7$.
(4) Nilai minimum dari grafik fungsi tersebut adalah $-\\frac{225}{4}$.`,
  o: NO4, a: 2,
  e: `$x^2+9x-36=(x+12)(x-3)$, akar $-12$ dan $3$, jadi (1) salah.
$f(0)=-36$, jadi (2) benar.
Sumbu simetri $x=-\\frac{9}{2}$, jadi (3) salah.
Nilai minimum $=-\\frac{D}{4a}=-\\frac{81+144}{4}=-\\frac{225}{4}$, jadi (4) benar.` },
{ t: 'Fungsi kuadrat', d: 2, q: `Diketahui grafik $g(x)=(x-2)^2-3$ digeser sejauh 1 satuan ke kiri dan 5 satuan ke atas menghasilkan grafik fungsi $y=f(x)$ yang memotong sumbu $y$ dengan ordinat 3. Perhatikan pernyataan berikut.
(1) Nilai minimum fungsi $f(x)$ adalah 2.
(2) Grafik fungsi $f(x)$ melalui titik $(-1,6)$.
(3) Fungsi $f(x)$ memiliki 2 akar berbeda.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: ['Benar, Benar, Benar', 'Benar, Benar, Salah', 'Benar, Salah, Salah', 'Salah, Benar, Salah', 'Salah, Salah, Benar'], a: 1,
  e: `Geser 1 ke kiri: ganti $x$ dengan $x+1$; geser 5 ke atas: tambah 5.
$f(x)=(x-1)^2+2$ (cek: $f(0)=3$ ✓).
(1) Minimum 2: benar. (2) $f(-1)=4+2=6$: benar. (3) $(x-1)^2+2>0$ selalu, tidak punya akar real: salah.` },
{ t: 'Peluang', d: 3, q: `Terdapat 2 buah kotak, yaitu kotak A dan kotak B. Kotak A berisi 7 bola putih dan 3 bola biru, sedangkan kotak B berisi 3 bola putih dan 2 bola biru. Dari setiap kotak masing-masing akan diambil satu bola secara acak.
Berdasarkan informasi di atas, berapakah banyak dari empat pernyataan berikut yang bernilai benar?
(1) Peluang terambilnya bola berwarna biru dari kedua kotak kurang dari $\\frac{2}{27}$.
(2) Peluang terambilnya bola berwarna putih dari kedua kotak kurang dari $\\frac45$.
(3) Peluang terambilnya bola berwarna sama pada kedua kotak lebih dari $\\frac38$.
(4) Peluang terambilnya bola berwarna berbeda pada kedua kotak adalah $\\frac{9}{20}$.`,
  o: ['0', '1', '2', '3', '4'], a: 2,
  e: `P(biru, biru) $=\\frac{3}{10}\\cdot\\frac25=\\frac{6}{50}=0{,}12$. Karena $\\frac{2}{27}\\approx0{,}074$, (1) salah.
P(putih, putih) $=\\frac7{10}\\cdot\\frac35=0{,}42<0{,}8$: (2) benar.
P(sama) $=0{,}12+0{,}42=0{,}54>0{,}375$: (3) benar.
P(beda) $=1-0{,}54=0{,}46\\neq0{,}45$: (4) salah.
Ada 2 pernyataan benar.` },
{ t: 'Kaidah pencacahan', d: 2, q: `Diketahui akan dibuat nomor antrean yang terdiri dari 3 angka dari bilangan asli kurang dari 8. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas P dan Q berikut yang benar?
| P | Q |
|---|---|
| Banyak nomor antrean jika bilangan yang terbentuk adalah bilangan genap | Banyak nomor antrean jika bilangan yang terbentuk kurang dari 400 |`,
  o: ['P lebih besar dari Q', 'P lebih kecil dari Q', 'P sama dengan Q', '2P sama dengan Q', 'Tidak dapat ditentukan karena informasi yang dibutuhkan tidak cukup'], a: 2,
  e: `Angka yang tersedia: 1–7 (boleh berulang, karena nomor antrean).
P: angka satuan genap (2, 4, 6): $7\\times7\\times3=147$.
Q: angka ratusan 1, 2, atau 3: $3\\times7\\times7=147$.
P = Q.` },
{ t: 'Persamaan garis', d: 2, q: `Diketahui garis $l$ dan $k$ saling tegak lurus. Garis $l$ memiliki gradien $-\\frac12$ dan berpotongan dengan garis $k$ di titik $(2,3)$. Koordinat titik berikut yang terletak pada garis $k$ ditunjukkan oleh nomor ...
(1) $(3,5)$
(2) $(-1,-3)$
(3) $(6,11)$
(4) $(2,5)$`,
  o: NO4, a: 0,
  e: `Gradien $k=2$ (tegak lurus: $m_1m_2=-1$). Garis $k$: $y-3=2(x-2)\\Rightarrow y=2x-1$.
$(3,5)$ ✓, $(-1,-3)$ ✓, $(6,11)$ ✓, $(2,5)$ ✗ (seharusnya $y=3$).` },
{ t: 'Geometri ruang', d: 3, img: 'assets/img/to1/pk10.png', q: `Sebuah kerucut dimasukkan ke dalam balok (seperti pada gambar). Luas permukaan balok diketahui sebesar 1.568 cm², sedangkan kerucut memiliki tinggi sama dengan tiga kali jari-jarinya.
Perhatikan pernyataan berikut.
(1) Panjang balok adalah 14 cm.
(2) Volume balok tersebut adalah 4.016 cm³.
(3) Volume balok tanpa kerucut adalah 3.038 cm³.
Nilai kebenaran pernyataan (1), (2), dan (3) berturut-turut adalah ...`,
  o: ['Benar, Benar, Benar', 'Benar, Salah, Benar', 'Benar, Benar, Salah', 'Salah, Salah, Benar', 'Salah, Benar, Salah'], a: 1,
  e: `Alas kerucut menyinggung sisi alas balok, jadi alas balok persegi bersisi $2r$, dan tinggi balok $=3r$.
Luas permukaan $=2(2r)^2+4(2r)(3r)=32r^2=1568\\Rightarrow r=7$.
(1) Panjang $=14$ cm: benar.
(2) Volume $=14\\cdot14\\cdot21=4.116$ cm³, bukan 4.016: salah.
(3) Volume kerucut $=\\frac13\\cdot\\frac{22}{7}\\cdot49\\cdot21=1.078$; $4.116-1.078=3.038$: benar.` },
{ t: 'Pertidaksamaan', d: 2, q: `Diketahui pertidaksamaan linear sebagai berikut.
$2x+5y\\le20 \\qquad 3x+8y\\ge14$
Pertidaksamaan tersebut memiliki solusi $x$ dan $y$. Hasil jumlah seluruh bilangan bulat $x$ yang memenuhi jika $y=2$ dengan $x<y$ adalah ...`,
  o: ['$-1$', '$0$', '$1$', '$3$', '$15$'], a: 2,
  e: `Untuk $y=2$: $2x+10\\le20\\Rightarrow x\\le5$ dan $3x+16\\ge14\\Rightarrow x\\ge-\\frac23$. Ditambah $x<2$, bilangan bulatnya 0 dan 1. Jumlah = 1.` },
{ t: 'Fungsi komposisi', d: 2, q: `Jika fungsi $f$ dan $g$ didefinisikan dengan $f(x)=2x-7$ dan $g(x)=x^2+2$, maka nilai dari
$$\\frac{(g\\circ f)(3)}{(g\\circ f\\circ g\\circ f)(3)}-(f\\circ g\\circ f)(3)=\\dots$$`,
  o: ['0', '1', '2', '3', '4'], a: 2,
  e: `$f(3)=-1$, $g(-1)=3$, jadi $(g\\circ f)(3)=3$.
$(f\\circ g\\circ f)(3)=f(3)=-1$, lalu $(g\\circ f\\circ g\\circ f)(3)=g(-1)=3$.
Hasil: $\\frac33-(-1)=2$.` },
{ t: 'Operasi bilangan', d: 2, q: `Diketahui operasi ⊠ dan ⊞ yang didefinisikan sebagai berikut.
$a\\boxtimes b=3a+|a-b|-2 \\qquad c\\boxplus d=\\dfrac{c}{d}-2d$
Berdasarkan definisi operasi di atas, nilai dari $2\\boxtimes(|6\\boxplus3|)$ adalah ...`,
  o: ['2', '6', '10', '14', '18'], a: 1,
  e: `$6\\boxplus3=\\frac63-6=-4$, maka $|-4|=4$.
$2\\boxtimes4=3(2)+|2-4|-2=6+2-2=6$.` },
{ t: 'Trigonometri', d: 3, q: `Diketahui $\\sin A=\\frac34$ dengan sudut $A$ terletak di kuadran II. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas P dan Q berikut yang benar?
| P | Q |
|---|---|
| $\\cos^2 2A$ | $\\dfrac{2\\tan A}{\\sec A}$ |`,
  o: ['$P>Q$', '$P<Q$', '$P=Q$', 'Tidak dapat ditentukan karena informasi yang dibutuhkan tidak cukup'], a: 1,
  e: `$\\cos2A=1-2\\sin^2A=1-\\frac{18}{16}=-\\frac18$, sehingga $P=\\frac1{64}$.
$Q=\\dfrac{2\\tan A}{\\sec A}=2\\tan A\\cos A=2\\sin A=\\frac32$.
Jadi $P<Q$.` },
{ t: 'Statistika', d: 2, q: `Kepala posyandu melakukan pendataan terhadap berat badan 10 orang anak. Tujuh orang di antaranya memiliki berat badan 18, 16, 15, 18, 20, 22, dan 21 kg. Dari data berat badan 10 orang tersebut, nilai median terkecil yang mungkin adalah ...`,
  o: ['15', '16', '17', '18', '19'], a: 2,
  e: `Urutkan tujuh data: 15, 16, 18, 18, 20, 21, 22. Median 10 data = rata-rata data ke-5 dan ke-6. Agar median sekecil mungkin, tiga data lain dibuat lebih kecil dari 15, sehingga urutannya: x, x, x, 15, 16, 18, 18, 20, 21, 22.
Median $=\\frac{16+18}{2}=17$.` },
{ t: 'Kecukupan data', d: 3, img: 'assets/img/to1/pk16.png', q: `Perhatikan gambar berikut ini!
Diketahui persegi ABCD memuat persegi EFGH di dalamnya dengan titik sudut berada tepat di tengah sisi-sisi persegi ABCD. Kemudian, di dalamnya lagi terdapat persegi IJKL yang titik sudutnya berada di tengah sisi-sisi persegi EFGH. Berapakah luas daerah yang diarsir?
Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Luas persegi ABCD adalah 64 cm².
(2) Panjang garis JL adalah 3 cm.`,
  o: DS, a: 3,
  e: `Persegi yang titik sudutnya di tengah sisi persegi lain luasnya setengah. Jadi [EFGH] = ½[ABCD], [IJKL] = ¼[ABCD], dan luas arsir = [EFGH] − [IJKL] = ¼[ABCD] = [IJKL].
(1) saja: arsir = ¼ × 64 = 16 cm². Cukup.
(2) saja: JL diagonal IJKL, luas IJKL = ½ × 3² = 4,5 cm² = luas arsir. Cukup.
Masing-masing cukup.` },
{ t: 'Matriks', d: 2, q: `Diketahui matriks $A=\\begin{pmatrix}2&-1\\\\x&5\\end{pmatrix}$ dan $B=\\begin{pmatrix}4&-3\\\\2&-2\\end{pmatrix}$. Jika $|A^TB^{-1}|=-4$, maka nilai $x=\\dots$`,
  o: ['$3$', '$2$', '$0$', '$-2$', '$-3$'], a: 3,
  e: `$|A^TB^{-1}|=\\dfrac{|A|}{|B|}$. $|A|=10+x$, $|B|=-8+6=-2$.
$\\dfrac{10+x}{-2}=-4\\Rightarrow10+x=8\\Rightarrow x=-2$.` },
{ t: 'Logika algoritma', d: 2, img: 'assets/img/to1/pk18.png', q: `Perhatikan flowchart berikut untuk menjawab soal nomor 18–20!
Keterangan: KPK$(y,z)$ menyatakan kelipatan persekutuan terkecil $y$ dan $z$. Nilai $m$ dan $n$ merupakan bilangan asli yang memenuhi kedua kondisi berikut.
• Jika input $x=2$, maka nilai $w=4$.
• Jika input $x=6$, maka nilai $w=30$.
Jika nilai yang diinput $x=2$, maka nilai $n$ adalah ...`,
  o: ['1', '2', '3', '4', '5'], a: 1,
  e: `$x=2\\Rightarrow y=7$, tidak habis dibagi 3, maka $w=\\frac{2y-3x}{n}=\\frac{14-6}{n}=\\frac8n=4$, sehingga $n=2$.` },
{ t: 'Logika algoritma', d: 3, img: 'assets/img/to1/pk18.png', q: `(Gunakan flowchart soal nomor 18.) Jika nilai yang diinput $x=6$, maka nilai $m$ adalah ...`,
  o: ['2', '3', '6', '8', '10'], a: 3,
  e: `$x=6\\Rightarrow y=15$, habis dibagi 3, maka $z=\\frac{2(15)}{3}-m=10-m$ dan $w=\\text{KPK}(15,z)=30$.
$z$ harus pembagi 30 yang membuat KPK dengan 15 sama dengan 30: $z\\in\\{2,6,10,30\\}$, sehingga $m\\in\\{8,4,0,-20\\}$. Bilangan asli di pilihan jawaban: $m=8$ (cek: $z=2$, KPK(15, 2) = 30 ✓).` },
{ t: 'Logika algoritma', d: 2, img: 'assets/img/to1/pk18.png', q: `(Gunakan flowchart soal nomor 18.) Jika nilai yang diinput $x=8$, maka nilai $w$ adalah ...`,
  o: ['4', '5', '6', '7', '8'], a: 3,
  e: `$x=8\\Rightarrow y=19$, tidak habis dibagi 3, maka $w=\\frac{2(19)-3(8)}{n}=\\frac{14}{2}=7$ (dengan $n=2$ dari soal 18).` }
];
