/* Pengaturan Learning Camp Salman.
   Kosongkan SUPABASE_URL untuk mode demo (tanpa login, riwayat disimpan di perangkat).
   Anon key Supabase aman ditaruh di sini karena data dilindungi Row Level Security.
   JANGAN taruh service_role key atau kunci rahasia lain di file ini. */
window.APP_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  SITE_URL: '',
  NAMA: 'Learning Camp Salman',
  UTBK_DATE: '2027-04-21T07:00:00+07:00', // perkiraan; sesuaikan begitu jadwal resmi SNPMB 2027 terbit
  // batas status pilihan prodi di hasil Try Out (selisih skor terhadap passing grade)
  ZONA_AMAN: 25,      // skor >= PG + 25  → Aman
  ZONA_KOMPETITIF: 25 // PG - 25 <= skor < PG → Kompetitif (masih berpeluang)
};
