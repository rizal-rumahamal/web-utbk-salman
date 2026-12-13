// Validasi struktur materi: node tools/check-materi.js
global.window = global; global.MATERI = {};
const fs = require('fs'), ids = ['PU','PPU','PBM','PK','LBI','LBE','PM'];
let err = 0, tot = 0;
for (const id of ids) {
  require('../assets/data/materi-' + id.toLowerCase() + '.js');
  const M = MATERI[id]; if (!M || !M.topik) { console.log(id, 'kosong'); err++; continue; }
  const seen = new Set();
  M.topik.forEach(t => {
    if (seen.has(t.id)) { console.log(id, 'id ganda', t.id); err++; } seen.add(t.id);
    if (!t.html || !t.judul) { console.log(id, t.id, 'tanpa html/judul'); err++; }
    [['contoh', t.contoh], ['latihan', t.latihan]].forEach(([nm, arr]) => (arr || []).forEach((q, i) => {
      tot++; const w = `${id}/${t.id}/${nm}${i + 1}`;
      if (!q.q || !q.e) { console.log(w, 'q/e kosong'); err++; }
      if (q.k === 'bs') { if (!Array.isArray(q.st) || q.st.length !== q.a.length) { console.log(w, 'bs tidak cocok'); err++; } }
      else if (q.k === 'is') { if (q.a === undefined) { console.log(w, 'isian tanpa kunci'); err++; } }
      else { if (!Array.isArray(q.o) || q.o.length < 4 || q.o.length > 5 || !(q.a >= 0 && q.a < q.o.length)) { console.log(w, 'pg tidak valid'); err++; } }
      Object.keys(q).forEach(k => { if (!'t d q o a e w img k st lab'.split(' ').includes(k)) { console.log(w, 'kunci asing', k); err++; } });
    }));
  });
  console.log(id, M.topik.length, 'topik');
}
console.log('soal', tot, 'galat', err); process.exit(err ? 1 : 0);
