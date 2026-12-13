/* Passing grade: data prodi, pencarian, pemilih 3 prodi untuk Try Out, dan status kelulusan */
window.PG = (() => {
const { esc, page, load, local, ROUTES, num } = APP;
let D = null;
async function data() { if (!D) { await load('assets/data/pg.js'); D = window.PG_DATA; D.rows = D.R.map((r, i) => ({ i, k: r[0], kampus: D.K[r[0]], prodi: r[1], rumpun: r[2], jenjang: D.J[r[3]], akr: r[4], pg: r[5] })); } return D; }
const row = (i) => D.rows[i];
const label = (r) => `${r.prodi} (${r.jenjang}) · ${r.kampus}`;
/* status: aman / kompetitif / belum */
function status(score, pg) {
  const c = APP.cfg, d = score - pg;
  if (d >= (c.ZONA_AMAN ?? 25)) return { k: 'ok', t: 'Lolos (aman)', d };
  if (d >= 0) return { k: 'ok', t: 'Lolos (tipis)', d };
  if (d >= -(c.ZONA_KOMPETITIF ?? 25)) return { k: 'warn', t: 'Belum lolos, masih berpeluang', d };
  return { k: 'bad', t: 'Belum lolos', d };
}

/* kotak pilihan dengan pencarian */
function combo(el, { items, ph, onPick, render = (x) => esc(x.t) }) {
  el.classList.add('combo');
  el.innerHTML = `<input class="i" placeholder="${esc(ph)}" autocomplete="off"><div class="list hide" role="listbox"></div>`;
  const inp = el.querySelector('input'), lst = el.querySelector('.list'); let cur = [], act = 0;
  const draw = () => {
    const q = inp.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    cur = items().filter(x => q.every(w => x.s.includes(w))).slice(0, 60); act = 0;
    lst.innerHTML = cur.map((x, i) => `<button type="button" data-i="${i}" class="${i ? '' : 'act'}">${render(x)}</button>`).join('') || '<p class="mute small" style="padding:10px 14px">Tidak ditemukan.</p>';
    lst.classList.remove('hide');
    lst.querySelectorAll('button').forEach(b => b.onmousedown = (e) => { e.preventDefault(); pick(cur[+b.dataset.i]); });
  };
  const pick = (x) => { if (!x) return; inp.value = x.t; lst.classList.add('hide'); onPick(x); };
  inp.onfocus = draw; inp.oninput = draw; inp.onblur = () => setTimeout(() => lst.classList.add('hide'), 120);
  inp.onkeydown = (e) => {
    const bs = lst.querySelectorAll('button');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); act = Math.max(0, Math.min(cur.length - 1, act + (e.key === 'ArrowDown' ? 1 : -1))); bs.forEach((b, i) => b.classList.toggle('act', i === act)); bs[act]?.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); pick(cur[act]); }
    if (e.key === 'Escape') lst.classList.add('hide');
  };
  return { set: (t) => { inp.value = t; }, input: inp };
}

/* pemilih 3 prodi; sel = array indeks baris (boleh null) */
async function picker(el, sel, onChange) {
  await data();
  sel = (sel || []).slice(0, 3); while (sel.length < 3) sel.push(null);
  const kampusItems = D.K.map((k, i) => ({ t: k, s: k.toLowerCase(), i }));
  const draw = () => {
    el.innerHTML = '<div class="pick">' + sel.map((v, n) => {
      const r = v == null ? null : row(v);
      return `<div class="slot ${r ? 'fill' : ''}" data-n="${n}"><span class="n">${n + 1}</span><div class="sp">${r
        ? `<b>${esc(r.prodi)}</b> <span class="tag">${r.jenjang}</span><br><span class="mute small">${esc(r.kampus)} · Passing grade <b>${r.pg}</b></span>`
        : `<div class="row" style="align-items:stretch"><div class="sp" data-k style="min-width:200px"></div><div class="sp" data-p style="min-width:220px"></div></div>`}</div>${r ? `<button type="button" class="btn sm" data-x>Ganti</button>` : ''}</div>`;
    }).join('') + '</div>';
    el.querySelectorAll('.slot').forEach(sl => {
      const n = +sl.dataset.n;
      const x = sl.querySelector('[data-x]'); if (x) x.onclick = () => { sel[n] = null; draw(); onChange(sel); };
      const kb = sl.querySelector('[data-k]'), pb = sl.querySelector('[data-p]'); if (!kb) return;
      let kIdx = null;
      const prodiCombo = () => {
        const items = () => D.rows.filter(r => (kIdx == null || r.k === kIdx) && !sel.includes(r.i)).map(r => ({ t: kIdx == null ? label(r) : `${r.prodi} (${r.jenjang})`, s: (r.prodi + ' ' + r.jenjang + ' ' + r.kampus).toLowerCase(), r }));
        combo(pb, { items, ph: kIdx == null ? 'Cari prodi di semua kampus…' : 'Pilih prodi…', render: (x) => `${esc(x.r.prodi)} <small>(${x.r.jenjang})${kIdx == null ? ' · ' + esc(x.r.kampus) : ''} · PG ${x.r.pg}</small>`, onPick: (x) => { sel[n] = x.r.i; draw(); onChange(sel); } });
      };
      combo(kb, { items: () => kampusItems, ph: 'Pilih kampus (PTN)…', onPick: (x) => { kIdx = x.i; prodiCombo(); pb.querySelector('input').focus(); } });
      prodiCombo();
    });
  };
  draw();
}

