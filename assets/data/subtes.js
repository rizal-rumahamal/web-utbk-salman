/* Struktur UTBK SNBT (mengikuti rincian SNPMB 2026, dipakai untuk 2027 sampai ada perubahan resmi).
   Urutan di sini = urutan pengerjaan Try Out. n = jumlah soal, m = durasi menit. */
window.SUBTES = [
  { id: 'PU',  kel: 'TPS', nama: 'Penalaran Umum', n: 30, m: 30, warna: '#1273b8',
    ring: 'Penalaran induktif, deduktif, dan kuantitatif (masing-masing 10 soal).' },
  { id: 'PPU', kel: 'TPS', nama: 'Pengetahuan dan Pemahaman Umum', n: 20, m: 15, warna: '#0e7fa6',
    ring: 'Makna kata dan kalimat, hubungan antarparagraf, dan pemahaman isi teks.' },
  { id: 'PBM', kel: 'TPS', nama: 'Pemahaman Bacaan dan Menulis', n: 20, m: 25, warna: '#2a6fb0',
    ring: 'Kalimat efektif, ejaan (EYD V), diksi, kepaduan paragraf, dan penyuntingan teks.' },
  { id: 'PK',  kel: 'TPS', nama: 'Pengetahuan Kuantitatif', n: 20, m: 20, warna: '#16609a',
    ring: 'Aljabar, fungsi, bilangan, geometri, statistika, peluang, dan kecukupan data.' },
  { id: 'LBI', kel: 'Literasi', nama: 'Literasi dalam Bahasa Indonesia', n: 30, m: 42.5, warna: '#0a6a8f',
    ring: 'Memahami, menganalisis, dan mengevaluasi teks sastra dan informasi.' },
  { id: 'LBE', kel: 'Literasi', nama: 'Literasi dalam Bahasa Inggris', n: 20, m: 20, warna: '#1f5f99',
    ring: 'Reading comprehension: main idea, detail, inference, vocabulary, purpose, and tone.' },
  { id: 'PM',  kel: 'Literasi', nama: 'Penalaran Matematika', n: 20, m: 42.5, warna: '#0b4f7c',
    ring: 'Matematika dalam konteks sehari-hari: bilangan, aljabar, geometri, data, dan peluang.' }
];
window.MATERI = window.MATERI || {};
window.TO_DATA = window.TO_DATA || {};
window.TO_LIST = [
  { n: 1, judul: 'Try Out 1', ket: 'Paket utama Learning Camp Salman (160 soal).' },
  { n: 2, judul: 'Try Out 2', ket: 'Fokus penalaran dan literasi data.' },
  { n: 3, judul: 'Try Out 3', ket: 'Teks lebih panjang, soal kompleks benar/salah.' },
  { n: 4, judul: 'Try Out 4', ket: 'Level HOTS tinggi, banyak soal analisis.' },
  { n: 5, judul: 'Try Out 5', ket: 'Simulasi akhir menjelang UTBK.' }
];
