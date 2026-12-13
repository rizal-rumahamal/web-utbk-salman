/* Unduh PDF materi: menyusun tampilan siap cetak lalu membuka dialog cetak browser.
   Peserta memilih "Simpan sebagai PDF" (berfungsi di laptop maupun HP). */
window.CETAK = (() => {
const { esc, fmt, mathHTML, toast } = APP;
const L = 'ABCDE';
const BAG = { semua: 'Materi, Contoh & Latihan', materi: 'Ringkasan Materi', contoh: 'Contoh Soal & Pembahasan', latihan: 'Latihan Soal & Kunci' };

function soal(q, no) {
  let h = `<div class="pq"><div class="pqt"><b>${no}.</b> ${q.d === 3 ? '<span class="ph">HOTS</span> ' : ''}${fmt(q.q)}</div>`;
  if (q.img) h += `<img src="${esc(q.img)}" alt="" class="pimg">`;
  const k = QUIZ.kind(q);
  if (k === 'bs') {
    const lab = q.lab || ['Benar', 'Salah'];
    h += `<table class="pbs"><thead><tr><th>Pernyataan</th><th>${lab[0]}</th><th>${lab[1]}</th></tr></thead><tbody>${q.st.map(s => `<tr><td>${fmt(s)}</td><td></td><td></td></tr>`).join('')}</tbody></table>`;
  } else if (k === 'is') {
    h += `<p class="pis">Jawaban: ..................................</p>`;
  } else {
    h += `<div class="po">${q.o.map((o, i) => `<div><b>${L[i]}.</b> <span>${fmt(o)}</span></div>`).join('')}</div>`;
  }
  return h + '</div>';
}
const kunci = (q, no) => `<div class="pk"><b>${no}. Kunci: ${esc(QUIZ.keyText(q))}</b><div>${fmt(q.e || '')}</div></div>`;

function bagian(t, b) {
  let h = '';
  if (b === 'semua' || b === 'materi') h += `<section class="ps"><h2>Ringkasan materi</h2><div class="prose">${mathHTML(t.html || '')}</div></section>`;
  if ((b === 'semua' || b === 'contoh') && (t.contoh || []).length)
    h += `<section class="ps ${b === 'semua' ? 'pb' : ''}"><h2>Contoh soal &amp; pembahasan</h2>${t.contoh.map((q, i) => soal(q, i + 1) + kunci(q, i + 1)).join('')}</section>`;
  if ((b === 'semua' || b === 'latihan') && (t.latihan || []).length)
    h += `<section class="ps ${b === 'semua' ? 'pb' : ''}"><h2>Latihan soal</h2><p class="pn">Kerjakan dahulu, lalu cocokkan dengan kunci di halaman berikutnya.</p>${t.latihan.map((q, i) => soal(q, i + 1)).join('')}</section>
      <section class="ps pb"><h2>Kunci jawaban &amp; pembahasan latihan</h2>${t.latihan.map((q, i) => kunci(q, i + 1)).join('')}</section>`;
  return h;
}

function cetak(judul, isi, file) {
  let box = document.getElementById('printArea');
  if (!box) { box = document.createElement('div'); box.id = 'printArea'; document.body.appendChild(box); }
  box.innerHTML = `<header class="phd"><img src="assets/brand/logo.svg" alt="" onerror="this.remove()"><div><b>Learning Camp Salman</b><small>Persiapan UTBK SNBT</small></div></header>${judul}${isi}`;
  const t0 = document.title;
  document.title = file;
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); document.title = t0; removeEventListener('afterprint', done); };
  addEventListener('afterprint', done);
  toast('Pada jendela cetak, pilih "Simpan sebagai PDF".');
  setTimeout(() => window.print(), 300);
}

/* satu topik: b = semua | materi | contoh | latihan */
function topik(s, t, b = 'semua') {
  cetak(`<div class="ptitle"><span>${esc(s.id)} · ${esc(s.nama)}</span><h1>${esc(t.judul)}</h1><p>${BAG[b]}</p></div>`, bagian(t, b),
    `LCS ${s.id} - ${t.judul} - ${BAG[b]}`.replace(/[\\/:*?"<>|&]/g, ' '));
}
/* semua topik satu subtes */
function subtes(s, ts) {
  cetak(`<div class="ptitle"><span>Modul lengkap</span><h1>${esc(s.nama)} (${esc(s.id)})</h1><p>${ts.length} topik: materi, contoh soal, latihan, dan kunci</p><ol>${ts.map(t => `<li>${esc(t.judul)}</li>`).join('')}</ol></div>`,
    ts.map(t => `<div class="pb"><h1 class="pth">${esc(t.judul)}</h1>${bagian(t, 'semua')}</div>`).join(''), `LCS ${s.id} - Modul ${s.nama}`.replace(/[\\/:*?"<>|&]/g, ' '));
}
/* tombol menu unduh untuk halaman topik */
const menu = () => `<details class="dlpdf"><summary class="btn">⬇ Unduh PDF</summary><div class="dlmenu">${Object.entries(BAG).map(([k, v]) => `<button type="button" data-pdf="${k}">${k === 'semua' ? '<b>Lengkap</b> · ' : ''}${v}</button>`).join('')}</div></details>`;
document.addEventListener('click', e => document.querySelectorAll('details.dlpdf[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));
return { topik, subtes, menu };
})();