/* halaman cari passing grade */
async function view() {
  const app = page(`<div class="phead"><div><h1>Passing grade PTN</h1><p>Prediksi skor UTBK rata-rata untuk lolos di ${'5.000+'} program studi dari 166 kampus. Gunakan sebagai gambaran, bukan nilai ambang resmi SNPMB.</p></div></div><p class="mute">Memuat data…</p>`);
  await data();
  const last = local.get('lcsLastScore', null);
  app.innerHTML = `<div class="phead"><div><h1>Passing grade PTN</h1><p>Prediksi skor UTBK rata-rata untuk lolos di ${num(D.rows.length)} program studi dari ${D.K.length} kampus. Sumber: ${esc(D.src)}. Ini gambaran, bukan nilai ambang resmi SNPMB.</p></div></div>
  <section class="card" style="margin-bottom:16px"><div class="row">
    <label class="f sp" style="min-width:220px">Cari prodi atau kampus<input class="i" id="pgQ" placeholder="mis. kedokteran ugm"></label>
    <label class="f" style="min-width:150px">Jenjang<select class="i" id="pgJ"><option value="">Semua</option>${D.J.map(j => `<option>${j}</option>`).join('')}</select></label>
    <label class="f" style="min-width:190px">Rumpun<select class="i" id="pgR"><option value="">Semua</option>${[...new Set(D.rows.map(r => r.rumpun).filter(Boolean))].sort().map(r => `<option>${esc(r)}</option>`).join('')}</select></label>
    <label class="f" style="min-width:150px">Skor saya<input class="i" id="pgS" type="number" min="200" max="1000" placeholder="mis. 650" value="${last ? Math.round(last) : ''}"></label>
    <label class="f" style="min-width:170px">Urutkan<select class="i" id="pgO"><option value="d">PG tertinggi</option><option value="a">PG terendah</option><option value="n">Nama prodi</option></select></label>
  </div><p class="small mute" style="margin-top:8px">Isi "Skor saya" untuk melihat status setiap prodi. ${last ? 'Terisi otomatis dari Try Out terakhir Anda.' : ''}</p></section>
  <p class="small mute" id="pgN"></p><div class="card" style="padding:0;overflow:auto;max-height:70vh"><table class="pgtab"><thead><tr><th>Program studi</th><th>Kampus</th><th>Jenjang</th><th>Akreditasi</th><th style="text-align:right">PG</th><th id="pgSH">Status</th></tr></thead><tbody id="pgB"></tbody></table></div>`;
  const draw = () => {
    const q = app.querySelector('#pgQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean), j = app.querySelector('#pgJ').value, rm = app.querySelector('#pgR').value, sc = +app.querySelector('#pgS').value, o = app.querySelector('#pgO').value;
    let r = D.rows.filter(x => (!j || x.jenjang === j) && (!rm || x.rumpun === rm) && q.every(w => (x.prodi + ' ' + x.kampus).toLowerCase().includes(w)));
    r.sort(o === 'a' ? (a, b) => a.pg - b.pg : o === 'n' ? (a, b) => a.prodi.localeCompare(b.prodi) : (a, b) => b.pg - a.pg);
    app.querySelector('#pgN').textContent = `${num(r.length)} prodi ditemukan${r.length > 300 ? ', ditampilkan 300 teratas' : ''}.`;
    app.querySelector('#pgSH').classList.toggle('hide', !sc);
    app.querySelector('#pgB').innerHTML = r.slice(0, 300).map(x => { const s = sc ? status(sc, x.pg) : null; return `<tr><td><b>${esc(x.prodi)}</b>${x.rumpun ? `<br><small class="mute">${esc(x.rumpun)}</small>` : ''}</td><td>${esc(x.kampus)}</td><td>${x.jenjang}</td><td>${esc(x.akr)}</td><td class="num">${x.pg}</td>${s ? `<td><span class="tag ${s.k}">${s.t}</span></td>` : '<td class="hide"></td>'}</tr>`; }).join('');
  };
  app.querySelectorAll('input,select').forEach(e => e.oninput = draw);
  draw();
}
ROUTES['passing-grade'] = view;
return { data, row: (i) => D && row(i), picker, status, combo, label };
})();
