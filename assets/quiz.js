/* Tampilan satu soal (pilihan ganda, benar/salah majemuk, isian) — dipakai di materi, latihan, Try Out, dan pembahasan.
   Format soal:
   pilihan ganda : { q, o:[...], a: indeks kunci, e: pembahasan }
   benar/salah   : { k:'bs', q, st:[pernyataan...], a:[true,false,...], lab?:['Benar','Salah'], e }
   isian         : { k:'is', q, a: angka/teks kunci, e }
   opsional      : w (id wacana), img, t (topik), d (tingkat 1–3) */
window.QUIZ = (() => {
const { esc, fmt } = APP;
const L = 'ABCDE';
const kind = (q) => q.k || 'pg';
function answered(q, a) {
  if (a == null) return false;
  if (kind(q) === 'bs') return Array.isArray(a) && q.st.every((_, i) => a[i] === true || a[i] === false);
  if (kind(q) === 'is') return String(a).trim() !== '';
  return Number.isInteger(a);
}
function normNum(s) { return String(s).trim().replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.').toLowerCase(); }
function correct(q, a) {
  if (!answered(q, a)) return false;
  if (kind(q) === 'bs') return q.st.every((_, i) => a[i] === q.a[i]);
  if (kind(q) === 'is') { const k = [].concat(q.a).map(normNum), x = normNum(a); return k.includes(x) || (k.some(v => !isNaN(+v)) && !isNaN(+x) && k.some(v => Math.abs(+v - +x) < 1e-9)); }
  return a === q.a;
}
function keyText(q) {
  if (kind(q) === 'bs') { const lab = q.lab || ['Benar', 'Salah']; return q.st.map((s, i) => `(${i + 1}) ${q.a[i] ? lab[0] : lab[1]}`).join(', '); }
  if (kind(q) === 'is') return [].concat(q.a)[0];
  return L[q.a];
}
/* html satu soal. a = jawaban peserta; rev = tampilkan kunci */
function html(q, a, { rev = false, no = null } = {}) {
  let h = `<div class="qtext">${no ? `<b>${no}.</b> ` : ''}${fmt(q.q)}</div>`;
  if (q.img) h += `<img src="${esc(q.img)}" alt="Gambar soal" style="display:block;max-width:min(100%,460px);margin:12px auto;background:#fff;border-radius:8px">`;
  const k = kind(q);
  if (k === 'bs') {
    const lab = q.lab || ['Benar', 'Salah'];
    h += `<table class="bs"><thead><tr><th>Pernyataan</th><th class="c">${lab[0]}</th><th class="c">${lab[1]}</th></tr></thead><tbody>` +
      q.st.map((s, i) => {
        const cls = rev ? (a && a[i] === q.a[i] ? 'ok' : 'no') : '';
        const cell = (v) => `<td class="c ${rev && q.a[i] === v ? 'k' : ''}"><input type="radio" name="bs${i}" data-bs="${i}" data-v="${v ? 1 : 0}" ${a && a[i] === v ? 'checked' : ''} ${rev ? 'disabled' : ''} aria-label="${esc(v ? lab[0] : lab[1])} untuk pernyataan ${i + 1}"></td>`;
        return `<tr class="${cls}"><td>${fmt(s)}</td>${cell(true)}${cell(false)}</tr>`;
      }).join('') + '</tbody></table>';
  } else if (k === 'is') {
    h += `<div class="isian"><input class="i" data-is inputmode="decimal" placeholder="Tulis jawaban" value="${esc(a ?? '')}" ${rev ? 'disabled' : ''}>${rev ? `<span class="tag ${correct(q, a) ? 'ok' : 'bad'}">Kunci: ${esc(keyText(q))}</span>` : ''}</div>`;
  } else {
    h += '<div class="opts">' + q.o.map((o, i) => {
      let c = '';
      if (rev) { if (i === q.a) c = 'ok'; else if (i === a) c = 'no'; } else if (i === a) c = 'sel';
      return `<button type="button" class="opt ${c}" data-o="${i}" ${rev ? 'disabled' : ''}><span class="l">${L[i]}</span><span>${fmt(o)}</span></button>`;
    }).join('') + '</div>';
  }
  if (rev) {
    const st = !answered(q, a) ? '<span class="tag">Tidak dijawab</span>' : correct(q, a) ? '<span class="tag ok">Benar</span>' : '<span class="tag bad">Salah</span>';
    h += `<div class="expl"><b class="h">Pembahasan ${st} · Kunci: ${esc(keyText(q))}</b>${fmt(q.e || 'Pembahasan belum tersedia.')}</div>`;
  }
  return h;
}
/* pasang aksi klik; get() mengembalikan jawaban sekarang, set(v) menyimpan */
function bind(box, q, get, set) {
  box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const v = +b.dataset.o; set(get() === v ? null : v); });
  box.querySelectorAll('[data-bs]').forEach(r => r.onchange = () => { const cur = (get() || []).slice(); cur[+r.dataset.bs] = r.dataset.v === '1'; set(cur); });
  const inp = box.querySelector('[data-is]'); if (inp) inp.oninput = () => set(inp.value);
}
/* blok latihan mandiri (materi): kerjakan semua, lalu periksa */
function block(el, list, { title = 'Latihan', id = '', onDone } = {}) {
  const ans = list.map(() => null); let done = false;
  const paint = () => {
    el.innerHTML = list.map((q, i) => `<article class="ex" data-i="${i}"><div class="qh">Soal ${i + 1}${q.d === 3 ? ' · HOTS' : ''}</div>${html(q, ans[i], { rev: done })}</article>`).join('') +
      (done ? `<div class="msg ok" style="margin-top:8px"><b>Skor: ${ans.filter((a, i) => correct(list[i], a)).length} dari ${list.length} benar.</b> Pelajari pembahasan soal yang salah, lalu ulangi.</div><div class="row" style="margin-top:12px"><button class="btn pri" data-again>Ulangi latihan</button></div>`
        : `<div class="row"><button class="btn pri" data-check>Periksa jawaban</button><span class="mute small">${list.length} soal</span></div>`);
    el.querySelectorAll('article.ex').forEach(art => { const i = +art.dataset.i; if (!done) bind(art, list[i], () => ans[i], v => { ans[i] = v; if (kind(list[i]) !== 'is') { const y = scrollY; paintOne(art, i); scrollTo(0, y); } }); });
    const c = el.querySelector('[data-check]'); if (c) c.onclick = () => {
      const kosong = ans.filter((a, i) => !answered(list[i], a)).length;
      const go = () => { done = true; paint(); el.scrollIntoView({ behavior: 'smooth' }); onDone && onDone(ans.filter((a, i) => correct(list[i], a)).length, list.length); };
      if (kosong) APP.ask('Periksa jawaban?', `Masih ada ${kosong} soal yang belum dijawab.`, go, 'Periksa'); else go();
    };
    const g = el.querySelector('[data-again]'); if (g) g.onclick = () => { ans.fill(null); done = false; paint(); el.scrollIntoView({ behavior: 'smooth' }); };
  };
  const paintOne = (art, i) => { art.innerHTML = `<div class="qh">Soal ${i + 1}${list[i].d === 3 ? ' · HOTS' : ''}</div>${html(list[i], ans[i])}`; bind(art, list[i], () => ans[i], v => { ans[i] = v; if (kind(list[i]) !== 'is') paintOne(art, i); }); };
  paint();
}
return { html, bind, block, answered, correct, keyText, kind, L };
})();
