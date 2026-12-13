/* Inti aplikasi: utilitas, format teks soal, lapisan data (Supabase atau mode demo), router */
window.APP = (() => {
const cfg = window.APP_CONFIG || {};
const ONLINE = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
const sb = ONLINE ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, { auth: { flowType: 'implicit', persistSession: true, detectSessionInUrl: true } }) : null;

/* ---------- utilitas ---------- */
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtTime = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0'); };
const fmtDate = (d) => new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
const num = (x, d = 0) => Number(x).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
let toastT;
const toast = (msg) => { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; t.classList.remove('hide'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hide'), 3200); };

/* Format teks soal/materi:
   - $...$ → rumus (KaTeX); tulis \$ untuk tanda dolar biasa
   - **tebal**, __garis bawah__, *miring*
   - baris berawalan | → tabel (baris |---| menandai judul di atasnya)
   - [img:path] → gambar */
function math(t) {
  if (!window.katex) return esc(t);
  try { return katex.renderToString(t, { throwOnError: false }); } catch (e) { return esc(t); }
}
function inline(s) {
  const parts = String(s).split(/(?<!\\)\$/);
  return parts.map((p, i) => {
    if (i % 2) return math(p);
    return esc(p.replace(/\\\$/g, '$')).replace(/\\\*/g, '&#42;')
      .replace(/&lt;(\/?)(b|i|u|sub|sup|br)&gt;/g, '<$1$2>')
      .replace(/\[img:([^\]]+)\]/g, (m, src) => `<img src="${src}" alt="Gambar soal" loading="lazy">`)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/__(.+?)__/g, '<u>$1</u>')
      .replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,;:!?]|$)/g, '$1<i>$2</i>');
  }).join('');
}
function fmt(s) {
  const L = String(s ?? '').split('\n'), out = []; let rows = [];
  const flush = () => {
    if (!rows.length) return; let head = null;
    if (rows.length > 1 && /^\|[\s:|-]+\|?$/.test(rows[1])) { head = rows[0]; rows = rows.slice(2); }
    const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    out.push(`<div class="tw"><table class="ntab">${head ? '<thead><tr>' + cells(head).map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead>' : ''}<tbody>${rows.map(r => '<tr>' + cells(r).map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`);
    rows = [];
  };
  for (const l of L) { if (/^\s*\|.*\|\s*$/.test(l)) rows.push(l.trim()); else { flush(); out.push(inline(l)); } }
  flush();
  return out.join('\n').replace(/\n?(<div class="tw">[\s\S]*?<\/div>)\n?/g, '$1');
}
/* teks bacaan: setiap baris menjadi paragraf rata kiri-kanan; tabel tetap tabel */
function para(s) {
  const L = String(s ?? '').split('\n'), out = []; let tb = [];
  const flush = () => { if (tb.length) { out.push(fmt(tb.join('\n'))); tb = []; } };
  for (const l of L) {
    if (/^\s*\|.*\|\s*$/.test(l)) { tb.push(l); continue; }
    flush();
    const t = l.trim(); if (!t) continue;
    const li = /^(•|-|\(\d+\)|\d+[.)]|[a-e][.)])\s/.test(t);
    out.push(`<p${li ? ' class="li"' : ''}>${inline(t)}</p>`);
  }
  flush();
  return out.join('');
}
/* materi ditulis sebagai HTML; rumus di dalamnya tetap memakai $...$ */
function mathHTML(html) { return String(html).replace(/(?<!\\)\$([^$]+?)(?<!\\)\$/g, (m, t) => math(t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'))).replace(/\\\$/g, '$'); }

let dlgCb = null;
function ask(title, text, cb, yes = 'Ya', no = 'Kembali') {
  $('dlgT').textContent = title; $('dlgP').textContent = text; $('dlgYes').textContent = yes; $('dlgNo').textContent = no || '';
  $('dlgNo').classList.toggle('hide', !no);
  dlgCb = cb; $('dlg').classList.remove('hide'); $('dlgYes').focus();
}
$('dlgNo').onclick = () => $('dlg').classList.add('hide');
$('dlgYes').onclick = () => { $('dlg').classList.add('hide'); const f = dlgCb; dlgCb = null; f && f(); };

const loaded = {};
function load(src) {
  if (!loaded[src]) loaded[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error('Gagal memuat ' + src)); }; document.head.appendChild(s); });
  return loaded[src];
}

/* ---------- penyimpanan lokal ---------- */
const local = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};

