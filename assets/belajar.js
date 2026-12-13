/* Timeline Learning Camp + Pembelajaran (Kelas Dasar, Learning Camp 1, Pekanan, Learning Camp 2).
   Setiap sesi pembelajaran: tab Materi (ringkasan + contoh soal) dan Post test. */
window.BELAJAR_UI = (() => {
const { esc, page, local, mathHTML, ROUTES } = APP;
const JENIS = { acara: ['Acara', '#e0a100'], belajar: ['Belajar', '#1273b8'], tryout: ['Try Out', '#5b3fa8'], minat: ['Minat & prodi', '#1596b0'], utbk: ['UTBK', '#d64553'] };
const hariIni = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const status = (e, t = hariIni()) => t > (e.akhir || e.mulai) ? 'lewat' : t >= e.mulai ? 'kini' : 'akan';
const semuaEv = () => TIMELINE.fase.flatMap(f => f.ev);
/* agenda yang sedang berjalan, atau berikutnya */
function agenda(n = 3) { return semuaEv().filter(e => status(e) !== 'lewat').slice(0, n); }
const chip = (j) => `<span class="jchip" style="--c:${JENIS[j][1]}">${JENIS[j][0]}</span>`;

function evRow(e, nextEv) {
  const st = status(e), isNext = e === nextEv && st === 'akan';
  const tag = st === 'kini' ? '<span class="tag ok">Sedang berlangsung</span>' : isNext ? '<span class="tag warn">Berikutnya</span>' : '';
  const nama = e.link ? `<a href="${e.link}">${esc(e.nama)}</a>` : esc(e.nama);
  return `<div class="tl-row ${st}${isNext ? ' next' : ''}" style="--c:${JENIS[e.jenis][1]}">
    <div class="tl-tgl">${esc(e.tgl)}</div><div class="tl-jam">${esc(e.jam || '–')}</div>
    <div class="tl-keg"><b>${nama}</b>${e.ket ? `<small>${esc(e.ket)}</small>` : ''}${tag}</div><div class="tl-jen">${chip(e.jenis)}</div></div>`;
}

const ST = { lewat: ['Selesai', 'done'], kini: ['Sedang berlangsung', 'now'], akan: ['Belum', 'todo'] };
const CEK = '<svg viewBox="0 0 24 24" class="ico"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
/* satu titik agenda di jalan */
function titik(e, no, nx) {
  const st = status(e), [lab, cls] = ST[st], isNext = e === nx && st === 'akan';
  const nama = e.link ? `<a href="${e.link}">${esc(e.nama)}</a>` : esc(e.nama);
  return `<div class="ms ${cls}${isNext ? ' next' : ''}"><span class="dot">${st === 'lewat' ? CEK : no}</span>
    <div class="lbl"><span class="tg">${esc(e.tgl)}</span><b>${nama}</b>${e.ket ? `<small>${esc(e.ket)}</small>` : ''}
    <span class="meta">${e.jam ? `<i>${esc(e.jam)}</i>` : ''}${chip(e.jenis)}</span>
    <span class="st">${isNext ? 'Berikutnya' : lab}</span></div></div>`;
}
/* jalan berkelok: baris berselang arah, belokan di ujung baris */
function jalan(ev, nx, start, per = 4) {
  const rows = []; for (let i = 0; i < ev.length; i += per) rows.push(ev.slice(i, i + per));
  const desk = `<div class="road" style="--per:${per}">${rows.map((r, i) => `<div class="rrow ${i % 2 ? 'rev' : ''}">
    <span class="band"></span>${i < rows.length - 1 ? `<span class="turn ${i % 2 ? 'l' : 'r'}"></span>` : ''}
    ${r.map((e, j) => titik(e, start + i * per + j, nx)).join('')}</div>`).join('')}</div>`;
  const hp = `<div class="vroad">${ev.map((e, j) => titik(e, start + j, nx)).join('')}</div>`;
  return desk + hp;
}
function timeline() {
  const T = TIMELINE, all = semuaEv(), nx = all.find(e => status(e) !== 'lewat');
  const sel = all.filter(e => status(e) === 'lewat').length;
  let no = 1;
  page(`<section class="tl-hero"><span class="tl-kick">Timeline program</span><h1>${esc(T.judul)}</h1><p>${esc(T.ring)}</p>
    <div class="row">${T.chip.map(c => `<span class="tl-pill">${esc(c)}</span>`).join('')}</div>
    <div class="tl-prog"><div class="bar"><i style="width:${Math.round(sel / all.length * 100)}%"></i></div><span><b>${sel}</b> dari ${all.length} agenda sudah dilalui</span></div></section>
  ${nx ? `<section class="tl-now"><span>${status(nx) === 'kini' ? 'Sedang berlangsung' : 'Agenda berikutnya'}</span><b>${esc(nx.nama)}</b><small>${esc(nx.tgl)} · ${esc(nx.jam || '')}</small>${nx.link ? `<a class="btn pri" href="${nx.link}">Buka</a>` : ''}</section>` : ''}
  <div class="tl-leg"><span class="lg done"><i></i>Sudah</span><span class="lg now"><i></i>Sedang berlangsung</span><span class="lg todo"><i></i>Belum</span><span class="sp"></span>${Object.keys(JENIS).map(chip).join('')}</div>
  ${T.fase.map(f => { const h = `<section class="tl-fase"><div class="tl-fh"><span class="tl-no">${f.no}</span><div><h2>${esc(f.judul)}</h2><p>${esc(f.sub)}</p></div></div>
    ${jalan(f.ev, nx, no)}<div class="tl-note">${f.catatan}</div></section>`; no += f.ev.length; return h; }).join('')}`);
}

/* ---------- Pembelajaran ---------- */
const prog = () => local.get('lcsBelajar', {});
const P = (id) => BELAJAR.program.find(p => p.id === id);
const siap = (s) => !!(s.html || (s.latihan || []).length);

function daftar() {
  page(`<div class="phead"><div><h1>Pembelajaran</h1><p>Materi dan post test setiap sesi Learning Camp Perintis 2027, sesuai urutan di timeline.</p></div></div>
  <div class="cards">${BELAJAR.program.map(p => { const ok = p.sesi.filter(siap).length; return `<a class="tile" href="#belajar/${p.id}"><span class="badge" style="background:${p.warna}">${p.sesi.length}</span><h3>${esc(p.nama)}</h3><p>${esc(p.ring)}</p><span class="meta">${esc(p.jadwal)}<br>${ok ? `${ok} dari ${p.sesi.length} sesi tersedia` : 'Materi segera diunggah'}</span></a>`; }).join('')}</div>`);
}

function program(pid) {
  const p = P(pid); if (!p) return daftar();
  const pr = prog();
  page(`<p class="crumb"><a href="#belajar">Pembelajaran</a> / ${esc(p.nama)}</p>
  <div class="phead"><div><h1>${esc(p.nama)}</h1><p>${esc(p.ring)}</p><p class="small"><b>${esc(p.jadwal)}</b></p></div></div>
  <div class="sesi">${p.sesi.map((s, i) => {
    const r = pr[pid + '/' + s.id], ok = siap(s);
    const tag = r ? `<span class="tag ${r.b / r.n >= .7 ? 'ok' : 'warn'}">Post test ${r.b}/${r.n}</span>` : ok ? `<span class="tag">${(s.latihan || []).length} soal post test</span>` : '<span class="tag">Segera diunggah</span>';
    const inner = `<span class="n">${i + 1}</span><span class="sp"><small>${esc(/^(Hari|Pekan) /.test(s.judul) ? s.tanggal : `Hari ${i + 1} · ${s.tanggal}`)}${s.subtes ? ' · ' + esc(s.subtes) : ''}</small><b>${esc(s.judul)}</b>${s.sub ? `<span class="subs">${s.sub.map(x => `<i>${esc(x)}</i>`).join('')}</span>` : ''}</span>${tag}`;
    return ok ? `<a class="topic" href="#belajar/${pid}/${s.id}">${inner}</a>` : `<div class="topic off">${inner}</div>`;
  }).join('')}</div>`);
}

function sesi(pid, sid, tab = 'materi') {
  const p = P(pid); if (!p) return daftar();
  const i = p.sesi.findIndex(s => s.id === sid), s = p.sesi[i]; if (!s || !siap(s)) return program(pid);
  const sb = { id: p.nama, nama: s.judul };
  const app = page(`<p class="crumb"><a href="#belajar">Pembelajaran</a> / <a href="#belajar/${pid}">${esc(p.nama)}</a> / ${esc(s.judul)}</p>
  <div class="phead"><div><span class="tag">${esc(p.nama)} · Hari ${i + 1}</span><h1 style="margin-top:8px">${esc(s.judul)}</h1><p>${esc(s.tanggal)}${s.subtes ? ' · ' + esc(s.subtes) : ''}</p></div>
    <button class="btn" id="pdfSesi">⬇ Unduh PDF materi</button></div>
  ${s.sub ? `<div class="subs big">${s.sub.map(x => `<i>${esc(x)}</i>`).join('')}</div>` : ''}
  <div class="tabs" role="tablist"><button data-t="materi">Materi</button><button data-t="posttest">Post test (${(s.latihan || []).length})</button></div>
  <div id="tb"></div>
  <div class="row" style="margin-top:28px">${i > 0 && siap(p.sesi[i - 1]) ? `<a class="btn" href="#belajar/${pid}/${p.sesi[i - 1].id}">← ${esc(p.sesi[i - 1].judul)}</a>` : ''}<span class="sp"></span>${i < p.sesi.length - 1 && siap(p.sesi[i + 1]) ? `<a class="btn" href="#belajar/${pid}/${p.sesi[i + 1].id}">${esc(p.sesi[i + 1].judul)} →</a>` : ''}</div>`);
  app.querySelector('#pdfSesi').onclick = () => CETAK.topik(sb, s, 'modul');
  const tb = app.querySelector('#tb');
  const show = (k) => {
    app.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === k));
    if (k === 'materi') {
      tb.innerHTML = `<article class="card prose">${mathHTML(s.html || '<p>Materi segera diunggah.</p>')}</article>
      ${(s.contoh || []).length ? `<h2 class="sec-h">Contoh soal &amp; pembahasan</h2>${s.contoh.map((q, j) => `<article class="ex"><div class="qh">Contoh ${j + 1} · ${esc(q.t || '')}</div>${QUIZ.html(q, null)}<details class="sol"><summary>Lihat jawaban &amp; pembahasan</summary><div>${QUIZ.html(q, null, { rev: true }).replace(/^[\s\S]*?(<div class="expl">)/, '$1')}</div></details></article>`).join('')}` : ''}
      <div class="row"><button class="btn pri" data-go="posttest">Lanjut ke post test</button></div>`;
    }
    if (k === 'posttest') {
      const r = prog()[pid + '/' + sid];
      tb.innerHTML = `<div class="msg">Kerjakan ${(s.latihan || []).length} soal post test untuk mengukur pemahaman materi ${esc(s.judul)}. Nilai terakhir tersimpan di perangkat ini.${r ? ` <b>Nilai terakhir: ${r.b}/${r.n}</b>.` : ''}</div><div id="pt"></div>`;
      QUIZ.block(tb.querySelector('#pt'), s.latihan || [], { onDone: (b, n) => { const pr = prog(); pr[pid + '/' + sid] = { b, n, at: Date.now() }; local.set('lcsBelajar', pr); } });
    }
    tb.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { show(b.dataset.go); scrollTo(0, 0); });
  };
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => show(b.dataset.t));
  show(tab === 'posttest' ? 'posttest' : 'materi');
}

ROUTES.timeline = timeline;
ROUTES.belajar = (pid, sid, tab) => pid ? (sid ? sesi(pid, sid, tab) : program(pid)) : daftar();
return { agenda, status, chip, JENIS };
})();
