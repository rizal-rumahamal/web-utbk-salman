/* Try Out UTBK: daftar paket, pilih 3 prodi, ujian per subtes ala CAT, penilaian, hasil + kelulusan prodi + pembahasan */
window.EXAM = (() => {
const { $, esc, fmt, para, page, load, local, ROUTES, fmtTime, fmtDate, ask, toast, API, num } = APP;
const KEY = 'lcsExam';
let X = null, tick = null;

async function paket(n) { await load(`assets/data/to${n}.js`); const P = window.TO_DATA[n]; if (!P) throw new Error('Paket Try Out ' + n + ' belum tersedia.'); return P; }
const qs = (P, sid) => P.Q[sid] || [];
const W = { 1: 1, 2: 1.5, 3: 2 };
/* skor ala IRT sederhana: bobot soal mengikuti tingkat kesulitan, skala 200–1000 */
function nilai(P, ans) {
  const per = {};
  for (const s of SUBTES) {
    const list = qs(P, s.id), a = ans[s.id] || [];
    let tot = 0, got = 0, b = 0;
    list.forEach((q, i) => { const w = W[q.d || 2]; tot += w; if (QUIZ.correct(q, a[i])) { got += w; b++; } });
    per[s.id] = { skor: tot ? Math.round((200 + 800 * got / tot) * 10) / 10 : 0, b, n: list.length, kosong: list.filter((q, i) => !QUIZ.answered(q, a[i])).length };
  }
  const total = Math.round(SUBTES.reduce((x, s) => x + per[s.id].skor, 0) / SUBTES.length * 10) / 10;
  return { per, total };
}

/* ---------- daftar paket ---------- */
async function list() {
  const hist = (await API.myAttempts()).filter(a => a.kind === 'TO');
  const best = {}; hist.forEach(a => { const n = a.detail?.paket; if (!best[n] || a.score > best[n].score) best[n] = a; });
  const run = local.get(KEY, null);
  page(`<div class="phead"><div><h1>Try Out UTBK SNBT</h1><p>Lima paket Try Out level HOTS dengan susunan seperti UTBK asli: 7 subtes, 160 soal, 195 menit. Sebelum mulai, pilih 3 program studi tujuan. Di akhir Anda melihat apakah skor Anda masuk passing grade ketiganya.</p></div></div>
  ${run ? `<div class="msg" style="margin-bottom:16px">Ada Try Out ${run.paket} yang belum selesai. <a href="#ujian"><b>Lanjutkan</b></a></div>` : ''}
  <div class="cards">${TO_LIST.map(t => { const b = best[t.n]; return `<a class="tile" href="#tryout/${t.n}"><span class="badge">TO${t.n}</span><h3>${esc(t.judul)}</h3><p>${esc(t.ket)}</p><span class="meta">${b ? `Skor terbaik ${num(b.score, 1)}` : '160 soal · 195 menit'}</span></a>`; }).join('')}</div>
  <section class="sec card prose"><h3 style="margin-top:0">Aturan Try Out</h3><ul>
  <li>Subtes dikerjakan berurutan: ${SUBTES.map(s => `${s.id} (${s.n} soal, ${String(s.m).replace('.', ',')} menit)`).join(', ')}.</li>
  <li>Setiap subtes punya waktu sendiri. Jika waktu habis, otomatis pindah ke subtes berikutnya. Subtes yang sudah lewat tidak bisa dibuka lagi.</li>
  <li>Tidak ada pengurangan nilai untuk jawaban salah, jadi jawab semua soal.</li>
  <li>Skor tiap subtes 200–1000. Soal yang lebih sulit berbobot lebih besar (mirip sistem IRT UTBK). Skor akhir = rata-rata 7 subtes.</li>
  <li>Bentuk soal: pilihan ganda, pilihan ganda kompleks (tabel benar/salah), dan isian singkat.</li></ul></section>`);
}

/* ---------- persiapan: pilih 3 prodi ---------- */
async function prep(n) {
  n = +n; const t = TO_LIST.find(x => x.n === n); if (!t) return list();
  let sel = local.get('lcsProdi', [null, null, null]);
  const app = page(`<p class="crumb"><a href="#tryout">Try Out</a> / ${esc(t.judul)}</p>
  <div class="phead"><div><h1>${esc(t.judul)}</h1><p>Pilih 3 program studi tujuan Anda. Urutan pilihan bebas, tetapi sebaiknya pilihan 1 yang paling Anda inginkan dan pilihan 3 yang paling realistis.</p></div></div>
  <section class="card"><h3 style="color:var(--deep);margin-bottom:12px">Pilihan program studi</h3><div id="pick"><p class="mute">Memuat data passing grade…</p></div>
  <p class="small mute" style="margin-top:12px">Ketik nama kampus lalu prodi, atau langsung cari prodi di semua kampus. Data: prediksi passing grade Zypia 2027.</p></section>
  <div class="row" style="margin-top:18px"><button class="btn pri" id="go" disabled>Mulai Try Out (195 menit)</button><a class="btn" href="#tryout">Kembali</a><span class="mute small" id="why">Pilih 3 prodi dulu.</span></div>`);
  const go = app.querySelector('#go');
  const upd = (s) => { sel = s; local.set('lcsProdi', s); const ok = s.every(v => v != null); go.disabled = !ok; app.querySelector('#why').textContent = ok ? '' : 'Pilih 3 prodi dulu.'; };
  await PG.picker(app.querySelector('#pick'), sel, upd);
  sel = sel.map(v => (v != null && PG.row(v)) ? v : null); upd(sel);
  go.onclick = async () => {
    go.disabled = true;
    try { await paket(n); } catch (e) { toast(e.message); go.disabled = false; return; }
    X = { paket: n, prodi: sel.slice(), si: 0, qi: 0, ans: {}, flag: {}, t0: Date.now(), used: {}, end: Date.now() + SUBTES[0].m * 60000 };
    save(); location.hash = 'ujian';
  };
}

/* ---------- ujian ---------- */
const save = () => local.set(KEY, X);
const running = () => !!(X || local.get(KEY, null));
async function resume() {
  X = X || local.get(KEY, null); if (!X) { location.hash = 'tryout'; return; }
  const P = await paket(X.paket);
  clearInterval(tick);
  const app = page(`<div class="ebar"><div><div class="sub" id="eSub"></div><div class="qno" id="eNo"></div></div><div class="steps" id="eSteps"></div><div class="timer" id="eTime">--:--</div></div>
  <div class="exam" id="eGrid"><div class="pcol hide" id="ePas"></div><div><article class="card" id="eQ"></article>
  <div class="enav"><button class="btn" id="ePrev">Sebelumnya</button><button class="btn flag" id="eFlag">Ragu-ragu</button><span class="sp"></span><button class="btn pri" id="eNext">Berikutnya</button></div></div>
  <aside class="side"><h3 id="eSideT"></h3><div class="grid" id="eMap"></div><div class="legend"><span><i style="background:var(--acc);border-color:var(--acc)"></i>Dijawab</span><span><i style="background:var(--flag);border-color:var(--flag)"></i>Ragu</span><span><i></i>Kosong</span></div>
  <button class="btn pri" id="eDone"></button><button class="btn" id="eQuit">Batalkan Try Out</button></aside></div>`, true);
  const sub = () => SUBTES[X.si], list = () => qs(P, sub().id), A = () => (X.ans[sub().id] = X.ans[sub().id] || []), F = () => (X.flag[sub().id] = X.flag[sub().id] || []);
  const draw = () => {
    const s = sub(), L = list(), q = L[X.qi];
    $('eSub').textContent = `${s.id} · ${s.nama}`;
    $('eNo').textContent = `Soal ${X.qi + 1} dari ${L.length} · Subtes ${X.si + 1}/7`;
    $('eSteps').innerHTML = SUBTES.map((x, i) => `<span class="${i === X.si ? 'on' : i < X.si ? 'done' : ''}">${x.id}</span>`).join('');
    const pas = q.w ? P.W[q.w] : null;
    $('eGrid').classList.toggle('wide', !!pas); $('ePas').classList.toggle('hide', !pas);
    if (pas) $('ePas').innerHTML = `<div class="passage">${pas.judul ? `<b class="pt">${esc(pas.judul)}</b>` : ''}${para(pas.teks)}</div>`;
    $('eQ').innerHTML = QUIZ.html(q, A()[X.qi], { no: X.qi + 1 });
    QUIZ.bind($('eQ'), q, () => A()[X.qi], (v) => { A()[X.qi] = v; save(); if (QUIZ.kind(q) !== 'is') draw(); else map(); });
    $('ePrev').disabled = X.qi === 0;
    $('eNext').textContent = X.qi === L.length - 1 ? 'Ke nomor 1' : 'Berikutnya';
    $('eFlag').textContent = F()[X.qi] ? 'Batal ragu' : 'Ragu-ragu';
    $('eDone').textContent = X.si === SUBTES.length - 1 ? 'Selesai Try Out' : `Selesai ${s.id}, lanjut ${SUBTES[X.si + 1].id}`;
    $('eSideT').textContent = `Nomor soal ${s.id}`;
    map();
  };
  const map = () => {
    const L = list();
    $('eMap').innerHTML = L.map((q, i) => `<button type="button" data-i="${i}" class="${F()[i] ? 'flg' : QUIZ.answered(q, A()[i]) ? 'ans' : ''} ${i === X.qi ? 'cur' : ''}">${i + 1}</button>`).join('');
    $('eMap').querySelectorAll('button').forEach(b => b.onclick = () => { X.qi = +b.dataset.i; save(); draw(); scrollTo(0, 0); });
  };
  const nextSub = () => {
    const s = sub(); X.used[s.id] = Math.min(s.m * 60, Math.round((s.m * 60000 - (X.end - Date.now())) / 1000));
    if (X.si === SUBTES.length - 1) return finish(P);
    X.si++; X.qi = 0; X.end = Date.now() + sub().m * 60000; save(); draw(); scrollTo(0, 0);
    toast(`${SUBTES[X.si - 1].id} selesai. Sekarang ${sub().nama}.`);
  };
  $('ePrev').onclick = () => { X.qi--; save(); draw(); scrollTo(0, 0); };
  $('eNext').onclick = () => { X.qi = (X.qi + 1) % list().length; save(); draw(); scrollTo(0, 0); };
  $('eFlag').onclick = () => { F()[X.qi] = !F()[X.qi]; save(); draw(); };
  $('eDone').onclick = () => {
    const k = list().filter((q, i) => !QUIZ.answered(q, A()[i])).length;
    const last = X.si === SUBTES.length - 1;
    ask(last ? 'Selesaikan Try Out?' : `Selesaikan ${sub().id}?`, (k ? `Masih ada ${k} soal kosong. ` : '') + (last ? 'Nilai akan dihitung sekarang.' : 'Anda tidak bisa kembali ke subtes ini setelah lanjut.'), nextSub, last ? 'Selesai' : 'Lanjut');
  };
  $('eQuit').onclick = () => ask('Batalkan Try Out?', 'Semua jawaban Try Out ini akan dihapus dan tidak disimpan.', () => { clearInterval(tick); X = null; local.del(KEY); location.hash = 'tryout'; }, 'Batalkan', 'Kembali');
  const t = () => {
    const left = (X.end - Date.now()) / 1000;
    $('eTime').textContent = fmtTime(left); $('eTime').classList.toggle('low', left < 120);
    if (left <= 0) nextSub();
  };
  draw(); t(); tick = setInterval(t, 1000);
}

async function finish(P) {
  clearInterval(tick);
  const r = nilai(P, X.ans);
  await PG.data();
  const prodi = X.prodi.map(i => { const x = PG.row(i); return x ? { i, prodi: x.prodi, kampus: x.kampus, jenjang: x.jenjang, pg: x.pg } : null; }).filter(Boolean);
  const a = { kind: 'TO', title: `Try Out ${X.paket}`, score: r.total, max_score: 1000, duration_sec: Math.round((Date.now() - X.t0) / 1000),
    detail: { paket: X.paket, per: r.per, prodi, ans: X.ans } };
  let id;
  try { id = await API.saveAttempt(a); } catch (e) { toast('Hasil belum tersimpan ke server: ' + e.message); id = 'tmp'; local.set('lcsTmp', a); }
  local.set('lcsLastScore', r.total);
  X = null; local.del(KEY);
  location.hash = 'hasil/' + id;
}

/* ---------- hasil ---------- */
async function hasil(id) {
  const a = id === 'tmp' ? local.get('lcsTmp', null) : await API.attempt(id);
  if (!a) { page('<div class="msg err">Hasil tidak ditemukan.</div>'); return; }
  const P = await paket(a.detail.paket), d = a.detail;
  const st = d.prodi.map(p => ({ ...p, s: PG.status(a.score, p.pg) }));
  const lolos = st.filter(p => p.s.k === 'ok');
  const weak = SUBTES.slice().sort((x, y) => d.per[x.id].skor - d.per[y.id].skor).slice(0, 2);
  const app = page(`<section class="verdict"><div><h1>${lolos.length ? `Selamat! Skor Anda masuk ${lolos.length} dari ${st.length} pilihan` : 'Skor Anda belum masuk ketiga pilihan'}</h1><p>${esc(a.title)} · ${fmtDate(a.created_at || Date.now())} · durasi ${fmtTime(a.duration_sec)}</p></div><div class="total"><b>${num(a.score, 1)}</b><span>skor rata-rata</span></div></section>
  <h2 style="color:var(--deep);margin:26px 0 4px">Hasil pilihan program studi</h2>
  <p class="mute small">Dibandingkan dengan prediksi passing grade. Aman = skor ≥ PG + ${APP.cfg.ZONA_AMAN ?? 25}; berpeluang = kurang dari ${APP.cfg.ZONA_KOMPETITIF ?? 25} poin di bawah PG.</p>
  <div class="pgres">${st.map((p, i) => `<div class="pgc ${p.s.k}"><span class="n">${i + 1}</span><div><b>${esc(p.prodi)}</b> <span class="tag">${p.jenjang}</span><br><span class="mute small">${esc(p.kampus)} · Passing grade ${p.pg}</span></div><div class="v"><span class="tag ${p.s.k}">${p.s.t}</span><b>${p.s.d >= 0 ? '+' : ''}${num(p.s.d, 1)}</b><span class="small mute">selisih dari PG</span></div></div>`).join('')}</div>
  <h2 style="color:var(--deep);margin:26px 0 4px">Skor per subtes</h2>
  <div class="subs">${SUBTES.map(s => { const x = d.per[s.id]; return `<div class="sub-c"><span class="small mute">${s.id} · ${esc(s.nama)}</span><br><b>${num(x.skor, 1)}</b> <span class="small mute">${x.b}/${x.n} benar${x.kosong ? ', ' + x.kosong + ' kosong' : ''}</span><div class="bar"><i style="width:${(x.skor - 200) / 8}%"></i></div></div>`; }).join('')}</div>
  <section class="card" style="margin-top:18px"><h3 style="color:var(--deep)">Saran belajar</h3><p style="margin-top:6px">Subtes yang paling perlu ditingkatkan: ${weak.map(s => `<a href="#materi/${s.id}"><b>${esc(s.nama)}</b></a> (${num(d.per[s.id].skor, 1)})`).join(' dan ')}. ${st.some(p => p.s.k !== 'ok') ? `Untuk lolos pilihan tertinggi Anda, skor rata-rata perlu naik sekitar <b>${num(Math.max(...st.map(p => -p.s.d)), 1)}</b> poin.` : 'Pertahankan dan coba paket Try Out berikutnya.'}</p>
  <div class="row" style="margin-top:12px"><a class="btn pri" href="#tryout">Try Out lain</a><a class="btn" href="#passing-grade">Cari prodi lain sesuai skor</a></div></section>
  <div class="rhead"><h2>Pembahasan</h2><span class="sp"></span><div class="flt" id="fS"></div></div><div class="flt" id="fK" style="margin-bottom:12px"></div><section class="rev" id="rev"></section>`);
  let fs = SUBTES[0].id, fk = 'all';
  const draw = () => {
    app.querySelector('#fS').innerHTML = SUBTES.map(s => `<button data-s="${s.id}" class="${s.id === fs ? 'on' : ''}">${s.id}</button>`).join('');
    app.querySelector('#fK').innerHTML = [['all', 'Semua'], ['no', 'Salah'], ['kosong', 'Kosong'], ['ok', 'Benar']].map(([k, t]) => `<button data-k="${k}" class="${k === fk ? 'on' : ''}">${t}</button>`).join('');
    const L = qs(P, fs), A = d.ans?.[fs] || [];
    let lastW = null;
    app.querySelector('#rev').innerHTML = L.map((q, i) => {
      const ok = QUIZ.correct(q, A[i]), an = QUIZ.answered(q, A[i]);
      if (fk === 'ok' && !ok || fk === 'no' && (ok || !an) || fk === 'kosong' && an) return '';
      const pas = q.w && q.w !== lastW ? P.W[q.w] : null; lastW = q.w || lastW;
      return `${pas ? `<details class="card" style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:700;color:var(--acc)">Teks bacaan: ${esc(pas.judul || 'lihat teks')}</summary><div class="passage" style="margin-top:10px">${para(pas.teks)}</div></details>` : ''}<article class="card">${QUIZ.html(q, A[i], { rev: true, no: i + 1 })}</article>`;
    }).join('') || '<p class="mute">Tidak ada soal untuk filter ini.</p>';
    app.querySelectorAll('#fS button').forEach(b => b.onclick = () => { fs = b.dataset.s; draw(); });
    app.querySelectorAll('#fK button').forEach(b => b.onclick = () => { fk = b.dataset.k; draw(); });
  };
  draw();
}

ROUTES.tryout = (n) => n ? prep(n) : list();
ROUTES.ujian = resume;
ROUTES.hasil = hasil;
return { running, resume, nilai, paket };
})();
