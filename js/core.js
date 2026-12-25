/* CENDEKIA — core.js
 * Inti frontend: penyimpanan lokal, API (batch + dedup + retry + antrean offline),
 * cache SWR (tampil instan dari perangkat, perbarui diam-diam), router hash,
 * kerangka tata letak per peran, komponen UI, grafik SVG, dan pelacak waktu aktif.
 */
(function () {
  'use strict';
  const CK = (window.CK = {});
  const VERSI = '1.1.0';
  CK.VERSI = VERSI;

  // ======================= PENYIMPANAN LOKAL =======================
  const mem = {};
  const S = (CK.S = {
    get(k, d) {
      if (k in mem) return mem[k];
      try { const v = localStorage.getItem('ck:' + k); mem[k] = v === null ? d : JSON.parse(v); } catch (e) { mem[k] = d; }
      return mem[k] === undefined ? d : mem[k];
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem('ck:' + k, JSON.stringify(v)); } catch (e) { /* penuh: abaikan */ } },
    del(k) { delete mem[k]; try { localStorage.removeItem('ck:' + k); } catch (e) {} },
    hapusAwalan(p) { Object.keys(localStorage).forEach(k => { if (k.indexOf('ck:' + p) === 0) { localStorage.removeItem(k); delete mem[k.slice(3)]; } }); }
  });
  CK.perangkat = S.get('perangkat') || (function () { const id = 'D' + Math.random().toString(36).slice(2) + Date.now().toString(36); S.set('perangkat', id); return id; })();

  // ======================= SESI =======================
  CK.sesi = S.get('sesi', null); // { token, profil }
  CK.profil = () => (CK.sesi ? CK.sesi.profil : null);
  CK.peran = () => (CK.sesi ? CK.sesi.profil.peran : '');
  CK.simpanSesi = function (res) { CK.sesi = { token: res.token, profil: res.profil, t: Date.now() }; S.set('sesi', CK.sesi); };
  CK.keluar = function (pesan) {
    if (CK.tracker) CK.tracker.flush(true);
    CK.sesi = null; S.del('sesi'); S.hapusAwalan('swr:');
    if (pesan) CK.toast(pesan, 'galat');
    CK.go('#/');
  };

  // ======================= API =======================
  const BACA = /^(boot|ping|beranda|riwayat|laporan|guru|detail|saran(Guru|Daftar)|konten(Saya)|admin|moderasiAntrean|masterData|paketDaftar|bankSoal)/;
  const inflight = {};
  let antre = [], timer = null;
  CK.online = navigator.onLine;

  async function kirim(body, coba, tenggat) {
    coba = coba || 0;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const to = setTimeout(() => ctrl && ctrl.abort(), tenggat || 25000);
    try {
      const r = await fetch(window.GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined, redirect: 'follow' });
      clearTimeout(to);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      setOnline(true);
      return await r.json();
    } catch (e) {
      clearTimeout(to);
      if (coba < 2) { await tunggu(600 * Math.pow(2, coba) + Math.random() * 300); return kirim(body, coba + 1, tenggat); } // jeda bertahap
      setOnline(false);
      const err = new Error('Tidak dapat terhubung ke server. Periksa sinyal internet.'); err.kode = 'JARINGAN'; throw err;
    }
  }
  const tunggu = ms => new Promise(r => setTimeout(r, ms));
  function setOnline(v) { if (CK.online !== v) { CK.online = v; document.documentElement.classList.toggle('offline', !v); if (v) CK.kirimAntrean(); } }
  window.addEventListener('online', () => setOnline(true));
  window.addEventListener('offline', () => setOnline(false));

  function flushBatch() {
    timer = null;
    const calls = antre; antre = [];
    if (!calls.length) return;
    const token = CK.sesi ? CK.sesi.token : '';
    if (calls.length === 1) {
      const c = calls[0];
      kirim({ action: c.action, token, data: c.data }).then(c.ok, c.no);
      return;
    }
    kirim({ action: 'batch', token, calls: calls.map(c => ({ action: c.action, data: c.data })) }).then(res => {
      if (!res.ok) return calls.forEach(c => c.ok(res));
      calls.forEach((c, i) => c.ok(res.hasil[i]));
    }, err => calls.forEach(c => c.no(err)));
  }

  /** Panggil API. Panggilan baca dalam tick yang sama digabung jadi 1 permintaan (batch). */
  CK.api = function (action, data, opts) {
    opts = opts || {};
    const baca = BACA.test(action);
    const kunci = baca ? action + '|' + JSON.stringify(data || {}) : null;
    if (kunci && inflight[kunci]) return inflight[kunci];
    const p = new Promise((ok, no) => {
      if (baca && !opts.sendiri) {
        antre.push({ action, data: data || {}, ok, no });
        if (!timer) timer = setTimeout(flushBatch, 0);
      } else {
        kirim({ action, token: CK.sesi ? CK.sesi.token : '', data: data || {} }, 0, opts.tenggat).then(ok, no);
      }
    }).then(res => {
      if (!res || !res.ok) {
        const err = new Error((res && res.pesan) || 'Terjadi kesalahan.'); err.kode = res && res.kode;
        if (err.kode === 'SESI' && action !== 'loginSiswa') CK.keluar('Sesi berakhir. Silakan masuk lagi.');
        throw err;
      }
      return res;
    });
    if (kunci) { inflight[kunci] = p; p.then(() => delete inflight[kunci], () => delete inflight[kunci]); }
    return p;
  };

  /** Antrean tulis offline (heartbeat, jawaban). Dikirim ulang saat online. */
  CK.antreKirim = function (action, data) {
    const q = S.get('antrean', []);
    q.push({ action, data, token: CK.sesi ? CK.sesi.token : '', t: Date.now() });
    S.set('antrean', q.slice(-200));
  };
  let mengirim = false;
  CK.kirimAntrean = async function () {
    if (mengirim) return;
    const q = S.get('antrean', []);
    if (!q.length) return;
    mengirim = true;
    try {
      while (q.length) {
        const it = q[0];
        try { await kirim({ action: it.action, token: it.token, data: it.data }); } catch (e) { break; }
        q.shift(); S.set('antrean', q);
      }
    } finally { mengirim = false; }
  };

  /** Stale-While-Revalidate: render data lokal seketika, lalu perbarui dari server bila basi. */
  CK.swr = function (kunci, action, data, ttlMs, render, gagal) {
    const k = 'swr:' + (CK.sesi ? CK.sesi.profil.id : '') + ':' + kunci;
    const ada = S.get(k, null);
    if (ada) render(ada.d, true);
    if (ada && Date.now() - ada.t < ttlMs) return Promise.resolve(ada.d);
    return CK.api(action, data).then(res => {
      const lama = ada ? JSON.stringify(ada.d) : '';
      delete res.ms; delete res.v;
      S.set(k, { t: Date.now(), d: res });
      if (JSON.stringify(res) !== lama) render(res, false);
      return res;
    }).catch(err => { if (!ada) (gagal || CK.tampilGalat)(err); else if (err.kode !== 'JARINGAN') CK.toast(err.message, 'galat'); });
  };
  CK.basikan = function (awalan) { Object.keys(localStorage).forEach(k => { if (k.indexOf('ck:swr:') === 0 && k.indexOf(awalan) > -1) { localStorage.removeItem(k); delete mem[k.slice(3)]; } }); };

  // ======================= KONTEN (BOOT) =======================
  CK.data = null;
  function indeks(d) {
    d.materi = d.materi || [];
    const ix = { rombel: {} };
    d.rombel.forEach(r => (ix.rombel[r.id] = r));
    d.ix = ix;
    return d;
  }
  CK.muatBoot = function () {
    const lokal = S.get('boot', null);
    if (lokal) CK.data = indeks(lokal);
    const p = CK.api('boot', { v: lokal ? lokal.ver : '' }, { sendiri: true }).then(res => {
      if (!res.same) { S.set('boot', res.data); CK.data = indeks(res.data); if (CK.diBoot) CK.diBoot(); }
      return CK.data;
    });
    return lokal ? Promise.resolve(CK.data) : p;
  };
  CK.cfg = k => (CK.data && CK.data.cfg ? CK.data.cfg[k] : null);

  // ======================= ROUTER =======================
  const rute = [];
  CK.rute = function (pola, fn, opsi) {
    const keys = [];
    const re = new RegExp('^' + pola.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '$');
    rute.push({ re, keys, fn, opsi: opsi || {} });
  };
  CK.go = function (h) { if (location.hash === h) render(); else location.hash = h; };
  CK.kembali = function (cadangan) { if (history.length > 1 && CK._dariDalam) history.back(); else CK.go(cadangan); };
  let renderKe = 0;
  function render() {
    const hash = location.hash || '#/';
    const path = hash.slice(1) || '/';
    renderKe++;
    if (CK.tracker) CK.tracker.ganti(null);
    for (const r of rute) {
      const m = path.match(r.re);
      if (!m) continue;
      const p = {}; r.keys.forEach((k, i) => (p[k] = decodeURIComponent(m[i + 1])));
      const peran = CK.peran();
      if (r.opsi.peran && r.opsi.peran.split(',').indexOf(peran) < 0) {
        if (!peran) return CK.go('#/');
        return CK.go(CK.beranda());
      }
      document.body.classList.remove('layar-kelas');
      window.scrollTo(0, 0);
      try { r.fn(p, renderKe); } catch (e) { console.error(e); CK.tampilGalat(e); }
      CK._dariDalam = true;
      return;
    }
    CK.go(CK.beranda());
  }
  CK.renderKe = () => renderKe;
  window.addEventListener('hashchange', render);
  CK.mulai = render;
  CK.beranda = function () {
    const p = CK.peran();
    return p === 'SISWA' || p === 'TAMU' ? '#/beranda' : p === 'GURU' ? '#/g/dasbor' : p === 'ADMIN' ? '#/a/dasbor' : '#/';
  };

  // ======================= UTILITAS UI =======================
  const e = (CK.e = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  CK.$ = (s, r) => (r || document).querySelector(s);
  CK.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  CK.app = () => document.getElementById('app');
  CK.inisial = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase();
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  CK.tgl = d => { if (!d) return '–'; const x = new Date(d); return isNaN(x) ? String(d) : x.getDate() + ' ' + BLN[x.getMonth()] + ' ' + x.getFullYear(); };
  CK.tglJam = d => { if (!d) return '–'; const x = new Date(d); return isNaN(x) ? String(d) : CK.tgl(x) + ' ' + String(x.getHours()).padStart(2, '0') + '.' + String(x.getMinutes()).padStart(2, '0'); };
  CK.tglPendek = d => { const x = new Date(d); return x.getDate() + ' ' + BLN[x.getMonth()]; };
  CK.bulanPendek = d => BLN[new Date(d).getMonth()];
  CK.hariIni = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  CK.menit = det => Math.round((det || 0) / 60);
  CK.durasi = det => { det = Math.round(det || 0); const m = Math.floor(det / 60); return m >= 60 ? Math.floor(m / 60) + ' j ' + (m % 60) + ' m' : m + ' mnt'; };
  CK.rata = arr => { const a = arr.filter(x => x !== null && x !== undefined && !isNaN(x)); return a.length ? Math.round(a.reduce((s, x) => s + Number(x), 0) / a.length) : null; };
  CK.pct = v => (v === null || v === undefined ? '–' : v + '%');
  CK.ASPEK = { T: 'Tekstual', I: 'Inferensial', E: 'Evaluasi & Apresiasi' };
  CK.SK = window.SUBKOMPETENSI;
  CK.BENTUK = { PG: 'Pilihan ganda', PGK: 'Pilihan ganda kompleks', KATEGORI: 'Kategori' };
  CK.WARNA_ASPEK = { T: '#3B82F6', I: '#F59E0B', E: '#7C3AED' };

  CK.toast = function (msg, jenis) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.className = 'toast on ' + (jenis || '');
    clearTimeout(t._h); t._h = setTimeout(() => (t.className = 'toast'), jenis === 'galat' ? 4200 : 2600);
  };
  CK.tampilGalat = function (err) {
    const k = CK.$('#isi') || CK.app();
    if (k) k.innerHTML = '<div class="kartu kosong">' + CK.ikon('wifi') + '<p class="tebal">' + e(err.message || err) + '</p><button class="btn sek" style="margin-top:12px" onclick="location.reload()">Muat ulang</button></div>';
  };

  CK.modal = function (judul, isiHtml, opsi) {
    opsi = opsi || {};
    const lat = document.createElement('div');
    lat.className = 'modal-latar';
    lat.innerHTML = '<div class="modal ' + (opsi.lebar ? 'lebar' : '') + '" role="dialog" aria-modal="true"><div class="modal-kepala"><h2>' + e(judul) + '</h2><button class="ikon-btn" data-tutup aria-label="Tutup">' + CK.ikon('x') + '</button></div><div class="modal-isi">' + isiHtml + '</div></div>';
    const tutup = () => { lat.remove(); document.removeEventListener('keydown', esc); if (opsi.onTutup) opsi.onTutup(); };
    const esc = ev => { if (ev.key === 'Escape') tutup(); };
    lat.addEventListener('click', ev => { if (ev.target === lat || ev.target.closest('[data-tutup]')) tutup(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(lat);
    const f = lat.querySelector('input,textarea,select'); if (f && !opsi.tanpaFokus) setTimeout(() => f.focus(), 50);
    return { el: lat, tutup };
  };
  CK.konfirmasi = function (judul, pesan, label, jenis) {
    return new Promise(ok => {
      const m = CK.modal(judul, '<p class="redup">' + e(pesan) + '</p><div class="baris" style="margin-top:18px;justify-content:flex-end"><button class="btn sek" data-tutup>Batal</button><button class="btn ' + (jenis || '') + '" id="ya">' + e(label || 'Ya') + '</button></div>', { onTutup: () => ok(false), tanpaFokus: true });
      m.el.querySelector('#ya').onclick = () => { ok(true); m.el.remove(); };
    });
  };
  /** Tombol sibuk: nonaktif + teks sementara selama promise berjalan. */
  CK.sibuk = async function (btn, fn, teks) {
    const asli = btn.innerHTML; btn.disabled = true; btn.innerHTML = teks || 'Memproses…';
    try { return await fn(); } finally { if (btn.isConnected) { btn.disabled = false; btn.innerHTML = asli; } }
  };
  CK.unduhTeks = function (nama, isi, tipe) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([isi], { type: tipe || 'text/plain' }));
    a.download = nama; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  // ======================= MARKDOWN SEDERHANA =======================
  CK.md = function (src) {
    const inline = s => e(s).replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, u) => '<img loading="lazy" alt="' + alt + '" src="' + gambarUrl(u) + '">')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
    const baris = String(src || '').replace(/\r/g, '').split('\n');
    let html = '', list = null, para = [], tabel = null;
    const tutupTabel = () => { if (!tabel) return; const [k, ...b] = tabel; html += '<div class="tabel-wrap"><table class="tabel-teks"><thead><tr>' + k.map(x => '<th scope="col">' + inline(x) + '</th>').join('') + '</tr></thead><tbody>' + b.map(r => '<tr>' + r.map(x => '<td>' + inline(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'; tabel = null; };
    const tutupPara = () => { if (para.length) { html += '<p>' + inline(para.join('\n')) + '</p>'; para = []; } };
    const tutupList = () => { if (list) { html += '</' + list + '>'; list = null; } };
    baris.forEach(l => {
      const t = l.trim();
      let m;
      if (/^\|.*\|$/.test(t)) { tutupPara(); tutupList(); if (!/^[|\s:-]+$/.test(t)) (tabel = tabel || []).push(t.slice(1, -1).split('|').map(x => x.trim())); return; }
      tutupTabel();
      if (!t) { tutupPara(); tutupList(); return; }
      if ((m = t.match(/^#{1,4}\s+(.*)/))) { tutupPara(); tutupList(); html += '<h3>' + inline(m[1]) + '</h3>'; return; }
      if ((m = t.match(/^>\s?(.*)/))) { tutupPara(); tutupList(); html += '<blockquote>' + inline(m[1]) + '</blockquote>'; return; }
      if ((m = t.match(/^[-*]\s+(.*)/))) { tutupPara(); if (list !== 'ul') { tutupList(); html += '<ul>'; list = 'ul'; } html += '<li>' + inline(m[1]) + '</li>'; return; }
      if ((m = t.match(/^\d+[.)]\s+(.*)/))) { tutupPara(); if (list !== 'ol') { tutupList(); html += '<ol>'; list = 'ol'; } html += '<li>' + inline(m[1]) + '</li>'; return; }
      tutupList(); para.push(t);
    });
    tutupPara(); tutupList(); tutupTabel();
    return html;
  };
  function gambarUrl(u) { return /^https?:/.test(u) ? u : 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(u) + '&sz=w1200'; }
  CK.gambarUrl = gambarUrl;

  // ======================= IKON (SVG garis, tanpa font eksternal) =======================
  const P = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    book: 'M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H3.5A1.5 1.5 0 0 1 2 16zM22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5z',
    pen: 'M4 6h11M4 12h8M4 18h5M15 19l1-4 6-6a1.4 1.4 0 0 0-2-2l-6 6-1 4z',
    clip: 'M9 3h6a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1zM8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M8 12h8M8 16h5',
    history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',
    msg: 'M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    menu: 'M4 6h16M4 12h16M4 18h16', search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
    bar: 'M4 20V10M10 20V4M16 20v-7M22 20H2', line: 'M3 3v18h18M7 15l4-4 3 3 6-6',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6',
    check: 'M20 6 9 17l-5-5', checkc: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',
    x: 'M18 6 6 18M6 6l12 12', kiri: 'M15 18l-6-6 6-6', kanan: 'M9 18l6-6-6-6', panah: 'M5 12h14M13 6l6 6-6 6',
    flag: 'M4 22V4s1-1 4-1 5 2 8 2 4-1 4-1v11s-1 1-4 1-5-2-8-2-4 1-4 1', unduh: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    unggah: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
    kompas: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z',
    idcard: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.5 16a3.5 3.5 0 0 1 7 0M15 9h4M15 13h3',
    spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z',
    mata: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z', sampah: 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
    plus: 'M12 5v14M5 12h14', segar: 'M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5',
    inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z',
    lapis: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5', besar: 'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7', kecilkan: 'M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7',
    wifi: 'M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.8M19 12.9a10 10 0 0 0-2-1.5M2 8.8a15 15 0 0 1 4.2-2.7M22 8.8A15 15 0 0 0 10.7 5M12 20h.01',
    piala: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2-1.2.5-2 2-2 3.8M14 14.7V17c0 .6.5 1 1 1.2 1.2.5 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z',
    target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    saring: 'M22 3H2l8 9.5V19l4 2v-8.5z', cetak: 'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z',
    kunci: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4',
    user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', lonceng: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
    pasang: 'M12 3v12M7 10l5 5 5-5M5 21h14', bawah: 'M6 9l6 6 6-6', atas: 'M18 15l-6-6-6 6', otak: 'M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.04zM14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.04z'
  };
  CK.ikon = (n, cls) => '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (P[n] || P.file) + '"/></svg>';
  CK.logo = () => '<svg class="i" viewBox="0 0 24 24" style="width:24px;height:24px"><path d="' + P.book + '"/></svg>';

  // ======================= GRAFIK SVG =======================
  /** Garis: data = [{x:label, y:angka|null}], opsi {tinggi, maks, warna} */
  CK.grafikGaris = function (data, opsi) {
    opsi = opsi || {};
    const W = 560, H = opsi.tinggi || 200, pl = 34, pr = 12, pt = 14, pb = 28;
    const maks = opsi.maks || Math.max(10, ...data.map(d => d.y || 0));
    const pts = data.map((d, i) => ({ x: pl + (data.length === 1 ? (W - pl - pr) / 2 : (i * (W - pl - pr)) / (data.length - 1)), y: d.y === null || d.y === undefined ? null : pt + (H - pt - pb) * (1 - d.y / maks), d }));
    const valid = pts.filter(p => p.y !== null);
    if (!valid.length) return '<div class="kosong">' + CK.ikon('line') + '<p>Belum ada data</p></div>';
    const warna = opsi.warna || '#1E4FD8';
    const jalur = valid.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' ');
    const area = jalur + ' L' + valid[valid.length - 1].x.toFixed(1) + ' ' + (H - pb) + ' L' + valid[0].x.toFixed(1) + ' ' + (H - pb) + ' Z';
    const gid = 'g' + Math.random().toString(36).slice(2, 7);
    let grid = '';
    [0, .25, .5, .75, 1].forEach(f => { const y = pt + (H - pt - pb) * (1 - f); grid += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y + '" y2="' + y + '" stroke="#EEF2F7"/><text x="' + (pl - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + Math.round(maks * f) + '</text>'; });
    const step = Math.ceil(data.length / 7);
    const label = pts.map((p, i) => (i % step === 0 || i === pts.length - 1 ? '<text x="' + p.x + '" y="' + (H - 8) + '" text-anchor="middle">' + e(p.d.x) + '</text>' : '')).join('');
    const titik = valid.map(p => '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.5" fill="#fff" stroke="' + warna + '" stroke-width="2"><title>' + e(p.d.x) + ': ' + p.d.y + (opsi.satuan || '') + '</title></circle>').join('');
    return '<svg class="grafik" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + e(opsi.label || 'Grafik garis') + '"><defs><linearGradient id="' + gid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + warna + '" stop-opacity=".22"/><stop offset="1" stop-color="' + warna + '" stop-opacity="0"/></linearGradient></defs>' + grid + '<path d="' + area + '" fill="url(#' + gid + ')"/><path d="' + jalur + '" fill="none" stroke="' + warna + '" stroke-width="2.5" stroke-linejoin="round"/>' + titik + label + '</svg>';
  };
  /** Donat: bagian = [{label, nilai, warna}] — nilai persentase skor per aspek */
  CK.grafikDonat = function (bagian, tengah, sub) {
    const ada = bagian.filter(b => b.nilai !== null && b.nilai !== undefined);
    if (!ada.length) return '<div class="kosong">' + CK.ikon('target') + '<p>Belum ada data</p></div>';
    const total = ada.reduce((s, b) => s + Math.max(b.nilai, 1), 0);
    const R = 52, C = 2 * Math.PI * R;
    let off = 0, busur = '';
    ada.forEach(b => {
      const pj = (Math.max(b.nilai, 1) / total) * C;
      busur += '<circle r="' + R + '" cx="70" cy="70" fill="none" stroke="' + b.warna + '" stroke-width="18" stroke-dasharray="' + Math.max(pj - 3, 0.1) + ' ' + C + '" stroke-dashoffset="' + -off + '" transform="rotate(-90 70 70)"><title>' + e(b.label) + ': ' + b.nilai + '%</title></circle>';
      off += pj;
    });
    const svg = '<svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="Grafik donat per aspek">' + busur + '<text x="70" y="70" text-anchor="middle" style="font:700 22px Poppins,sans-serif;fill:#0F172A">' + e(tengah) + '</text><text x="70" y="88" text-anchor="middle" style="font:500 10px Inter,sans-serif;fill:#64748B">' + e(sub || 'Rata-rata') + '</text></svg>';
    const leg = '<div class="stack" style="min-width:150px">' + bagian.map(b => '<div class="baris antara"><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + b.warna + ';margin-right:8px"></i>' + e(b.label) + '</span><b>' + CK.pct(b.nilai) + '</b></div>').join('') + '</div>';
    return '<div class="donat-wrap">' + svg + leg + '</div>';
  };
  /** Batang: data = [{x, y}], opsi {warna, satuan, horizontal} */
  CK.grafikBatang = function (data, opsi) {
    opsi = opsi || {};
    if (!data.length || !data.some(d => d.y > 0)) return '<div class="kosong">' + CK.ikon('bar') + '<p>Belum ada data</p></div>';
    const warna = opsi.warna || '#1E4FD8';
    const maks = Math.max(...data.map(d => d.y), 1);
    if (opsi.horizontal) {
      return '<div class="stack">' + data.map(d => '<div><div class="baris antara kecil" style="margin-bottom:4px"><span style="color:#334155">' + e(d.x) + '</span><b>' + d.y + (opsi.satuan || '') + '</b></div><div class="bilah"><i style="width:' + (d.y / maks * 100).toFixed(1) + '%;background:' + warna + '"></i></div></div>').join('') + '</div>';
    }
    const W = 560, H = opsi.tinggi || 190, pl = 30, pb = 26, pt = 10;
    const bw = (W - pl - 8) / data.length;
    const step = Math.ceil(data.length / 10);
    let s = '';
    [0, .5, 1].forEach(f => { const y = pt + (H - pt - pb) * (1 - f); s += '<line x1="' + pl + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#EEF2F7"/><text x="' + (pl - 5) + '" y="' + (y + 4) + '" text-anchor="end">' + Math.round(maks * f) + '</text>'; });
    data.forEach((d, i) => {
      const h = (H - pt - pb) * (d.y / maks), x = pl + i * bw + bw * 0.18;
      s += '<rect x="' + x.toFixed(1) + '" y="' + (H - pb - h).toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + Math.max(h, 0).toFixed(1) + '" rx="4" fill="' + warna + '"><title>' + e(d.x) + ': ' + d.y + (opsi.satuan || '') + '</title></rect>';
      if (i % step === 0) s += '<text x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + e(d.x) + '</text>';
    });
    return '<svg class="grafik" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + e(opsi.label || 'Grafik batang') + '">' + s + '</svg>';
  };

  // ======================= KERANGKA TATA LETAK =======================
  const KONTEN = ['Soal & Materi', '#/g/konten', 'file'];
  const NAV = {
    SISWA: [['Beranda', '#/beranda', 'home'], ['Materi', '#/materi', 'book'], ['Simulasi TKA', '#/simulasi', 'clip'], ['Riwayat', '#/riwayat', 'history'], ['Kotak Saran', '#saran', 'msg']],
    TAMU: [['Beranda', '#/beranda', 'home'], ['Materi', '#/materi', 'book'], ['Riwayat', '#/riwayat', 'history'], ['Masuk Resmi', '#/masuk/resmi', 'idcard'], ['Kotak Saran', '#saran', 'msg']],
    GURU: [['Dasbor', '#/g/dasbor', 'home'], ['Laporan Resmi', '#/g/laporan', 'bar'], ['Laporan Tamu', '#/g/tamu', 'users'], ['Waktu Eksplorasi', '#/g/eksplorasi', 'clock'], KONTEN, ['Lihat Materi', '#/materi', 'book'], ['Saran', '#/g/saran', 'msg']],
    ADMIN: [['Dasbor', '#/a/dasbor', 'home'], ['Tinjau Ajuan', '#/a/moderasi', 'shield'], KONTEN, ['Paket Simulasi', '#/a/paket', 'clip'], ['Lihat Materi', '#/materi', 'book'], ['Saran', '#/a/saran', 'inbox'], ['Master Data', '#/a/master', 'users'], ['Pengaturan', '#/a/pengaturan', 'gear'], ['—Area Guru'], ['Laporan Resmi', '#/g/laporan', 'bar'], ['Laporan Tamu', '#/g/tamu', 'users'], ['Waktu Eksplorasi', '#/g/eksplorasi', 'clock']]
  };
  const BAWAH = {
    SISWA: [['Beranda', '#/beranda', 'home'], ['Materi', '#/materi', 'book'], ['Simulasi', '#/simulasi', 'clip'], ['Riwayat', '#/riwayat', 'history']],
    TAMU: [['Beranda', '#/beranda', 'home'], ['Materi', '#/materi', 'book'], ['Riwayat', '#/riwayat', 'history'], ['Masuk Resmi', '#/masuk/resmi', 'idcard']],
    GURU: [['Dasbor', '#/g/dasbor', 'home'], ['Laporan', '#/g/laporan', 'bar'], KONTEN, ['Saran', '#/g/saran', 'msg']],
    ADMIN: [['Dasbor', '#/a/dasbor', 'home'], ['Ajuan', '#/a/moderasi', 'shield'], KONTEN, ['Paket', '#/a/paket', 'clip']]
  };
  CK.lencana = S.get('lencana', {});
  CK.setLencana = function (k, n) { CK.lencana[k] = n; S.set('lencana', CK.lencana); CK.$$('[data-lencana="' + k + '"]').forEach(x => { x.textContent = n; x.style.display = n ? '' : 'none'; }); };

  function pitaHtml() {
    const p = CK.profil();
    if (!p || (p.peran !== 'SISWA' && p.peran !== 'TAMU')) return '';
    return p.peran === 'TAMU'
      ? '<div class="pita tamu"><span class="titik"></span>Mode Tamu · ' + e(p.rombelNama || p.rombel) + '</div>'
      : '<div class="pita"><span class="titik"></span>Mode Resmi · ' + e(p.rombelNama || p.rombel) + ' · nilai tercatat</div>';
  }
  CK.pitaHtml = pitaHtml;

  /** Pasang kerangka aplikasi (sidebar, topbar, nav bawah). Dipakai ulang antar-halaman → pindah menu instan. */
  CK.layout = function (judul, aktif, opsi) {
    opsi = opsi || {};
    const p = CK.profil();
    const peran = p.peran;
    let shell = CK.$('#shell');
    if (!shell || shell.dataset.peran !== peran) {
      const nav = NAV[peran].map(n => {
        if (n[0][0] === '—') return '<div class="grup">' + e(n[0].slice(1)) + '</div>';
        const lk = n[1] === '#/a/moderasi' ? 'moderasi' : n[1] === '#/g/saran' || n[1] === '#/a/saran' ? 'saran' : '';
        return '<a href="' + n[1] + '" data-nav="' + n[1] + '">' + CK.ikon(n[2]) + '<span>' + e(n[0]) + '</span>' + (lk ? '<span class="lencana" data-lencana="' + lk + '" style="' + (CK.lencana[lk] ? '' : 'display:none') + '">' + (CK.lencana[lk] || '') + '</span>' : '') + '</a>';
      }).join('');
      const bawah = BAWAH[peran].map(n => '<a href="' + n[1] + '" data-nav="' + n[1] + '">' + CK.ikon(n[2]) + '<span>' + e(n[0]) + '</span></a>').join('');
      const siswa = peran === 'SISWA' || peran === 'TAMU';
      CK.app().className = '';
      CK.app().innerHTML = pitaHtml() +
        '<div id="shell" class="app ' + (siswa ? '' : 'tanpa-pita') + '" data-peran="' + peran + '">' +
        '<aside class="sidebar" id="sidebar"><div class="merek"><div class="logo">' + CK.logo() + '</div><div><b>CENDEKIA</b><small>Portal Literasi Bahasa Indonesia &amp; TKA</small></div></div>' +
        '<nav class="nav">' + nav + '<a href="#keluar" class="keluar">' + CK.ikon('logout') + '<span>Keluar</span></a></nav>' +
        '<div class="promo" style="margin-top:24px"><b>Baca. Pahami. Simpulkan.</b><span class="kecil">Tingkatkan literasi setiap hari untuk hasil TKA terbaik.</span></div></aside>' +
        '<div class="tirai" id="tirai"></div>' +
        '<div class="utama"><header class="topbar"><button class="ikon-btn btn-menu" id="btnMenu" aria-label="Menu">' + CK.ikon('menu') + '</button><h1 id="judul"></h1><span id="aksiTop" class="baris"></span>' +
        (peran !== 'ADMIN' ? '<button class="ikon-btn" data-saran aria-label="Kotak saran" title="Kotak saran">' + CK.ikon('msg') + '</button>' : '') +
        '<div class="avatar" title="' + e(p.nama) + '">' + e(CK.inisial(p.nama)) + '</div></header>' +
        '<main class="konten" id="isi"></main><footer class="kaki"><span>CENDEKIA</span><span>Portal Literasi Bahasa Indonesia &amp; TKA</span></footer></div></div>' +
        '<nav class="navbawah">' + bawah + '</nav><button class="jeda" id="jeda">' + CK.ikon('clock') + 'Jeda — ketuk untuk lanjut</button>';
      CK.$('#btnMenu').onclick = () => { CK.$('#sidebar').classList.add('buka'); CK.$('#tirai').classList.add('on'); };
      CK.$('#tirai').onclick = tutupLaci;
      CK.$('#sidebar').addEventListener('click', ev => { if (ev.target.closest('a')) tutupLaci(); });
    }
    CK.$('#judul').textContent = judul;
    document.title = judul + ' — CENDEKIA';
    CK.$('#aksiTop').innerHTML = opsi.aksi || '';
    CK.$$('[data-nav]').forEach(a => a.classList.toggle('aktif', a.dataset.nav === aktif));
    const isi = CK.$('#isi');
    isi.innerHTML = '';
    return isi;
  };
  function tutupLaci() { const s = CK.$('#sidebar'); if (s) s.classList.remove('buka'); const t = CK.$('#tirai'); if (t) t.classList.remove('on'); }

  /** Tata letak fokus (materi & pengerjaan soal): tanpa sidebar, satu kolom. */
  CK.layoutFokus = function (html) {
    CK.app().className = 'fokus';
    CK.app().innerHTML = pitaHtml() + html + '<button class="jeda" id="jeda">' + CK.ikon('clock') + 'Jeda — ketuk untuk lanjut</button>';
  };

  // Delegasi klik global: saran, keluar, prefetch
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href="#keluar"]');
    if (a) { ev.preventDefault(); CK.konfirmasi('Keluar?', 'Anda akan keluar dari akun ini di perangkat ini.', 'Keluar', 'merah').then(ok => ok && CK.keluar()); return; }
    const s = ev.target.closest('[data-saran],a[href="#saran"]');
    if (s) { ev.preventDefault(); CK.bukaSaran && CK.bukaSaran(); }
  });

  // ======================= PELACAK WAKTU AKTIF (anti-idle) =======================
  CK.tracker = (function () {
    let konteks = null;     // { materi, halaman, langkah }
    let terakhirInteraksi = Date.now(), detik = 0, interaksi = 0, jeda = false;
    let buffer = S.get('hbBuffer', {});
    const idle = () => (Number(CK.cfg('idle_detik')) || 60) * 1000;
    const hb = () => (Number(CK.cfg('heartbeat_detik')) || 60) * 1000;
    const aktifPeran = () => { const p = CK.peran(); return p === 'SISWA' || p === 'TAMU'; };
    function catat() {
      if (!konteks) return;
      const k = [CK.hariIni(), konteks.materi || '', konteks.halaman, konteks.langkah || ''].join('|');
      const b = buffer[k] || (buffer[k] = { tanggal: CK.hariIni(), materi: konteks.materi || '', halaman: konteks.halaman, langkah: konteks.langkah || '', detik: 0, interaksi: 0 });
      b.detik += detik; b.interaksi += interaksi; detik = 0; interaksi = 0;
      S.set('hbBuffer', buffer);
    }
    function setJeda(v) {
      if (jeda === v) return; jeda = v;
      const el = document.getElementById('jeda'); if (el) el.classList.toggle('on', v && !!konteks);
    }
    setInterval(() => {
      if (!konteks || !aktifPeran()) return;
      const tampak = document.visibilityState === 'visible';
      if (tampak && Date.now() - terakhirInteraksi < idle()) { detik++; setJeda(false); totalHariIni(1); }
      else setJeda(true);
    }, 1000);
    ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel'].forEach(ev => window.addEventListener(ev, () => {
      terakhirInteraksi = Date.now(); if (ev !== 'scroll' && ev !== 'wheel') interaksi++; if (jeda) setJeda(false);
    }, { passive: true, capture: true }));
    document.addEventListener('click', ev => { if (ev.target.closest('#jeda')) { terakhirInteraksi = Date.now(); setJeda(false); } });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); else terakhirInteraksi = Date.now(); });
    window.addEventListener('pagehide', () => flush(true));
    function totalHariIni(n) { const k = 'aktif:' + CK.hariIni(); S.set(k, (S.get(k, 0) || 0) + n); }
    function flush(beacon) {
      catat();
      const items = Object.values(buffer).filter(b => b.detik > 0);
      if (!items.length || !CK.sesi || !aktifPeran()) return;
      buffer = {}; S.set('hbBuffer', buffer);
      const body = { action: 'heartbeat', token: CK.sesi.token, data: { items } };
      if (beacon && navigator.sendBeacon) {
        try { if (navigator.sendBeacon(window.GAS_URL, new Blob([JSON.stringify(body)], { type: 'text/plain;charset=utf-8' }))) return; } catch (e) {}
      }
      if (!CK.online) return CK.antreKirim('heartbeat', { items });
      CK.api('heartbeat', { items }).catch(() => CK.antreKirim('heartbeat', { items }));
    }
    let terakhirKirim = Date.now();
    setInterval(() => { if (Date.now() - terakhirKirim >= hb()) { terakhirKirim = Date.now(); flush(false); } }, 5000);
    return {
      ganti(k) { catat(); konteks = k; terakhirInteraksi = Date.now(); setJeda(false); },
      flush,
      hariIni: () => S.get('aktif:' + CK.hariIni(), 0) || 0
    };
  })();

  // ======================= PWA: service worker & tombol pasang =======================
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
  let promptPasang = null;
  window.addEventListener('beforeinstallprompt', ev => {
    ev.preventDefault(); promptPasang = ev;
    if (S.get('tolakPasang')) return;
    const b = document.createElement('button');
    b.className = 'btn btn-pasang'; b.id = 'btnPasang'; b.innerHTML = CK.ikon('pasang') + 'Pasang Aplikasi';
    b.onclick = async () => { b.remove(); promptPasang.prompt(); const r = await promptPasang.userChoice; if (r.outcome !== 'accepted') S.set('tolakPasang', 1); promptPasang = null; };
    document.body.appendChild(b);
  });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('btnPasang'); if (b) b.remove(); });
})();
