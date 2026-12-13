/* Timeline Program Learning Camp Perintis 2027 (revisi: Try Out 1 → 19–20 Des 2026, kelas Learning Camp 07.30–16.05).
   jenis: acara | belajar | tryout | minat | utbk. mulai/akhir (YYYY-MM-DD) dipakai untuk menandai agenda yang sedang/akan berjalan. */
window.TIMELINE = {
  judul: 'Learning Camp Perintis 2027',
  ring: 'Grand Opening 5 Des 2026 → Grand Closing 8 Mei 2027 · Try Out 1 19–20 Des 2026',
  chip: ['Learning Camp 1 & 2', '10 Pekan Belajar', '8 Try Out', 'Daring penuh'],
  fase: [
    { no: '01', judul: 'Desember 2026', sub: 'Pembukaan, fondasi & Try Out awal',
      catatan: '<b>Hari Learning Camp:</b> 07.30–16.05 WIB. <b>Hari pekanan:</b> 08.00 spiritual morning · 09.00–12.00 materi pengajar · 13.00–16.00 drilling soal bersama tutor. Seluruh kegiatan daring lewat Zoom.',
      ev: [
        { tgl: 'Sab, 5 Des', mulai: '2026-12-05', jam: '08.00–12.00', nama: 'Grand Opening Learning Camp Perintis 2027', ket: 'Hadir bersama kelompok', jenis: 'acara' },
        { tgl: 'Sel–Jum, 15–18 Des', mulai: '2026-12-15', akhir: '2026-12-18', jam: '20.00–21.30', nama: 'Kelas Dasar · 4 malam', ket: 'PK dan Penalaran Matematika', jenis: 'belajar', link: '#belajar/kd' },
        { tgl: 'Sab–Min, 19–20 Des', mulai: '2026-12-19', akhir: '2026-12-20', jam: 'fleksibel', nama: 'Try Out 1', ket: 'Dikerjakan 3 jam, sekali duduk', jenis: 'tryout', link: '#tryout' },
        { tgl: 'Sen, 21 Des – Jum, 1 Jan', mulai: '2026-12-21', akhir: '2027-01-01', jam: '07.30–16.05', nama: 'Learning Camp 1 · 12 hari', ket: 'Materi pagi, drilling soal sore', jenis: 'belajar', link: '#belajar/lc1' }
      ] },
    { no: '02', judul: 'Januari 2027', sub: 'Pekan belajar dimulai',
      catatan: '<b>Try Out</b> dikerjakan daring dalam rentang tanggal yang tertera, sekali duduk. Pekan belajar berlangsung Sabtu atau Minggu.',
      ev: [
        { tgl: 'Sab, 2 Jan', mulai: '2027-01-02', jam: '24 jam', nama: 'Try Out 2', ket: 'Dikerjakan 3 jam, sekali duduk', jenis: 'tryout', link: '#tryout' },
        { tgl: 'Sab, 9 Jan', mulai: '2027-01-09', jam: '08.00–16.00', nama: 'Pekan 1', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: '10–16 Jan', mulai: '2027-01-10', akhir: '2027-01-16', jam: 'fleksibel', nama: 'Asesmen minat & bakat', ket: 'Isi dengan jujur', jenis: 'minat', link: '#psikotes' },
        { tgl: 'Min, 17 Jan', mulai: '2027-01-17', jam: '08.00–16.00', nama: 'Pekan 2', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: '17–19 Jan', mulai: '2027-01-17', akhir: '2027-01-19', jam: 'fleksibel', nama: 'Try Out 3', jenis: 'tryout', link: '#tryout' },
        { tgl: 'Sab, 23 Jan', mulai: '2027-01-23', jam: '08.00–16.00 · 20.00–22.00', nama: 'Pekan 3 · Motivasi Akbar 1', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: 'Sab, 30 Jan', mulai: '2027-01-30', jam: '08.00–16.00', nama: 'Pekan 4', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: '31 Jan – 2 Feb', mulai: '2027-01-31', akhir: '2027-02-02', jam: 'fleksibel', nama: 'Try Out 4', jenis: 'tryout', link: '#tryout' }
      ] },
    { no: '03', judul: 'Februari 2027', sub: 'Ramadan mulai Pekan 6',
      catatan: '<b>Format Ramadan (Pekan 6–9):</b> 08.00–08.30 spiritual morning · 08.30–11.30 materi · 13.00–15.00 drilling. Acara malam mulai 20.30.',
      ev: [
        { tgl: 'Mulai Februari', mulai: '2027-02-01', jam: 'jadwal resmi', nama: 'Pendaftaran akun SNPMB & UTBK-SNBT', ket: 'Ikuti jadwal resmi SNPMB', jenis: 'utbk' },
        { tgl: 'Sab, 6 Feb', mulai: '2027-02-06', jam: '08.00–16.00', nama: 'Pekan 5', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: 'Min, 7 Feb', mulai: '2027-02-07', jam: '19.30–21.00', nama: 'Webinar hasil asesmen & strategi memilih prodi', jenis: 'minat' },
        { tgl: 'Min, 14 Feb', mulai: '2027-02-14', jam: '08.00–15.00', nama: 'Pekan 6 · format Ramadan', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: '14–16 Feb', mulai: '2027-02-14', akhir: '2027-02-16', jam: 'fleksibel', nama: 'Try Out 5', jenis: 'tryout', link: '#tryout' },
        { tgl: 'Sab, 20 Feb', mulai: '2027-02-20', jam: '08.00–15.00 · 20.30–22.30', nama: 'Pekan 7 · Motivasi Akbar 2', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: 'Min, 28 Feb', mulai: '2027-02-28', jam: '08.00–15.00', nama: 'Pekan 8', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: '28 Feb – 5 Mar', mulai: '2027-02-28', akhir: '2027-03-05', jam: 'fleksibel', nama: 'Try Out 6', jenis: 'tryout', link: '#tryout' }
      ] },
    { no: '04', judul: 'Maret 2027', sub: 'Pemantapan & Learning Camp 2',
      catatan: '<b>Pekan 9 & 10</b> tetap berjalan di masa libur Lebaran. Siapkan koneksi cadangan bila mudik.',
      ev: [
        { tgl: 'Sab, 6 Mar', mulai: '2027-03-06', jam: '08.00–15.00', nama: 'Pekan 9', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: 'Min, 14 Mar', mulai: '2027-03-14', jam: '08.00–16.00', nama: 'Pekan 10', jenis: 'belajar', link: '#belajar/pekanan' },
        { tgl: '14–19 Mar', mulai: '2027-03-14', akhir: '2027-03-19', jam: 'fleksibel', nama: 'Try Out 7', jenis: 'tryout', link: '#tryout' },
        { tgl: '16–26 Mar', mulai: '2027-03-16', akhir: '2027-03-26', jam: 'per kelompok', nama: 'Konsultasi prodi', ket: 'Tentukan pilihan prodi', jenis: 'minat' },
        { tgl: 'Min, 28 Mar – Sab, 3 Apr', mulai: '2027-03-28', akhir: '2027-04-03', jam: '07.30–16.05', nama: 'Learning Camp 2 · 7 hari', ket: 'Klinik topik lemah & simulasi', jenis: 'belajar', link: '#belajar/lc2' }
      ] },
    { no: '05', judul: 'April – Mei 2027', sub: 'Menuju UTBK & penutupan',
      catatan: '<b>Jadwal UTBK</b> masih perkiraan dan akan diperbarui mengikuti pengumuman resmi SNPMB.',
      ev: [
        { tgl: 'Min, 4 Apr', mulai: '2027-04-04', jam: '2 sesi · 20.00–22.00', nama: 'Try Out Final · Motivasi Akbar 3', ket: 'TO Final serentak', jenis: 'tryout' },
        { tgl: '5–9 Apr', mulai: '2027-04-05', akhir: '2027-04-09', jam: 'bila didaftarkan', nama: 'Konsultasi prodi lanjutan', ket: 'Finalkan pilihan prodi', jenis: 'minat' },
        { tgl: '11–20 Apr', mulai: '2027-04-11', akhir: '2027-04-20', jam: '', nama: 'Persiapan menuju UTBK', ket: 'Cetak kartu, cek lokasi & dokumen', jenis: 'utbk' },
        { tgl: '21–30 Apr', mulai: '2027-04-21', akhir: '2027-04-30', jam: 'sesuai kartu', nama: 'UTBK-SNBT 2027 (perkiraan)', ket: 'Menunggu jadwal resmi SNPMB', jenis: 'utbk' },
        { tgl: '1–7 Mei', mulai: '2027-05-01', akhir: '2027-05-07', jam: '', nama: 'Survei pasca-UTBK', jenis: 'utbk' },
        { tgl: 'Sab, 8 Mei', mulai: '2027-05-08', jam: '08.00–12.00', nama: 'Grand Closing & Apresiasi', ket: 'Penyerahan sertifikat', jenis: 'acara' }
      ] }
  ]
};
