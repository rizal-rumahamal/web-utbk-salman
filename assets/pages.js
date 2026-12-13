/* Halaman umum: masuk/daftar, beranda, riwayat, akun. File terakhir: menjalankan aplikasi. */
(() => {
const { $, esc, page, local, ROUTES, API, S, ONLINE, toast, fmtDate, fmtTime, num, cfg, paintMe } = APP;

function countdown() {
  const d = new Date(cfg.UTBK_DATE) - Date.now(); if (!(d > 0)) return '';
  return `<span class="cdown">⏳ ${Math.ceil(d / 864e5)} hari menuju UTBK SNBT 2027 (perkiraan)</span>`;
}

ROUTES.masuk = () => {
  if (S.user) { location.hash = 'beranda'; return; }
  const app = page(`<div class="auth">
  <section class="hero"><img src="assets/brand/rumah-amal-salman.svg" alt="Rumah Amal Salman" style="height:46px;width:auto;margin-bottom:14px;display:block">${countdown()}<h1>Learning Camp Salman</h1><p>Belajar UTBK SNBT dari materi sampai Try Out. Tujuh subtes lengkap dengan contoh dan latihan soal HOTS, 5 paket Try Out dengan cek passing grade 3 prodi pilihan, serta psikotes minat bakat untuk rekomendasi jurusan.</p></section>
  <section class="card">${ONLINE ? `
    <div class="atabs"><button data-t="in" class="on">Masuk</button><button data-t="up">Daftar</button></div>
    <p class="msg hide" id="aMsg" style="margin-bottom:12px"></p>
    <form class="stack" id="fIn"><label class="f">Email<input class="i" id="iE" type="email" required autocomplete="email"></label><label class="f">Kata sandi<input class="i" id="iP" type="password" required autocomplete="current-password"></label><button class="btn pri block">Masuk</button><button type="button" class="btn ghost block" id="lupa">Lupa kata sandi?</button></form>
    <form class="stack hide" id="fUp"><label class="f">Nama lengkap<input class="i" id="uN" required maxlength="80"></label><label class="f">Asal sekolah<input class="i" id="uS" maxlength="100"></label><label class="f">Email<input class="i" id="uE" type="email" required></label><label class="f">Kata sandi (min. 8 karakter)<input class="i" id="uP" type="password" minlength="8" required></label><button class="btn pri block">Daftar</button><p class="small mute">Kami mengirim tautan verifikasi ke email Anda.</p></form>`
    : `<h2 style="color:var(--deep);margin-bottom:6px">Mulai belajar</h2><p class="mute" style="margin-bottom:16px">Isi nama Anda. Riwayat belajar disimpan di perangkat ini.</p>
    <form class="stack" id="fDemo"><label class="f">Nama lengkap<input class="i" id="dN" required maxlength="80" autocomplete="name"></label><label class="f">Asal sekolah (opsional)<input class="i" id="dS" maxlength="100"></label><button class="btn pri block">Masuk</button></form>`}
  </section></div>
  <section class="sec"><h2>Yang ada di Learning Camp Salman</h2><div class="cards">
    <div class="tile"><span class="badge">7</span><h3>Materi 7 subtes</h3><p>PU, PPU, PBM, PK, Literasi Bahasa Indonesia, Literasi Bahasa Inggris, dan Penalaran Matematika, per topik sesuai kisi-kisi terbaru.</p></div>
    <div class="tile"><span class="badge">✎</span><h3>Contoh &amp; latihan HOTS</h3><p>Setiap topik punya contoh soal berpembahasan dan latihan yang langsung dinilai.</p></div>
    <div class="tile"><span class="badge">TO</span><h3>5 paket Try Out</h3><p>160 soal per paket, waktu per subtes seperti UTBK, skor 200–1000, dan cek lolos di 3 prodi pilihan.</p></div>
    <div class="tile"><span class="badge">★</span><h3>Psikotes minat bakat</h3><p>Tes RIASEC dan kecerdasan majemuk untuk rekomendasi jurusan sesuai minat dan skor.</p></div>
  </div></section><footer class="foot">© Learning Camp Salman</footer>`);
  const msg = (t, k = 'err') => { const m = app.querySelector('#aMsg'); m.className = 'msg ' + k; m.textContent = t; };
  if (!ONLINE) {
    app.querySelector('#fDemo').onsubmit = async (e) => { e.preventDefault(); await API.updateProfile(app.querySelector('#dN').value.trim(), app.querySelector('#dS').value.trim()); const s = await API.session(); S.user = s.user; S.profile = await API.profile(s.user); paintMe(); location.hash = S.after || 'beranda'; };
    return;
  }
  app.querySelectorAll('.atabs button').forEach(b => b.onclick = () => { app.querySelectorAll('.atabs button').forEach(x => x.classList.toggle('on', x === b)); app.querySelector('#fIn').classList.toggle('hide', b.dataset.t !== 'in'); app.querySelector('#fUp').classList.toggle('hide', b.dataset.t !== 'up'); });
  app.querySelector('#fIn').onsubmit = async (e) => { e.preventDefault(); try { await API.signIn(app.querySelector('#iE').value.trim(), app.querySelector('#iP').value); } catch (er) { msg(/invalid/i.test(er.message) ? 'Email atau kata sandi salah.' : /confirm/i.test(er.message) ? 'Email belum diverifikasi. Cek kotak masuk Anda.' : er.message); } };
  app.querySelector('#fUp').onsubmit = async (e) => { e.preventDefault(); try { await API.signUp(app.querySelector('#uN').value.trim(), app.querySelector('#uE').value.trim(), app.querySelector('#uP').value, app.querySelector('#uS').value.trim()); msg('Pendaftaran berhasil. Buka email Anda dan klik tautan verifikasi.', 'ok'); } catch (er) { msg(er.message); } };
  app.querySelector('#lupa').onclick = async () => { const em = app.querySelector('#iE').value.trim(); if (!em) return msg('Isi email Anda dulu.'); try { await API.forgot(em); msg('Tautan atur ulang kata sandi sudah dikirim ke email Anda.', 'ok'); } catch (er) { msg(er.message); } };
};

ROUTES.beranda = async () => {
  const h = await API.myAttempts().catch(() => []);
  const to = h.filter(a => a.kind === 'TO'), last = to[0], mp = local.get('lcsMateri', {}), psi = local.get('lcsPsi', {});
  const nama = (S.profile?.full_name || 'Peserta').split(' ')[0];
  page(`<section class="hero">${countdown()}<h1>Halo, ${esc(nama)}! Siap taklukkan UTBK?</h1><p>Mulai dari materi per subtes, kuatkan dengan latihan HOTS, lalu ukur kemampuan lewat Try Out dan cocokkan skor dengan 3 prodi impian Anda.</p>
  <div class="row"><a class="btn pri" href="#materi">Belajar materi</a><a class="btn" href="#tryout">Kerjakan Try Out</a><a class="btn" href="#psikotes">Psikotes minat bakat</a></div></section>
  ${(() => { const ag = BELAJAR_UI.agenda(3); return ag.length ? `<section class="sec"><h2>Agenda Learning Camp</h2><div class="agenda">${ag.map(e => `<a class="ag" href="${e.link || '#timeline'}" style="--c:${BELAJAR_UI.JENIS[e.jenis][1]}"><span>${esc(e.tgl)}${BELAJAR_UI.status(e) === 'kini' ? ' · <b>sedang berlangsung</b>' : ''}</span><b>${esc(e.nama)}</b><small>${esc(e.jam || '')}</small></a>`).join('')}</div><a class="small" href="#timeline">Lihat timeline lengkap →</a></section>` : ''; })()}
  <section class="sec"><h2>Progres Anda</h2><div class="stat">
    <div><b>${Object.keys(mp).length}</b><span>topik sudah dilatih</span></div>
    <div><b>${to.length}</b><span>Try Out dikerjakan</span></div>
    <div><b>${last ? num(last.score, 1) : '–'}</b><span>skor Try Out terakhir</span></div>
    <div><b>${to.length ? num(Math.max(...to.map(a => a.score)), 1) : '–'}</b><span>skor tertinggi</span></div>
    <div><b>${psi.minat ? psi.minat.kode : '–'}</b><span>kode minat RIASEC</span></div>
  </div></section>
  ${last ? `<section class="sec"><h2>Try Out terakhir</h2><a class="tile" href="#hasil/${last.id}" style="max-width:640px"><h3>${esc(last.title)} · ${num(last.score, 1)}</h3><p>${(last.detail?.prodi || []).map(p => `${esc(p.prodi)} ${esc(p.kampus)} (PG ${p.pg}): <b>${PG.status(last.score, p.pg).t}</b>`).join('<br>')}</p><span class="meta">Lihat hasil &amp; pembahasan →</span></a></section>` : ''}
  <section class="sec"><h2>Subtes UTBK SNBT</h2><div class="cards">${SUBTES.map(s => `<a class="tile" href="#materi/${s.id}"><span class="badge" style="background:${s.warna}">${s.id}</span><h3>${esc(s.nama)}</h3><span class="meta">${s.n} soal · ${String(s.m).replace('.', ',')} menit</span></a>`).join('')}</div></section>
  <footer class="foot">Learning Camp Salman · Passing grade: prediksi Zypia 2027, bukan nilai resmi SNPMB.</footer>`);
};

ROUTES.riwayat = async () => {
  const h = await API.myAttempts();
  page(`<div class="phead"><div><h1>Riwayat</h1><p>Semua Try Out dan psikotes yang sudah Anda kerjakan.</p></div></div>
  ${h.length ? `<div class="card" style="padding:0;overflow:auto"><table class="hist"><thead><tr><th>Tanggal</th><th>Tes</th><th>Skor</th><th>Durasi</th><th></th></tr></thead><tbody>${h.map(a => `<tr><td>${fmtDate(a.created_at)}</td><td><b>${esc(a.title)}</b></td><td>${a.kind === 'TO' ? num(a.score, 1) : a.detail?.kode || '–'}</td><td>${a.duration_sec ? fmtTime(a.duration_sec) : '–'}</td><td>${a.kind === 'TO' ? `<a class="btn sm" href="#hasil/${a.id}">Hasil</a>` : `<a class="btn sm" href="#psikotes/hasil">Lihat</a>`}</td></tr>`).join('')}</tbody></table></div>`
    : `<div class="card"><p class="mute">Belum ada riwayat.</p><div class="row" style="margin-top:12px"><a class="btn pri" href="#tryout">Mulai Try Out</a></div></div>`}`);
};

ROUTES.akun = () => {
  const app = page(`<div class="phead"><div><h1>Akun saya</h1></div></div><section class="card" style="max-width:520px"><form class="stack" id="fAcc">
  <label class="f">Nama lengkap<input class="i" id="aN" required maxlength="80" value="${esc(S.profile?.full_name || '')}"></label>
  <label class="f">Asal sekolah<input class="i" id="aS" maxlength="100" value="${esc(S.profile?.sekolah || '')}"></label>
  ${ONLINE ? `<label class="f">Kata sandi baru (kosongkan jika tidak diganti)<input class="i" id="aP" type="password" minlength="8" autocomplete="new-password"></label>` : ''}
  <button class="btn pri">Simpan</button></form></section>
  ${!ONLINE ? `<section class="card" style="max-width:520px;margin-top:16px"><h3 style="color:var(--deep)">Data di perangkat ini</h3><p class="mute small" style="margin:6px 0 12px">Riwayat Try Out, progres materi, dan hasil psikotes disimpan di browser ini.</p><button class="btn" id="aDel">Hapus semua data saya</button></section>` : ''}`);
  app.querySelector('#fAcc').onsubmit = async (e) => {
    e.preventDefault();
    try { await API.updateProfile(app.querySelector('#aN').value.trim(), app.querySelector('#aS').value.trim()); const p = app.querySelector('#aP'); if (p && p.value) await API.setPassword(p.value); S.profile = await API.profile(S.user); paintMe(); toast('Tersimpan.'); } catch (er) { toast(er.message); }
  };
  const d = app.querySelector('#aDel'); if (d) d.onclick = () => APP.ask('Hapus semua data?', 'Riwayat, progres materi, dan hasil psikotes di perangkat ini akan dihapus.', () => { ['lcsAttempts', 'lcsMateri', 'lcsPsi', 'lcsProdi', 'lcsLastScore', 'lcsExam'].forEach(k => local.del(k)); toast('Data dihapus.'); location.hash = 'beranda'; }, 'Hapus');
};

APP.boot();
})();