/* ---------- lapisan data ---------- */
const site = () => cfg.SITE_URL || location.href.split('#')[0];
const API = {
  online: ONLINE, sb,
  async session() { if (!ONLINE) return local.get('lcsName') ? { user: { id: 'demo' } } : null; const { data } = await sb.auth.getSession(); return data.session; },
  async signUp(name, email, password, sekolah) {
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name, sekolah }, emailRedirectTo: site() } });
    if (error) throw error; return data;
  },
  async signIn(email, password) { const { data, error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; return data; },
  async forgot(email) { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: site() }); if (error) throw error; },
  async setPassword(pw) { const { error } = await sb.auth.updateUser({ password: pw }); if (error) throw error; },
  async signOut() { if (ONLINE) await sb.auth.signOut(); else local.del('lcsName'); },
  async profile(user) {
    if (!ONLINE) return { id: 'demo', full_name: local.get('lcsName', 'Peserta'), sekolah: local.get('lcsSekolah', ''), role: 'user' };
    const { data } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    return data || { id: user.id, full_name: user.user_metadata?.full_name || '', email: user.email, role: 'user' };
  },
  async updateProfile(name, sekolah) {
    if (!ONLINE) { local.set('lcsName', name); local.set('lcsSekolah', sekolah); return; }
    const { error } = await sb.from('profiles').update({ full_name: name, sekolah }).eq('id', S.user.id); if (error) throw error;
  },
  async saveAttempt(a) {
    if (!ONLINE) { const h = local.get('lcsAttempts', []); a.id = 'L' + Date.now(); a.created_at = new Date().toISOString(); h.unshift(a); local.set('lcsAttempts', h.slice(0, 80)); return a.id; }
    const { data, error } = await sb.from('attempts').insert({ user_id: S.user.id, kind: a.kind, title: a.title, score: a.score, max_score: a.max_score, duration_sec: a.duration_sec, detail: a.detail }).select('id').single();
    if (error) throw error; return data.id;
  },
  async myAttempts() {
    if (!ONLINE) return local.get('lcsAttempts', []);
    const { data, error } = await sb.from('attempts').select('*').eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(100);
    if (error) throw error; return data;
  },
  async attempt(id) {
    if (!ONLINE) return local.get('lcsAttempts', []).find(a => String(a.id) === String(id));
    const { data, error } = await sb.from('attempts').select('*').eq('id', id).eq('user_id', S.user.id).maybeSingle();
    if (error) throw error; return data;
  }
};

/* ---------- state & router ---------- */
const S = { user: null, profile: null, route: '' };
const ROUTES = {}; // nama → fungsi(args)
const PUBLIC = ['masuk'];
function page(html, focus = false) {
  const app = $('app'); app.innerHTML = html;
  document.body.classList.toggle('focus', focus);
  scrollTo(0, 0);
  return app;
}
async function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'beranda';
  const [name, ...args] = h.split('/');
  if (!S.user && !PUBLIC.includes(name)) { S.after = h; location.hash = 'masuk'; return; }
  if (window.EXAM && EXAM.running() && name !== 'ujian') { history.replaceState(null, '', '#ujian'); EXAM.resume(); return; }
  const fn = ROUTES[name] || ROUTES.beranda;
  S.route = name;
  document.body.classList.toggle('noside', !S.user || name === 'masuk');
  document.querySelectorAll('#nav a[data-r]').forEach(a => a.classList.toggle('on', (a.dataset.r === name && (!a.dataset.p || a.dataset.p === args[0])) || (name === 'hasil' && a.dataset.r === 'tryout')));
  document.querySelectorAll('#navSub a').forEach(a => a.classList.toggle('on', name === 'materi' && args[0] === a.dataset.s));
  drawer(false);
  try { await fn(...args); } catch (e) { console.error(e); page(`<div class="msg err">Terjadi kesalahan: ${esc(e.message)}</div>`); }
}
function drawer(open) {
  $('sidebar').classList.toggle('open', open); $('scrim').classList.toggle('hide', !open);
  $('menuBtn').setAttribute('aria-expanded', open);
}
$('menuBtn').onclick = () => drawer(true);
$('scrim').onclick = () => drawer(false);
$('sideOut').onclick = () => ask('Keluar?', 'Anda akan keluar dari akun ini.', async () => { await API.signOut(); S.user = null; location.hash = 'masuk'; });
function paintMe() {
  const n = S.profile?.full_name || 'Peserta';
  $('meName').textContent = n; $('meAv').textContent = n.trim()[0]?.toUpperCase() || '?';
  $('meRole').textContent = S.profile?.sekolah || (ONLINE ? 'Peserta' : 'Mode demo');
  $('who').textContent = n;
}
$('navSub').innerHTML = SUBTES.map(s => `<a href="#materi/${s.id}" data-s="${s.id}">${s.id}</a>`).join('');

async function boot() {
  $('demoBanner').classList.toggle('hide', ONLINE);
  const ses = await API.session();
  if (ses) { S.user = ses.user; S.profile = await API.profile(ses.user); paintMe(); }
  if (ONLINE) sb.auth.onAuthStateChange(async (ev, ses2) => {
    if (ev === 'PASSWORD_RECOVERY') { S.recovery = true; location.hash = 'akun'; }
    if (ses2 && !S.user) { S.user = ses2.user; S.profile = await API.profile(ses2.user); paintMe(); location.hash = S.after || 'beranda'; }
  });
  addEventListener('hashchange', route);
  route();
}

return { $, esc, fmt, para, inline, mathHTML, shuffle, fmtTime, fmtDate, num, toast, ask, load, local, API, S, ROUTES, page, route, paintMe, boot, cfg, ONLINE };
})();
