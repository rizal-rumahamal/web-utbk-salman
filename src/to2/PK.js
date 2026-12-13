const KD5 = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'];
const PQ4 = ['P > Q', 'Q > P', 'P = Q', 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas'];
T.Q.PK = [
{ t: 'Eksponen', d: 2, q: `Nilai dari $\\dfrac{8^{\\frac23}\\cdot27^{\\frac13}}{16^{\\frac14}}$ adalah ...`,
  o: ['3', '4', '6', '8', '12'], a: 2,
  e: `$8^{\\frac23}=4$, $27^{\\frac13}=3$, $16^{\\frac14}=2$. Hasil $\\dfrac{4\\cdot3}{2}=6$.` },
{ t: 'Logaritma', d: 2, q: `Nilai dari $\\,{}^2\\log12-\\,{}^2\\log3+\\,{}^3\\log9$ adalah ...`,
  o: ['2', '3', '4', '5', '6'], a: 2,
  e: `$\\,{}^2\\log\\dfrac{12}3=\\,{}^2\\log4=2$, ditambah $\\,{}^3\\log9=2$. Hasil 4.` },
{ t: 'SPLDV', d: 1, q: `Jika $x+2y=8$ dan $3x-y=3$, maka nilai $xy$ adalah ...`,
  o: ['4', '5', '6', '8', '9'], a: 2,
  e: `Dari persamaan kedua $y=3x-3$. Substitusi: $x+6x-6=8$, $x=2$, $y=3$. $xy=6$.` },
{ t: 'Persamaan kuadrat', d: 2, q: `Jika $x_1$ dan $x_2$ adalah akar-akar $x^2-5x+3=0$, maka $x_1^2+x_2^2=$ ...`,
  o: ['16', '19', '22', '25', '31'], a: 1,
  e: `$x_1+x_2=5$, $x_1x_2=3$. $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=25-6=19$.` },
{ t: 'Pertidaksamaan', d: 2, q: `Himpunan penyelesaian $x^2-x-12>0$ adalah ...`,
  o: ['$-3<x<4$', '$x<-3$ atau $x>4$', '$x<-4$ atau $x>3$', '$-4<x<3$', '$x>4$'], a: 1,
  e: `$(x-4)(x+3)>0$. Positif di luar akar: $x<-3$ atau $x>4$.` },
{ t: 'Fungsi komposisi', d: 2, q: `Diketahui $f(x)=x^2+1$ dan $g(x)=2x-3$. Rumus $(f\\circ g)(x)$ adalah ...`,
  o: ['$2x^2-1$', '$4x^2-12x+10$', '$4x^2-12x+9$', '$2x^2+2x-2$', '$4x^2+10$'], a: 1,
  e: `$(2x-3)^2+1=4x^2-12x+9+1=4x^2-12x+10$. Pilihan A adalah $(g\\circ f)(x)$.` },
{ t: 'Fungsi invers', d: 3, q: `Jika $f(x)=\\dfrac{2x+3}{x-1}$ dengan $x\\ne1$, maka $f^{-1}(x)=$ ...`,
  o: ['$\\dfrac{x+3}{x-2}$', '$\\dfrac{x-3}{x+2}$', '$\\dfrac{x-1}{2x+3}$', '$\\dfrac{2x-3}{x+1}$', '$\\dfrac{x+3}{2-x}$'], a: 0,
  e: `$y(x-1)=2x+3\\Rightarrow yx-y=2x+3\\Rightarrow x(y-2)=y+3\\Rightarrow x=\\dfrac{y+3}{y-2}$. Jadi $f^{-1}(x)=\\dfrac{x+3}{x-2}$.` },
{ t: 'Barisan aritmetika', d: 2, q: `Suku ke-2 dan ke-5 suatu barisan aritmetika berturut-turut 7 dan 16. Suku ke-20 barisan itu adalah ...`,
  o: ['58', '60', '61', '64', '67'], a: 2,
  e: `$b=\\dfrac{16-7}3=3$, $a=4$. $U_{20}=4+19\\cdot3=61$.` },
{ t: 'Deret geometri', d: 2, q: `Suku pertama deret geometri adalah 2 dan suku keempatnya 54. Jumlah lima suku pertamanya adalah ...`,
  o: ['162', '242', '244', '484', '486'], a: 1,
  e: `$r^3=27$, $r=3$. $S_5=\\dfrac{2(3^5-1)}{3-1}=243-1=242$.` },
{ t: 'Persamaan garis', d: 1, q: `Titik potong garis $2x+y=7$ dan $x-y=2$ adalah ...`,
  o: ['$(1,5)$', '$(2,3)$', '$(3,1)$', '$(4,-1)$', '$(3,-1)$'], a: 2,
  e: `Jumlahkan: $3x=9$, $x=3$, $y=1$.` },
{ t: 'Lingkaran', d: 2, q: `Persamaan lingkaran yang berpusat di $(2,-1)$ dan berjari-jari 3 adalah ...`,
  o: ['$x^2+y^2-4x+2y-4=0$', '$x^2+y^2+4x-2y-4=0$', '$x^2+y^2-4x+2y+4=0$', '$x^2+y^2-4x-2y-4=0$', '$x^2+y^2-2x+y-9=0$'], a: 0,
  e: `$(x-2)^2+(y+1)^2=9\\Rightarrow x^2-4x+4+y^2+2y+1-9=0\\Rightarrow x^2+y^2-4x+2y-4=0$.` },
{ t: 'Statistika', d: 2, q: `Data 7, 8, $x$, 10, 12 memiliki rata-rata 9. Median data tersebut adalah ...`,
  o: ['7', '8', '9', '10', '8,5'], a: 1,
  e: `Jumlah $45$, sehingga $x=8$. Data terurut 7, 8, 8, 10, 12. Median 8.` },
{ t: 'Peluang', d: 2, q: `Tiga keping uang logam dilempar bersamaan. Peluang muncul tepat dua sisi gambar adalah ...`,
  o: ['$\\dfrac18$', '$\\dfrac14$', '$\\dfrac38$', '$\\dfrac12$', '$\\dfrac58$'], a: 2,
  e: `Ruang sampel 8. Tepat dua gambar: GGA, GAG, AGG, yaitu 3. Peluang $\\frac38$.` },
{ t: 'Kaidah pencacahan', d: 3, q: `Lima orang duduk mengelilingi meja bundar. Jika dua orang tertentu harus selalu duduk berdampingan, banyak susunan duduk yang mungkin adalah ...`,
  o: ['6', '12', '24', '48', '120'], a: 1,
  e: `Anggap dua orang itu satu unit: 4 unit melingkar $(4-1)!=6$. Keduanya dapat bertukar tempat: $\\times2$. Total 12.` },
{ t: 'Perbandingan kuantitatif', d: 2, q: `P = $2^{10}$
Q = $10^3$
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 0,
  e: `$2^{10}=1.024>1.000$. Jadi P > Q.` },
{ t: 'Perbandingan kuantitatif', d: 3, q: `$0<x<1$.
P = $x^2$
Q = $\\sqrt x$
Hubungan P dan Q yang tepat adalah ...`,
  o: PQ4, a: 1,
  e: `Untuk $0<x<1$, pangkat lebih besar membuat bilangan lebih kecil: $x^2<x<\\sqrt x$. Contoh $x=\\frac14$: $P=\\frac1{16}$, $Q=\\frac12$. Jadi Q > P.` },
{ t: 'Kecukupan data', d: 2, q: `Berapakah nilai $a$?
(1) $a^2=9$
(2) $a>0$`,
  o: KD5, a: 2,
  e: `(1) memberi $a=3$ atau $a=-3$. (2) hanya tanda. Bersama: $a=3$.` },
{ t: 'Kecukupan data', d: 2, q: `Berapakah rata-rata nilai lima siswa?
(1) Jumlah nilai kelima siswa adalah 400.
(2) Nilai tertinggi 95 dan nilai terendah 65.`,
  o: KD5, a: 0,
  e: `(1) langsung memberi rata-rata $80$. (2) tidak cukup karena tiga nilai lain tidak diketahui.` },
{ t: 'Nilai mutlak', d: 3, k: 'is', q: `Jumlah semua bilangan bulat $x$ yang memenuhi $|x-2|\\le3$ adalah ...`,
  a: 14,
  e: `$-3\\le x-2\\le3\\Rightarrow-1\\le x\\le5$. Jumlah $-1+0+1+2+3+4+5=14$.` },
{ t: 'Fungsi kuadrat', d: 3, k: 'bs', q: `Diketahui $f(x)=-x^2+4x+5$. Tentukan Benar atau Salah setiap pernyataan.`,
  st: ['Grafik $f$ memotong sumbu $y$ di titik $(0,5)$.', 'Nilai maksimum $f$ adalah 9.', 'Grafik $f$ memotong sumbu $x$ di $x=1$ dan $x=5$.', '$f(x)>0$ untuk $-1<x<5$.'],
  a: [true, true, false, true],
  e: `$f(0)=5$. Puncak $x=2$, $f(2)=9$. $-x^2+4x+5=0\\iff(x-5)(x+1)=0$, akar $-1$ dan $5$, bukan 1. Grafik terbuka ke bawah sehingga positif di antara akar.` }
];
