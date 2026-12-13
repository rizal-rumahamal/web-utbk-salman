/* Psikotes minat (RIASEC) & bakat (kecerdasan majemuk) + rekomendasi jurusan */
window.PSIKO = (() => {
const { esc, page, local, ROUTES, API, shuffle, fmtDate, num } = APP;
const R = () => local.get('lcsPsi', {});
const KODE = ['R', 'I', 'A', 'S', 'E', 'C'];

function intro() {
  const r = R();
  page(`<div class="phead"><div><h1>Psikotes minat &amp; bakat</h1><p>Kenali minat dan potensi Anda sebelum memilih jurusan. Jawab sesuai diri Anda sekarang, bukan yang ideal. Tidak ada jawaban benar atau salah.</p></div></div>
  <div class="cards">
    <a class="tile" href="#psikotes/minat"><span class="badge">RIASEC</span><h3>Tes minat karier</h3><p>48 pernyataan tentang kegiatan yang Anda sukai. Menghasilkan kode Holland (misalnya I-A-S) dan bidang yang cocok.</p><span class="meta">${r.minat ? 'Hasil: ' + r.minat.kode + ' · ulangi' : '± 8 menit'}</span></a>
    <a class="tile" href="#psikotes/bakat"><span class="badge">MI</span><h3>Tes bakat (kecerdasan majemuk)</h3><p>40 pernyataan tentang kemampuan Anda di 8 bidang kecerdasan: bahasa, logika, spasial, gerak, musik, sosial, diri, dan alam.</p><span class="meta">${r.bakat ? 'Sudah dikerjakan · ulangi' : '± 6 menit'}</span></a>
    <a class="tile" href="#psikotes/hasil"><span class="badge">★</span><h3>Rekomendasi jurusan</h3><p>Gabungan hasil minat, bakat, dan skor Try Out Anda: daftar prodi yang cocok beserta passing grade-nya.</p><span class="meta">${r.minat && r.bakat ? 'Lihat rekomendasi' : 'Kerjakan kedua tes dulu'}</span></a>
  </div>
  <p class="small mute" style="margin-top:18px">Tes ini alat bantu refleksi untuk memilih jurusan, bukan tes psikologi resmi. Untuk keputusan penting, diskusikan juga dengan guru BK atau psikolog.</p>`);
}

function run(jenis) {
  const D = jenis === 'minat' ? PSI.minat : PSI.bakat;
  const items = shuffle(Object.entries(D).flatMap(([k, v]) => v.item.map(t => ({ k, t }))));
  const ans = new Array(items.length).fill(null); let i = 0;
  const app = page(`<p class="crumb"><a href="#psikotes">Psikotes</a> / ${jenis === 'minat' ? 'Tes minat' : 'Tes bakat'}</p>
  <div class="phead"><div><h1>${jenis === 'minat' ? 'Tes minat karier (RIASEC)' : 'Tes bakat (kecerdasan majemuk)'}</h1><p>Seberapa sesuai pernyataan berikut dengan diri Anda? Pilih jawaban lalu otomatis lanjut ke pernyataan berikutnya.</p></div></div>
  <section class="card" style="max-width:760px"><div class="row"><b id="pN"></b><span class="sp"></span><span class="mute small" id="pP"></span></div><div class="pbar"><i id="pB"></i></div>
  <p style="font-size:19px;font-weight:600;min-height:64px" id="pT"></p><div class="likert" id="pL"></div>
  <div class="row" style="margin-top:16px"><button class="btn" id="pPrev">Sebelumnya</button><span class="sp"></span><button class="btn pri hide" id="pDone">Lihat hasil</button></div></section>`);
  const draw = () => {
    const done = ans.filter(a => a != null).length;
    app.querySelector('#pN').textContent = `Pernyataan ${i + 1} dari ${items.length}`;
    app.querySelector('#pP').textContent = `${done} terjawab`;
    app.querySelector('#pB').style.width = (done / items.length * 100) + '%';
    app.querySelector('#pT').textContent = items[i].t;
    app.querySelector('#pL').innerHTML = PSI.skala.map((s, v) => `<button type="button" class="${ans[i] === v + 1 ? 'sel' : ''}" data-v="${v + 1}">${s}</button>`).join('');
    app.querySelectorAll('#pL button').forEach(b => b.onclick = () => { ans[i] = +b.dataset.v; const nx = ans.findIndex((a, j) => a == null && j > i); const any = ans.indexOf(null); if (nx >= 0) i = nx; else if (any >= 0) i = any; draw(); });
    app.querySelector('#pPrev').disabled = i === 0;
    app.querySelector('#pDone').classList.toggle('hide', done < items.length);
  };
  app.querySelector('#pPrev').onclick = () => { i--; draw(); };
  app.querySelector('#pDone').onclick = async () => {
    const sk = {}; Object.keys(D).forEach(k => sk[k] = 0);
    items.forEach((it, j) => sk[it.k] += ans[j]);
    const max = {}; Object.entries(D).forEach(([k, v]) => max[k] = v.item.length * 5);
    const pct = {}; Object.keys(D).forEach(k => pct[k] = Math.round((sk[k] - max[k] / 5) / (max[k] - max[k] / 5) * 100));
    const urut = Object.keys(D).sort((a, b) => pct[b] - pct[a]);
    const r = R(); r[jenis] = { pct, urut, kode: jenis === 'minat' ? urut.slice(0, 3).join('') : urut.slice(0, 3).join('-'), at: new Date().toISOString() }; local.set('lcsPsi', r);
    try { await API.saveAttempt({ kind: jenis === 'minat' ? 'MINAT' : 'BAKAT', title: jenis === 'minat' ? 'Tes minat (RIASEC)' : 'Tes bakat', score: pct[urut[0]], max_score: 100, duration_sec: 0, detail: r[jenis] }); } catch (e) { }
    location.hash = 'psikotes/hasil';
  };
  draw();
}

function bars(D, h) { return `<div class="riasec">${h.urut.map(k => `<div class="r"><span><b>${esc(D[k].nama)}</b></span><div class="bar"><i style="width:${Math.max(3, h.pct[k])}%"></i></div><span class="small"><b>${h.pct[k]}</b></span></div>`).join('')}</div>`; }

async function hasil() {
  const r = R();
  if (!r.minat && !r.bakat) { location.hash = 'psikotes'; return; }
  const top = r.minat ? r.minat.urut.slice(0, 3) : [];
  const app = page(`<p class="crumb"><a href="#psikotes">Psikotes</a> / Hasil</p><div class="phead"><div><h1>Hasil psikotes &amp; rekomendasi</h1><p>Rekomendasi ini memadukan minat, bakat, dan skor Try Out terakhir Anda.</p></div></div>
  <div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
  <section class="card">${r.minat ? `<h3 style="color:var(--deep)">Minat: kode <span style="color:var(--acc)">${r.minat.kode}</span></h3><p class="mute small" style="margin:4px 0 14px">${fmtDate(r.minat.at)}</p>${bars(PSI.minat, r.minat)}
    <div class="prose" style="margin-top:16px">${top.map(k => `<p><b>${esc(PSI.minat[k].nama)}</b>: ${esc(PSI.minat[k].sifat)} <br><span class="mute small">Contoh profesi: ${PSI.minat[k].kerja.join(', ')}.</span></p>`).join('')}</div>`
    : `<h3>Tes minat belum dikerjakan</h3><p class="mute" style="margin:8px 0 14px">Kerjakan untuk mendapat rekomendasi jurusan.</p><a class="btn pri" href="#psikotes/minat">Mulai tes minat</a>`}</section>
  <section class="card">${r.bakat ? `<h3 style="color:var(--deep)">Bakat terkuat: ${esc(PSI.bakat[r.bakat.urut[0]].nama)}</h3><p class="mute small" style="margin:4px 0 14px">${fmtDate(r.bakat.at)}</p>${bars(PSI.bakat, r.bakat)}
    <p style="margin-top:14px" class="small">${r.bakat.urut.slice(0, 3).map(k => PSI.bakat[k].sub.length ? `Bakat <b>${esc(PSI.bakat[k].nama)}</b> mendukung subtes ${PSI.bakat[k].sub.join(', ')}.` : '').filter(Boolean).join(' ') || 'Bakat terkuat Anda lebih banyak terpakai di luar tes tulis: manfaatkan untuk memilih jurusan dan kegiatan.'}</p>`
    : `<h3>Tes bakat belum dikerjakan</h3><p class="mute" style="margin:8px 0 14px">Kerjakan untuk melengkapi rekomendasi.</p><a class="btn pri" href="#psikotes/bakat">Mulai tes bakat</a>`}</section></div>
  <section class="sec" id="rek"></section>`);
  if (!r.minat) return;
  await PG.data();
  const skor = local.get('lcsLastScore', null);
  const kunci = top.flatMap((k, w) => PSI.minat[k].kunci.map(x => ({ x, w: 3 - w })));
  const rows = window.PG_DATA ? PG_DATA.R.map((x, i) => PG.row(i)) : [];
  const cocok = rows.map(r2 => { const p = r2.prodi.toLowerCase(); const m = kunci.filter(k => p.includes(k.x)); return m.length ? { r: r2, sk: Math.max(...m.map(z => z.w)) } : null; }).filter(Boolean);
  const prodiNama = [...new Map(cocok.sort((a, b) => b.sk - a.sk).map(c => [c.r.prodi, c])).values()].slice(0, 18);
  const el = app.querySelector('#rek');
  const draw = (sc) => {
    const dalam = sc ? cocok.filter(c => c.r.jenjang === 'S1' && sc >= c.r.pg - 10).sort((a, b) => b.sk - a.sk || b.r.pg - a.r.pg).slice(0, 15) : [];
    el.innerHTML = `<h2>Jurusan yang cocok dengan minat Anda</h2><div class="chips" style="margin-bottom:18px">${prodiNama.map(c => `<span>${esc(c.r.prodi)}</span>`).join('')}</div>
    <div class="card"><div class="row"><h3 style="color:var(--deep)" class="sp">Pilihan realistis sesuai skor</h3><label class="f" style="min-width:160px">Skor UTBK<input class="i" id="rS" type="number" value="${sc ? Math.round(sc) : ''}" placeholder="mis. 620"></label></div>
    ${sc ? (dalam.length ? `<p class="small mute" style="margin:6px 0 10px">Prodi S1 yang sesuai minat dan passing grade-nya tidak lebih dari 10 poin di atas skor ${Math.round(sc)}.</p><div class="tw"><table class="pgtab"><thead><tr><th>Prodi</th><th>Kampus</th><th style="text-align:right">PG</th></tr></thead><tbody>${dalam.map(c => `<tr><td>${esc(c.r.prodi)}</td><td>${esc(c.r.kampus)}</td><td class="num">${c.r.pg}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute" style="margin-top:8px">Belum ada prodi sesuai minat yang masuk dengan skor ini. Tingkatkan skor lewat latihan dan Try Out.</p>')
      : '<p class="mute" style="margin-top:8px">Kerjakan Try Out atau isi skor perkiraan untuk melihat prodi yang realistis.</p>'}
    <div class="row" style="margin-top:14px"><a class="btn" href="#passing-grade">Cari semua passing grade</a><a class="btn pri" href="#tryout">Kerjakan Try Out</a></div></div>`;
    el.querySelector('#rS').onchange = (e) => draw(+e.target.value || null);
  };
  draw(skor);
}

ROUTES.psikotes = (x) => x === 'minat' || x === 'bakat' ? run(x) : x === 'hasil' ? hasil() : intro();
return {};
})();
