/* Halaman materi: daftar 7 subtes → daftar topik → (Materi | Contoh soal | Latihan soal) */
window.MATERI_UI = (() => {
const { esc, page, local, mathHTML, ROUTES } = APP;
const prog = () => local.get('lcsMateri', {});
const sub = (id) => SUBTES.find(s => s.id === id);
const topics = (id) => (window.MATERI[id]?.topik || []);

function list() {
  const p = prog();
  page(`<div class="phead"><div><h1>Materi &amp; latihan</h1><p>Tujuh subtes UTBK SNBT. Setiap topik berisi ringkasan materi, contoh soal dengan pembahasan, dan latihan soal HOTS.</p></div></div>
  <div class="cards">${SUBTES.map(s => {
    const t = topics(s.id), dn = t.filter(x => p[s.id + '/' + x.id]).length;
    return `<a class="tile" href="#materi/${s.id}"><span class="badge" style="background:${s.warna}">${s.id}</span><h3>${esc(s.nama)}</h3><p>${esc(s.ring)}</p><span class="meta">${t.length} topik · ${s.n} soal · ${String(s.m).replace('.', ',')} menit${dn ? ` · ${dn} dilatih` : ''}</span></a>`;
  }).join('')}</div>`);
}

function subtes(id) {
  const s = sub(id); if (!s) return list();
  const M = window.MATERI[id] || {}, p = prog();
  page(`<p class="crumb"><a href="#materi">Materi</a> / ${s.id}</p>
  <div class="phead"><div><span class="tag">${s.kel === 'TPS' ? 'Tes Potensi Skolastik' : 'Tes Literasi'}</span><h1 style="margin-top:8px">${esc(s.nama)}</h1><p>${esc(s.ring)} Di UTBK: <b>${s.n} soal, ${String(s.m).replace('.', ',')} menit</b>.</p></div></div>
  ${M.intro ? `<section class="card prose" style="margin-bottom:18px">${mathHTML(M.intro)}</section>` : ''}
  <div class="topics">${topics(id).map((t, i) => {
    const r = p[id + '/' + t.id];
    return `<a class="topic" href="#materi/${id}/${t.id}"><span class="n">${i + 1}</span><span class="sp"><b>${esc(t.judul)}</b><small>${esc(t.ring || '')}</small></span>${r ? `<span class="tag ${r.b / r.n >= .7 ? 'ok' : 'warn'}">Latihan ${r.b}/${r.n}</span>` : `<span class="tag">${(t.latihan || []).length} soal</span>`}</a>`;
  }).join('') || '<p class="mute">Materi segera hadir.</p>'}</div>
  ${topics(id).length ? `<section class="sec"><h2>Latihan campuran ${s.id}</h2><p class="mute" style="margin-bottom:12px">Gabungan soal latihan dari semua topik ${s.id}, diacak.</p><a class="btn pri" href="#materi/${id}/campuran">Mulai latihan campuran</a></section>
  <section class="sec"><h2>Unduh modul PDF ${s.id}</h2><p class="mute" style="margin-bottom:12px">Semua topik ${esc(s.nama)} dalam satu berkas: materi, contoh soal, latihan, dan kunci. Setiap topik juga bisa diunduh sendiri dari halaman topiknya.</p><button class="btn" id="pdfAll">⬇ Unduh modul lengkap (PDF)</button></section>` : ''}`);
  const pa = document.getElementById('pdfAll'); if (pa) pa.onclick = () => CETAK.subtes(s, topics(id));
}

function topik(id, tid, tab = 'materi') {
  const s = sub(id); if (!s) return list();
  if (tid === 'campuran') {
    const all = APP.shuffle(topics(id).flatMap(t => t.latihan || [])).slice(0, 20);
    const app = page(`<p class="crumb"><a href="#materi">Materi</a> / <a href="#materi/${id}">${id}</a> / Campuran</p><div class="phead"><div><h1>Latihan campuran ${id}</h1><p>${all.length} soal acak dari semua topik ${esc(s.nama)}.</p></div></div><div id="blk"></div>`);
    QUIZ.block(app.querySelector('#blk'), all);
    return;
  }
  const ts = topics(id), i = ts.findIndex(t => t.id === tid), t = ts[i]; if (!t) return subtes(id);
  const app = page(`<p class="crumb"><a href="#materi">Materi</a> / <a href="#materi/${id}">${id}</a> / ${esc(t.judul)}</p>
  <div class="phead"><div><h1>${esc(t.judul)}</h1><p>${esc(t.ring || '')}</p></div>${CETAK.menu()}</div>
  <div class="tabs" role="tablist"><button data-t="materi">Materi</button><button data-t="contoh">Contoh soal (${(t.contoh || []).length})</button><button data-t="latihan">Latihan soal (${(t.latihan || []).length})</button></div>
  <div id="tb"></div>
  <div class="row" style="margin-top:28px">${i > 0 ? `<a class="btn" href="#materi/${id}/${ts[i - 1].id}">← ${esc(ts[i - 1].judul)}</a>` : ''}<span class="sp"></span>${i < ts.length - 1 ? `<a class="btn" href="#materi/${id}/${ts[i + 1].id}">${esc(ts[i + 1].judul)} →</a>` : `<a class="btn" href="#materi/${id}/campuran">Latihan campuran ${id} →</a>`}</div>`);
  const tb = app.querySelector('#tb');
  app.querySelectorAll('[data-pdf]').forEach(b => b.onclick = () => { b.closest('details').open = false; CETAK.topik(s, t, b.dataset.pdf); });
  const show = (k) => {
    app.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === k));
    if (k === 'materi') tb.innerHTML = `<article class="card prose">${mathHTML(t.html || '<p>Materi segera hadir.</p>')}<div class="row" style="margin-top:18px"><button class="btn pri" data-go="contoh">Lanjut ke contoh soal</button></div></article>`;
    if (k === 'contoh') tb.innerHTML = (t.contoh || []).map((q, j) => `<article class="ex"><div class="qh">Contoh ${j + 1}${q.d === 3 ? ' · HOTS' : ''}</div>${QUIZ.html(q, null)}<details class="sol"><summary>Lihat jawaban &amp; pembahasan</summary><div>${QUIZ.html(q, null, { rev: true }).replace(/^[\s\S]*?(<div class="expl">)/, '$1')}</div></details></article>`).join('') + `<div class="row"><button class="btn pri" data-go="latihan">Lanjut ke latihan soal</button></div>`;
    if (k === 'latihan') QUIZ.block(tb, t.latihan || [], { onDone: (b, n) => { const p = prog(); p[id + '/' + tid] = { b, n, at: Date.now() }; local.set('lcsMateri', p); } });
    tb.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { show(b.dataset.go); scrollTo(0, 0); });
  };
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => show(b.dataset.t));
  show(tab);
}

ROUTES.materi = (id, tid, tab) => id ? (tid ? topik(id, tid, tab) : subtes(id)) : list();
return { list, subtes, topik };
})();
