/* Unduh PDF materi: PDF dibuat di browser dengan html2pdf.js (dimuat saat dibutuhkan)
   lalu langsung terunduh tanpa dialog cetak. Berfungsi di laptop maupun HP. */
window.CETAK = (() => {
const { esc, fmt, mathHTML, toast } = APP;
const L = 'ABCDE';
const BAG = { semua: 'Materi, Contoh & Latihan', materi: 'Ringkasan Materi', contoh: 'Contoh Soal & Pembahasan', latihan: 'Latihan Soal & Kunci', modul: 'Materi & Contoh Soal' };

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
  const h = [];
  if (b === 'semua' || b === 'materi' || b === 'modul') h.push(`<section class="ps"><h2>Ringkasan materi</h2><div class="prose">${mathHTML(t.html || '')}</div></section>`);
  if ((b === 'semua' || b === 'contoh' || b === 'modul') && (t.contoh || []).length)
    h.push(`<section class="ps"><h2>Contoh soal &amp; pembahasan</h2>${t.contoh.map((q, i) => soal(q, i + 1) + kunci(q, i + 1)).join('')}</section>`);
  if ((b === 'semua' || b === 'latihan') && (t.latihan || []).length)
    h.push(`<section class="ps"><h2>Latihan soal</h2><p class="pn">Kerjakan dahulu, lalu cocokkan dengan kunci di halaman berikutnya.</p>${t.latihan.map((q, i) => soal(q, i + 1)).join('')}</section>`,
      `<section class="ps"><h2>Kunci jawaban &amp; pembahasan latihan</h2>${t.latihan.map((q, i) => kunci(q, i + 1)).join('')}</section>`);
  return h;
}

/* susun beberapa potongan HTML menjadi satu PDF lalu langsung diunduh */
const PW = 703; // lebar isi halaman A4 (210 mm − margin 24 mm) dalam piksel CSS
let busy = false;
/* buang halaman terakhir sebuah potongan bila isinya kosong (sisa margin bawah) */
function trim(w) {
  let cv;
  return w.get('canvas').then(c => { cv = c; }).get('pdf').then(pdf => {
    const ph = Math.floor(cv.width * 271 / 186), rest = cv.height % ph;
    if (!rest || cv.height <= ph) return;
    const d = cv.getContext('2d').getImageData(0, cv.height - rest, cv.width, rest).data;
    for (let i = 0; i < d.length; i += 16) if (d[i] < 235 || d[i + 1] < 235 || d[i + 2] < 235) return;
    pdf.deletePage(pdf.internal.getNumberOfPages());
  });
}
/* html2canvas tidak bisa menggambar SVG KaTeX (tanda akar, panah) yang lebarnya memakai satuan em:
   ubah ukurannya ke piksel nyata sebelum digambar */
function fixSvg(doc) {
  doc.querySelectorAll('.katex svg').forEach(sv => {
    const r = sv.getBoundingClientRect();
    if (r.width && r.height) { sv.setAttribute('width', r.width); sv.setAttribute('height', r.height); sv.style.width = r.width + 'px'; sv.style.height = r.height + 'px'; }
  });
}
async function cetak(judul, potong, file) {
  if (busy) return; busy = true;
  const wait = document.createElement('div'); wait.className = 'pdfwait';
  wait.innerHTML = '<div>Menyiapkan PDF…<small>Mohon tunggu, berkas akan langsung terunduh.</small></div>';
  document.body.appendChild(wait);
  try {
    await APP.load('assets/vendor/html2pdf.bundle.min.js');
    if (document.fonts) await document.fonts.ready;
    const head = `<header class="phd"><img src="assets/brand/rumah-amal-salman.svg" alt=""><div><b>Learning Camp</b><small>Persiapan UTBK SNBT 2027</small></div></header>${judul}`;
    const parts = potong.filter(x => x != null); parts[0] = head + (parts[0] || '');
    // ukur tinggi tiap potongan agar skala kanvas aman untuk HP (batas luas kanvas)
    const probe = document.createElement('div'); probe.style.cssText = `position:fixed;left:-9999px;top:0;width:${PW}px`; document.body.appendChild(probe);
    const scales = parts.map(h => { probe.innerHTML = `<div class="pdfdoc">${h}</div>`; const ht = probe.scrollHeight || 1000; return Math.max(1, Math.min(2, Math.sqrt(14e6 / (PW * ht)))); });
    probe.remove();
    const opt = (sc) => ({ margin: [12, 12, 14, 12], filename: file + '.pdf', image: { type: 'jpeg', quality: 0.92 },
      html2canvas: { scale: sc, useCORS: true, backgroundColor: '#ffffff', logging: false, scrollX: 0, scrollY: 0, onclone: fixSvg },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['css'], avoid: ['.pq', '.pk', 'tr', '.box', 'h3', 'h2', '.ptitle', 'li', '.phd'] } });
    const el = (h) => { const d = document.createElement('div'); d.className = 'pdfdoc'; d.innerHTML = h; return d; };
    let w = html2pdf().set(opt(scales[0])).from(el(parts[0])).toPdf();
    w = trim(w);
    parts.slice(1).forEach((h, i) => { w = trim(w.get('pdf').then(pdf => pdf.addPage()).set(opt(scales[i + 1])).from(el(h)).toContainer().toCanvas().toPdf()); });
    await w.get('pdf').then(pdf => {
      const n = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= n; i++) { pdf.setPage(i); pdf.setFontSize(8); pdf.setTextColor(110, 130, 150); pdf.text(`Learning Camp Salman  ·  ${file.replace(/^LCS /, '')}`, 12, 290); pdf.text(`${i} / ${n}`, 198, 290, { align: 'right' }); }
    });
    await w.save();
    toast('PDF berhasil diunduh.');
  } catch (e) { console.error(e); toast('Gagal membuat PDF: ' + e.message); }
  finally { wait.remove(); busy = false; }
}

/* satu topik: b = semua | materi | contoh | latihan */
function topik(s, t, b = 'semua') {
  cetak(`<div class="ptitle"><span>${esc(s.id)} · ${esc(s.nama)}</span><h1>${esc(t.judul)}</h1><p>${BAG[b]}</p></div>`, bagian(t, b),
    `LCS ${s.id} - ${t.judul} - ${BAG[b]}`.replace(/&/g, 'dan').replace(/[\\/:*?"<>|]/g, ' '));
}
/* semua topik satu subtes */
function subtes(s, ts) {
  cetak(`<div class="ptitle"><span>Modul lengkap</span><h1>${esc(s.nama)} (${esc(s.id)})</h1><p>${ts.length} topik: materi, contoh soal, latihan, dan kunci</p><ol>${ts.map(t => `<li>${esc(t.judul)}</li>`).join('')}</ol></div>`,
    [''].concat(ts.flatMap(t => { const p = bagian(t, 'semua'); p[0] = `<h1 class="pth">${esc(t.judul)}</h1>` + p[0]; return p; })), `LCS ${s.id} - Modul ${s.nama}`.replace(/&/g, 'dan').replace(/[\\/:*?"<>|]/g, ' '));
}
/* tombol menu unduh untuk halaman topik */
const menu = () => `<details class="dlpdf"><summary class="btn">⬇ Unduh PDF</summary><div class="dlmenu">${Object.entries(BAG).filter(([k]) => k !== 'modul').map(([k, v]) => `<button type="button" data-pdf="${k}">${k === 'semua' ? '<b>Lengkap</b> · ' : ''}${v}</button>`).join('')}</div></details>`;
document.addEventListener('click', e => document.querySelectorAll('details.dlpdf[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));
return { topik, subtes, menu };
})();
