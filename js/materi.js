/* CENDEKIA — materi.js : daftar materi, langkah belajar interaktif, dan latihannya.
 * Sumber isi: 17 materi bawaan (materi-isi.js) digabung materi dari server. ID yang sama = versi server yang dipakai. */
(function () {
  'use strict';
  const { S } = CK, SEMUA_PERAN = 'SISWA,TAMU,GURU,ADMIN';
  const siswa = () => CK.peran() === 'SISWA' || CK.peran() === 'TAMU';
  const BAWAAN = window.MATERI.map((m, i) => Object.assign({ grup: 'teks', urutan: (i + 1) * 10, bawaan: true }, m));
  let gabung = null, gabungDari = 0;

  /** Semua materi, urut. Materi yang disembunyikan admin hanya terlihat oleh guru dan admin. */
  CK.materi = function () {
    if (!gabung || gabungDari !== CK.data) {
      const server = {}; ((CK.data && CK.data.materi) || []).forEach(m => (server[m.id] = m));
      const sembunyi = String(CK.cfg('materi_sembunyi') || '').split(',');
      gabung = BAWAAN.filter(m => !server[m.id]).concat(Object.values(server)).map(m => Object.assign({}, m, { sembunyi: sembunyi.indexOf(m.id) > -1 })).sort((a, b) => a.urutan - b.urutan || a.judul.localeCompare(b.judul));
      gabungDari = CK.data;
    }
    return siswa() ? gabung.filter(m => !m.sembunyi) : gabung;
  };
  CK.materiBawaan = BAWAAN;
  CK.cariMateri = id => CK.materi().find(m => m.id === id);
  CK.namaMateri = id => { const m = gabung && gabung.find(x => x.id === id) || BAWAAN.find(x => x.id === id); return m ? m.judul : id || '—'; };
  const sampul = m => (window.ILUS[m.id] || window.ILUS.umum);

  let M, L, LAT, SOAL, KUNCI, st; // materi yang sedang dibuka, diatur oleh pilih()
  let app = document.createElement('div'); // wadah .mt halaman yang sedang tampil
  const kabar = document.createElement('div'); kabar.className = 'sr'; kabar.setAttribute('role', 'status'); document.body.appendChild(kabar);
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => e(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const paragraf = s => s.split('\n\n').map(p => '<p>' + md(p) + '</p>').join('');
  const ASPEK = { T: 'Tekstual', I: 'Inferensial', E: 'Evaluasi dan apresiasi', K: 'Kaidah bahasa (di luar soal TKA)' };
  const BENTUK = { pg: 'Pilihan ganda', pgk: 'Pilihan ganda kompleks', kategori: 'Kategori', jodoh: 'Menjodohkan (bukan bentuk TKA)', isian: 'Isian singkat (bukan bentuk TKA)' };

  // ---------- simpanan di perangkat ----------
  const kosong = () => ({ kunjung: {}, akt: {}, jawab: {}, cek: {}, no: 0, nilai: null, terakhir: 0, usai: false, uid: '', dur: 0, dari: 0 });
  const KEY = id => 'materi:' + (CK.profil() ? CK.profil().id : '-') + ':' + id;
  function pilih(m) {
    M = m; L = m.langkah; LAT = L.findIndex(x => x.latihan); SOAL = L[LAT].soal; KUNCI = KEY(m.id);
    st = Object.assign(kosong(), S.get(KUNCI, {}));
    if (st.versi !== L[LAT].versi) Object.assign(st, { versi: L[LAT].versi, jawab: {}, cek: {}, no: 0, usai: false, nilai: null, uid: '', dur: 0 });
    catatNilai();
    // Pernah latihan di perangkat lain: tampilkan tingkat pemahaman dari server.
    if (!st.nilai && CK.peran() === 'SISWA') {
      const d = S.get('swr:' + CK.profil().id + ':beranda', null), h = d ? d.d.hasil.filter(x => x.p === 'M-' + m.id).pop() : null;
      if (h) st.nilai = { b: h.n, n: 100, r: [] };
    }
  }
  const simpan = () => S.set(KUNCI, st);
  let besar = S.get('besar', false);

  /** Catat waktu mengerjakan; jeda lebih dari 3 menit antarjawaban tidak dihitung penuh. */
  function detak() { const now = Date.now(); if (st.dari) st.dur += Math.min(180, Math.round((now - st.dari) / 1000)); st.dari = now; if (!st.uid) st.uid = now.toString(36) + Math.random().toString(36).slice(2, 8); }
  /** Semua soal sudah diperiksa: kirim ringkasannya sekali untuk rekap guru dan riwayat siswa. */
  function kirimHasil() {
    if (!siswa() || !SOAL.every((_, i) => st.cek[i]) || st.terkirim === st.uid) return;
    st.terkirim = st.uid;
    const asp = {}; SOAL.forEach((q, i) => { const a = asp[q.a] = asp[q.a] || [0, 0]; a[1]++; if (nilai(q, st.jawab[i])) a[0]++; });
    const pct = k => (asp[k] ? Math.round(asp[k][0] / asp[k][1] * 100) : null);
    CK.simpanHasil({ id: (CK.peran() === 'TAMU' ? 'LT' : 'LS') + st.uid, paket: 'M-' + M.id, judul: M.judul, w: new Date().toISOString(), skor: Math.round(st.nilai.b / st.nilai.n * 100), benar: st.nilai.b, total: st.nilai.n, T: pct('T'), I: pct('I'), E: pct('E'), durasi: st.dur });
    const data = { materi_id: M.id, uid: st.uid, aspek: asp, durasi: st.dur };
    CK.api('simpanLatihan', data).then(() => { CK.basikan('beranda'); CK.basikan('riwayat'); }).catch(err => { if (err.kode === 'JARINGAN') CK.antreKirim('simpanLatihan', data); });
  }
  const umumkan = t => { kabar.textContent = ''; setTimeout(() => { kabar.textContent = t; }, 30); };

  const IK = {
    benar: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5 8.2 15 16 5.5"/></svg>',
    salah: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg>'
  };
  const umpan = (ok, isi, kepala) => '<div class="umpan ' + (ok ? 'ok' : 'no') + '">' + (ok ? IK.benar : IK.salah) + '<p><b>' + (kepala || (ok ? 'Benar.' : 'Belum tepat.')) + '</b> ' + e(isi) + '</p></div>';

  // ---------- blok materi ----------
  const B = {
    teks: b => '<div class="bacaan-md">' + paragraf(b.isi) + '</div>',
    daftar: b => '<h2>' + e(b.judul) + '</h2><ul class="tujuan">' + b.isi.map(x => '<li>' + e(x) + '</li>').join('') + '</ul>',
    banding: b => '<h2>' + e(b.judul) + '</h2><div class="banding">' + b.isi.map(x => '<div><h3>' + e(x.n) + '</h3><p>' + md(x.d) + '</p><blockquote>' + e(x.c) + '</blockquote></div>').join('') + '</div>',
    sortir: b => {
      const j = st.akt[b.id] || {};
      return '<h2>' + e(b.judul) + '</h2><p class="petunjuk">' + e(b.petunjuk) + '</p><ol class="baris-uji">' + b.isi.map((x, i) =>
        '<li><p class="kal" id="s' + i + '">' + e(x.t) + '</p><div class="dua" role="group" aria-labelledby="s' + i + '">' + b.pilihan.map((p, k) =>
          '<button type="button" class="pilih' + (j[i] === k ? (k === x.k ? ' benar' : ' salah') : '') + '" aria-pressed="' + (j[i] === k) + '" data-f="' + i + '-' + k + '" data-a="sortir" data-i="' + i + '" data-k="' + k + '">' + e(p) + '</button>').join('') + '</div>' +
        (j[i] == null ? '' : umpan(j[i] === x.k, x.b)) + '</li>').join('') + '</ol>';
    },
    bagan: b => {
      const buka = st.akt[b.id] == null ? 0 : st.akt[b.id];
      return '<p class="petunjuk">' + e(b.petunjuk) + '</p><div class="bagan">' + b.isi.map((x, i) =>
        '<div class="lapis ' + e(x.p) + (buka === i ? ' buka' : '') + '"><button type="button" aria-expanded="' + (buka === i) + '" data-f="' + i + '" data-a="bagan" data-i="' + i + '"><span>' + e(x.a) + '</span><b>' + e(x.n) + '</b></button>' +
        (buka === i ? '<div class="isi"><p>' + e(x.d) + '</p><p class="cth">Contoh: <em>' + e(x.c) + '</em></p></div>' : '') + '</div>').join('') + '</div>';
    },
    susun: b => {
      const s = st.akt[b.id] || { u: [], cek: false };
      const penuh = s.u.length === b.isi.length, ok = penuh && s.u.every((v, i) => v === i);
      return '<h2>' + e(b.judul) + '</h2><p class="petunjuk">' + e(b.petunjuk) + '</p><div class="susun">' + b.acak.map(id => {
        const n = s.u.indexOf(id);
        return '<button type="button" class="' + (n > -1 ? 'on' : '') + (s.cek && n > -1 ? (n === id ? ' benar' : ' salah') : '') + '" aria-pressed="' + (n > -1) + '" data-f="' + id + '" data-a="susun" data-i="' + id + '"><i>' + (n > -1 ? n + 1 : '') + '</i><span>' + e(b.isi[id]) + '</span></button>';
      }).join('') + '</div>' + (s.cek ? umpan(ok, ok ? b.bahas : b.bantu) : '') +
        '<div class="m-aksi">' + (s.cek && !ok ? '<button type="button" class="m-btn" data-f="ulang" data-a="susun-ulang">Susun ulang</button>' : !s.cek ? '<button type="button" class="m-btn" data-f="cek" data-a="susun-cek"' + (penuh ? '' : ' disabled') + '>Periksa urutan</button>' : '') + '</div>';
    },
    kartu: b => {
      const j = st.akt[b.id] || {};
      return '<p class="petunjuk">' + e(b.petunjuk) + '</p><div class="kartu-istilah">' + b.isi.map((x, i) =>
        '<div class="' + (j[i] ? 'buka' : '') + '"><button type="button" aria-expanded="' + !!j[i] + '" data-f="' + i + '" data-a="kartu" data-i="' + i + '"><b>' + e(x.n) + '</b><span>' + (j[i] ? 'Tutup' : 'Lihat arti') + '</span></button>' +
        (j[i] ? '<div class="isi"><p>' + md(x.d) + '</p><p class="cth">' + md(x.c) + '</p></div>' : '') + '</div>').join('') + '</div>';
    },
    lengkapi: b => {
      const j = st.akt[b.id] || {};
      return '<h2>' + e(b.judul) + '</h2><p class="petunjuk">' + e(b.petunjuk) + '</p><ol class="baris-uji">' + b.isi.map((x, i) =>
        '<li><p class="kal" id="l' + i + '">' + e(x.a) + ' <u class="rumpang' + (j[i] != null ? ' isi' : '') + '">' + (j[i] != null ? e(x.o[j[i]]) : '<span class="sr">titik-titik</span>') + '</u>' + (/^[.,!?]/.test(x.z) ? '' : ' ') + e(x.z) + '</p><div class="dua" role="group" aria-labelledby="l' + i + '">' + x.o.map((p, k) =>
          '<button type="button" class="pilih' + (j[i] === k ? (k === x.k ? ' benar' : ' salah') : '') + '" aria-pressed="' + (j[i] === k) + '" data-f="' + i + '-' + k + '" data-a="lengkapi" data-i="' + i + '" data-k="' + k + '">' + e(p) + '</button>').join('') + '</div>' +
        (j[i] == null ? '' : umpan(j[i] === x.k, x.b)) + '</li>').join('') + '</ol>';
    },
    bacaan: b => {
      const s = st.akt[b.id] || { m: 'struktur', p: {}, k: '' };
      const mode = [['baca', 'Baca'], ['struktur', 'Struktur'], ['bahasa', 'Ciri bahasa']];
      const pet = { baca: 'Baca teks sampai selesai sebelum membedahnya.', struktur: 'Tebak dulu bagiannya, lalu ketuk paragraf untuk memeriksa.', bahasa: 'Ketuk kata yang bergaris bawah untuk melihat fungsinya.' };
      const kata = (t, i) => e(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, w, k) => s.m === 'bahasa' ? '<button type="button" class="kata' + (s.k === k ? ' on' : '') + '" aria-expanded="' + (s.k === k) + '" data-f="' + k + '" data-a="kata" data-i="' + k + '">' + w + '</button>' : w);
      return '<div class="mode" role="group" aria-label="Cara membaca">' + mode.map(m => '<button type="button" aria-pressed="' + (s.m === m[0]) + '" data-f="' + m[0] + '" data-a="mode" data-i="' + m[0] + '">' + m[1] + '</button>').join('') + '</div><p class="petunjuk">' + pet[s.m] + '</p>' +
        '<article class="naskah"><h2>' + e(b.judul) + '</h2>' + b.isi.map((x, i) => {
          const t = kata(x.t, i);
          if (s.m === 'struktur') return '<div class="bedah ' + (s.p[i] ? e(x.p) + ' buka' : '') + '"><button type="button" aria-expanded="' + !!s.p[i] + '" data-f="p' + i + '" data-a="para" data-i="' + i + '"><span class="tag">' + (s.p[i] ? e(x.n) : 'Bagian apa ini?') + '</span><span class="tx">' + t + '</span></button>' + (s.p[i] ? '<p class="ket">' + e(x.b) + '</p>' : '') + '</div>';
          const c = s.m === 'bahasa' && s.k && x.t.indexOf('|' + s.k + ']]') > -1 ? b.catatan[s.k] : null;
          return '<p>' + t + '</p>' + (c ? '<p class="ket"><b>' + e(c[0]) + '</b><br>' + e(c[1]) + '</p>' : '');
        }).join('') + '<p class="sumber">' + e(b.sumber) + '</p></article>';
    }
  };
  const cariBlok = id => { for (const l of L) for (const b of l.blok || []) if (b.id === id) return b; };

  function gantiIsi(el, html) {
    const f = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset.f : null;
    el.innerHTML = html;
    if (f) { const t = el.querySelector('[data-f="' + f + '"]:not([disabled])') || el.querySelector('.m-aksi button:not([disabled])'); if (t) t.focus({ preventScroll: true }); }
  }

  const AKSI = {
    sortir(b, d) { const j = st.akt[b.id] = st.akt[b.id] || {}; j[d.i] = +d.k; const x = b.isi[d.i]; umumkan((+d.k === x.k ? 'Benar. ' : 'Belum tepat. ') + x.b); },
    lengkapi(b, d) { AKSI.sortir(b, d); },
    bagan(b, d) { st.akt[b.id] = +d.i; },
    kartu(b, d) { const j = st.akt[b.id] = st.akt[b.id] || {}; j[d.i] = !j[d.i]; },
    susun(b, d) { const s = st.akt[b.id] = st.akt[b.id] || { u: [], cek: false }; if (s.cek) return; const i = +d.i, n = s.u.indexOf(i); if (n > -1) s.u.splice(n, 1); else s.u.push(i); },
    'susun-cek'(b) { const s = st.akt[b.id]; s.cek = true; const ok = s.u.every((v, i) => v === i); umumkan(ok ? 'Benar. ' + b.bahas : 'Belum tepat. ' + b.bantu); },
    'susun-ulang'(b) { st.akt[b.id] = { u: [], cek: false }; },
    mode(b, d) { const s = baca(b); s.m = d.i; s.k = ''; },
    para(b, d) { const s = baca(b); s.p[d.i] = !s.p[d.i]; if (s.p[d.i]) umumkan(b.isi[d.i].n + '. ' + b.isi[d.i].b); },
    kata(b, d) { const s = baca(b); s.k = s.k === d.i ? '' : d.i; if (s.k) umumkan(b.catatan[s.k].join('. ')); }
  };
  const baca = b => st.akt[b.id] = st.akt[b.id] || { m: 'struktur', p: {}, k: '' };

  // ---------- latihan ----------
  const isiJawab = (q, j) => j == null ? false : q.j === 'pg' ? true : q.j === 'pgk' ? j.length > 0 : q.j === 'isian' ? !!j.trim() : (q.j === 'jodoh' ? q.kiri : q.o).every((_, i) => j[i] != null);
  function nilai(q, j) {
    if (!isiJawab(q, j)) return false;
    if (q.j === 'pg') return j === q.k[0];
    if (q.j === 'pgk') return j.slice().sort().join() === q.k.join();
    if (q.j === 'isian') return q.k.indexOf(j.trim().toLowerCase().replace(/[.\s]+$/, '')) > -1;
    return q.k.every((k, i) => j[i] === k);
  }
  /* Tingkat pemahaman dihitung dari latihan terakhir yang selesai. Batasnya cukup diubah di sini. */
  const BATAS = { paham: 80, cukup: 60 };
  function catatNilai() {
    if (!SOAL.every((_, i) => st.cek[i])) return;
    const salah = SOAL.filter((q, i) => !nilai(q, st.jawab[i]));
    st.nilai = { b: SOAL.length - salah.length, n: SOAL.length, r: L.filter(l => salah.some(q => q.r === l.id)).map(l => l.id) };
  }
  function pemahaman(v) {
    if (!v) return null;
    const p = v.b / v.n * 100;
    return p >= BATAS.paham ? { t: 3, n: 'Sudah paham', s: 'Boleh lanjut ke materi lain.' }
      : p >= BATAS.cukup ? { t: 2, n: 'Cukup paham', s: 'Ulangi bagian yang masih keliru sebelum lanjut.' }
        : { t: 1, n: 'Belum paham', s: 'Materi ini perlu diulang.' };
  }
  const tingkat = h => '<span class="tingkat t' + (h ? h.t : 0) + '" aria-hidden="true"><i></i><i></i><i></i></span>';
  const stimulusHtml = s => '<h2>' + e(s.judul) + '</h2>' + s.isi.map(p => p.tabel ? '<table><caption>' + e(p.tabel) + '</caption><thead><tr>' + p.kepala.map(h => '<th scope="col">' + e(h) + '</th>').join('') + '</tr></thead><tbody>' + p.baris.map(r => '<tr>' + r.map((c, i) => i ? '<td>' + e(c) + '</td>' : '<th scope="row">' + e(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table>' : '<p>' + e(p) + '</p>').join('') + '<p class="sumber">' + e(s.sumber) + '</p>';

  function soalHtml() {
    const n = st.no, q = SOAL[n], j = st.jawab[n], cek = !!st.cek[n], ok = cek && nilai(q, j), dis = cek ? ' disabled' : '';
    let isi = '';
    if (q.j === 'pg' || q.j === 'pgk') {
      isi = '<div class="m-opsi">' + q.o.map((o, i) => {
        const on = q.j === 'pg' ? j === i : (j || []).indexOf(i) > -1, kunci = q.k.indexOf(i) > -1;
        return '<label class="' + (on ? 'on' : '') + (cek ? (kunci ? ' benar' : on ? ' salah' : ' redup') : '') + '"><input type="' + (q.j === 'pg' ? 'radio' : 'checkbox') + '" name="q" data-f="o' + i + '" data-q="opsi" value="' + i + '"' + (on ? ' checked' : '') + dis + '><span>' + e(o) + '</span>' + (cek ? '<small><b>' + (kunci ? (on ? 'Jawabanmu, benar.' : 'Jawaban benar.') : on ? 'Jawabanmu, belum tepat.' : 'Bukan jawaban.') + '</b> ' + e(q.u[i]) + '</small>' : '') + '</label>';
      }).join('') + '</div>';
    } else if (q.j === 'kategori') {
      isi = '<div class="kategori">' + q.o.map((o, i) => '<fieldset><legend>' + e(o) + '</legend><div class="dua">' + q.kat.map((k, c) => {
        const on = j && j[i] === c;
        return '<label class="pilih' + (on ? ' on' : '') + (cek ? (q.k[i] === c ? ' benar' : on ? ' salah' : '') : '') + '"><input type="radio" name="k' + i + '" data-f="k' + i + c + '" data-q="kat" data-i="' + i + '" value="' + c + '"' + (on ? ' checked' : '') + dis + '>' + e(k) + (cek && q.k[i] === c ? '<span class="sr"> (jawaban benar)</span>' : '') + '</label>';
      }).join('') + '</div>' + (cek ? '<p class="alasan">' + e(q.u[i]) + '</p>' : '') + '</fieldset>').join('') + '</div>';
    } else if (q.j === 'jodoh') {
      isi = '<div class="jodoh">' + q.kiri.map((o, i) => '<div class="' + (cek ? (j[i] === q.k[i] ? 'benar' : 'salah') : '') + '"><label for="j' + i + '">' + e(o) + '</label><select id="j' + i + '" data-f="j' + i + '" data-q="jodoh" data-i="' + i + '"' + dis + '><option value="">Pilih bahasan</option>' + q.o.map((k, c) => '<option value="' + c + '"' + (j && j[i] === c ? ' selected' : '') + '>' + e(k) + '</option>').join('') + '</select>' + (cek ? '<p class="alasan">' + (j[i] !== q.k[i] ? '<b>Jawaban benar: ' + e(q.o[q.k[i]]) + '.</b> ' : '') + e(q.u[i]) + '</p>' : '') + '</div>').join('') + '</div>';
    } else {
      isi = '<div class="isian"><label for="isian">Jawabanmu</label><input id="isian" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-f="isian" data-q="isian" value="' + e(j || '') + '"' + dis + '>' + (cek && !ok ? '<p class="alasan"><b>Jawaban benar: ' + e(q.k[0]) + '.</b> ' + e(q.u[0]) + '</p>' : '') + '</div>';
    }
    const semua = SOAL.every((_, i) => st.cek[i]);
    const rujuk = L.find(x => x.id === q.r);
    return '<nav class="nomor" aria-label="Nomor soal">' + SOAL.map((x, i) => '<button type="button" data-f="n' + i + '" data-q="no" data-i="' + i + '" class="' + (i === n ? 'kini ' : '') + (st.cek[i] ? (nilai(x, st.jawab[i]) ? 'benar' : 'salah') : '') + '" aria-label="Soal ' + (i + 1) + (st.cek[i] ? (nilai(x, st.jawab[i]) ? ', benar' : ', belum tepat') : '') + '"' + (i === n ? ' aria-current="step"' : '') + '>' + (i + 1) + '</button>').join('') + '</nav>' +
      '<p class="jenis">Soal ' + (n + 1) + ' dari ' + SOAL.length + ' · ' + BENTUK[q.j] + ' · ' + ASPEK[q.a] + '</p><h2 class="tanya" id="tanya" tabindex="-1">' + e(q.t) + '</h2><button type="button" class="ke-teks" data-q="teks">Baca lagi teksnya</button>' + isi +
      (cek ? umpan(ok, 'Cara menemukannya: ' + q.b) + '<p class="petunjuk">Kemampuan yang diuji: ' + e(SUBKOMPETENSI[q.sk] || q.sk) + '.</p>' + (ok ? '' : '<p class="rujuk">Perlu mengulang? <a href="#/materi/' + M.id + '/' + q.r + '">Buka bagian ' + e(rujuk.nama) + '</a></p>') : '') +
      '<div class="m-aksi">' + (!cek ? '<button type="button" class="m-btn" data-f="cek" data-q="cek"' + (isiJawab(q, j) ? '' : ' disabled') + '>Periksa jawaban</button>' : semua ? '<button type="button" class="m-btn" data-f="cek" data-q="hasil">Lihat hasil</button>' : '<button type="button" class="m-btn" data-f="cek" data-q="lanjut">Soal berikutnya</button>') + '</div>';
  }

  function hasilHtml() {
    const benar = SOAL.filter((q, i) => nilai(q, st.jawab[i])).length;
    const asp = Object.keys(ASPEK).map(a => { const x = SOAL.map((q, i) => [q, i]).filter(y => y[0].a === a); return { a, b: x.filter(y => nilai(y[0], st.jawab[y[1]])).length, n: x.length }; }).filter(x => x.n);
    const h = pemahaman(st.nilai), ulang = L.filter(l => st.nilai.r.indexOf(l.id) > -1);
    return '<div class="hasil"><div class="putusan t' + h.t + '">' + tingkat(h) + '<h2>' + h.n + '</h2><p>' + h.s + '</p>' + (ulang.length ? '<p>' + (h.t === 3 ? 'Kalau sempat, baca lagi bagian ini:' : 'Bagian yang perlu dibaca lagi:') + '</p><div class="m-aksi">' + ulang.map(l => '<a class="m-btn sek" href="#/materi/' + M.id + '/' + l.id + '">' + e(l.nama) + '</a>').join('') + '</div>' : '') + '</div><p class="skor"><b>' + benar + '</b> dari ' + SOAL.length + ' soal benar</p>' +
      asp.map(x => '<div class="asp"><span>' + ASPEK[x.a] + '</span><b>' + x.b + '/' + x.n + '</b><i><u style="width:' + x.b / x.n * 100 + '%"></u></i></div>').join('') +
      '<h2>Lihat lagi pembahasannya</h2><ol class="ulas">' + SOAL.map((q, i) => { const ok = nilai(q, st.jawab[i]); return '<li><button type="button" data-q="no" data-i="' + i + '"><span class="' + (ok ? 'ok' : 'no') + '">' + (ok ? IK.benar : IK.salah) + '<span class="sr">' + (ok ? 'Benar' : 'Belum tepat') + '</span></span><span>' + (i + 1) + '. ' + e(q.t) + '</span></button></li>'; }).join('') + '</ol>' +
      '<div class="m-aksi"><button type="button" class="m-btn" data-q="ulang">Kerjakan ulang</button><a class="m-btn sek" href="#/materi">Pilih materi lain</a></div></div>';
  }

  function gambarLatihan(fokus) {
    const w = document.getElementById('latihan');
    if (st.usai) { w.className = 'latihan usai'; w.innerHTML = hasilHtml(); if (fokus) naik(); return; }
    const q = SOAL[st.no];
    if (w.dataset.s !== q.s || !w.querySelector('.stim')) {
      w.className = 'latihan'; w.dataset.s = q.s;
      w.innerHTML = '<details class="stim" open><summary>Teks: ' + e(L[LAT].stimulus[q.s].judul) + '</summary><div class="naskah">' + stimulusHtml(L[LAT].stimulus[q.s]) + '</div></details><section class="soal"></section>';
    }
    gantiIsi(w.querySelector('.soal'), soalHtml());
    if (fokus) document.getElementById('tanya').focus();
  }
  const naik = () => { window.scrollTo(0, 0); const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true }); };

  function pasang(el) {
  app = el;
  app.addEventListener('click', ev => {
    const g = ev.target.closest('[data-geser]');
    if (g) { const k = g.closest('.deret').querySelector('.rak'), w = k.firstElementChild.offsetWidth + 16; k.scrollBy({ left: g.dataset.geser * w * Math.max(1, Math.floor(k.clientWidth / w)), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  });
  app.addEventListener('input', ev => {
    const t = ev.target, k = t.dataset.q; if (!k) return;
    const n = st.no;
    if (k === 'isian') { st.jawab[n] = t.value; simpan(); const c = app.querySelector('[data-q=cek]'); if (c) c.disabled = !t.value.trim(); return; }
    if (k === 'opsi') { if (SOAL[n].j === 'pg') st.jawab[n] = +t.value; else { const a = st.jawab[n] || []; st.jawab[n] = t.checked ? a.concat(+t.value) : a.filter(x => x !== +t.value); } }
    if (k === 'kat' || k === 'jodoh') { const a = Object.assign({}, st.jawab[n]); if (t.value === '') delete a[t.dataset.i]; else a[t.dataset.i] = +t.value; st.jawab[n] = a; }
    simpan(); gambarLatihan();
  });
  app.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'isian') { const c = app.querySelector('[data-q=cek]'); if (c && !c.disabled) c.click(); } });
  app.addEventListener('click', ev => {
    const t = ev.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.a) { const w = t.closest('[data-blok]'), b = cariBlok(w.dataset.blok); AKSI[d.a](b, d); simpan(); gantiIsi(w, B[b.jenis](b)); return; }
    if (d.q === 'cek') { st.cek[st.no] = 1; detak(); catatNilai(); kirimHasil(); simpan(); gambarLatihan(); const q = SOAL[st.no]; umumkan((nilai(q, st.jawab[st.no]) ? 'Benar. ' : 'Belum tepat. ') + q.b); }
    if (d.q === 'teks') { const x = app.querySelector('.stim'); x.open = true; x.scrollIntoView(); x.querySelector('summary').focus({ preventScroll: true }); }
    if (d.q === 'no') { st.no = +d.i; st.usai = false; simpan(); gambarLatihan(true); }
    if (d.q === 'lanjut') { let i = st.no; do i = (i + 1) % SOAL.length; while (st.cek[i]); st.no = i; simpan(); gambarLatihan(true); }
    if (d.q === 'hasil') { st.usai = true; simpan(); gambarLatihan(true); }
    if (d.q === 'ulang') { st.jawab = {}; st.cek = {}; st.no = 0; st.usai = false; st.uid = ''; st.dur = 0; st.dari = Date.now(); simpan(); gambarLatihan(true); }
    if (t.id === 'besar') { besar = !besar; S.set('besar', besar); terapkanBesar(); }
  });
  }
  function terapkanBesar() { app.classList.toggle('besar', besar); const b = app.querySelector('#besar'); if (b) b.setAttribute('aria-pressed', besar); }

  // ---------- halaman ----------
  const selesai = () => L.filter((l, i) => i === LAT ? !!st.nilai : st.kunjung[l.id]).length;

  function kotakUtama(n, v) {
    const h = pemahaman(v), tuju = L[st.terakhir] || L[0];
    const ulang = h && h.t < 3 && v.r.length ? L.find(l => l.id === v.r[0]) : null;
    const tombol = h ? (h.t === 3 ? ['Buka lagi', L[0]] : ['Ulangi: ' + (ulang || L[0]).nama, ulang || L[0]]) : n ? ['Lanjutkan: ' + tuju.nama, tuju] : ['Mulai belajar', L[0]];
    return '<div class="gambar">' + sampul(M) + '</div><div class="isi"><h3>' + e(M.judul) + '</h3>' +
      '<div class="ukur"><p><span>Progres</span><b>' + (n === L.length ? 'Selesai' : n + ' dari ' + L.length + ' langkah') + '</b></p><div class="garis"><i style="width:' + n / L.length * 100 + '%"></i></div></div>' +
      '<div class="ukur"><p><span>Pemahaman</span><b>' + (h ? h.n : 'Belum diukur') + '</b></p>' + tingkat(h) + '</div>' +
      '<p class="saran t' + (h ? h.t : 0) + '">' + (h ? h.s : 'Kerjakan latihan untuk mengetahui pemahamanmu.') + '</p>' +
      '<a class="m-btn" href="#/materi/' + M.id + '/' + tombol[1].id + '">' + e(tombol[0]) + '</a></div>';
  }
  const deret = (id, judul, sub, isi) => '<section class="deret"><div class="kepala"><div><h2 id="' + id + '">' + judul + '</h2><p class="petunjuk">' + sub + '</p></div><div class="geser"><button type="button" data-geser="-1" aria-label="Geser ke kiri"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6"/></svg></button><button type="button" data-geser="1" aria-label="Geser ke kanan"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6"/></svg></button></div></div><ul class="rak" aria-labelledby="' + id + '" tabindex="0">' + isi + '</ul></section>';
  const kotak = saring => CK.materi().filter(saring).map(m => { pilih(m); return '<li class="kotak ada" id="kotak-' + m.id + '">' + kotakUtama(selesai(), st.nilai) + '</li>'; }).join('');
  CK.rute('/materi', function () {
    const isi = CK.layout('Materi', '#/materi');
    const gambar = () => {
      isi.innerHTML = '<div class="mt di-app">' +
        deret('d1', 'Jenis teks', 'Buka materi sesuai arahan guru Bahasa Indonesiamu.', kotak(m => m.grup !== 'umum')) +
        deret('d2', 'Keterampilan berbahasa', 'Bekal umum yang dipakai di semua jenis teks.', kotak(m => m.grup === 'umum')) +
        (siswa() ? '' : '<p class="catatan">Materi bawaan disusun sebagai draf dan belum diperiksa guru. Periksa isinya, lalu ganti lewat menu Soal &amp; Materi bila ada yang perlu diperbaiki.</p>') + '</div>';
      pasang(isi.firstChild);
      app.querySelectorAll('.rak').forEach(k => { k.addEventListener('scroll', () => aturGeser(k), { passive: true }); aturGeser(k); });
    };
    gambar();
    if (CK.peran() === 'SISWA') CK.swr('beranda', 'beranda', {}, 60e3, (d, lokal) => { if (!lokal && isi.isConnected) gambar(); });
  }, { peran: SEMUA_PERAN });

  /** Ringkasan untuk beranda: jumlah materi selesai dan materi yang sebaiknya dibuka berikutnya. */
  CK.ringkasMateri = function () {
    const a = CK.materi().map(m => { pilih(m); const h = pemahaman(st.nilai); return { m, n: selesai(), total: L.length, t: h ? h.t : 0, terakhir: L[st.terakhir] || L[0], ulang: st.nilai && st.nilai.r[0] }; });
    const jalan = a.find(x => x.n && x.n < x.total && !x.t), ulang = a.find(x => x.t && x.t < 3), baru = a.find(x => !x.n);
    const p = jalan || ulang || baru;
    return { selesai: a.filter(x => x.t === 3).length, total: a.length, pct: a.length ? Math.round(a.reduce((s, x) => s + Math.min(1, x.n / x.total), 0) / a.length * 100) : 0,
      lanjut: p ? { judul: p.m.judul, label: p === jalan ? 'Lanjutkan' : p === ulang ? 'Ulangi' : 'Mulai', href: '#/materi/' + p.m.id + '/' + (p === jalan ? p.terakhir.id : p.ulang || p.m.langkah[0].id) } : null };
  };
  function aturGeser(k) {
    const b = k.closest('.deret').querySelectorAll('[data-geser]');
    b[0].disabled = k.scrollLeft < 4; b[1].disabled = k.scrollLeft + k.clientWidth > k.scrollWidth - 4;
  }
  window.addEventListener('resize', () => app.querySelectorAll('.rak').forEach(aturGeser));
  CK.rute('/materi/:id/:langkah', function (prm) {
    const m = CK.cariMateri(prm.id);
    if (!m) { if (!CK.data) { CK.layoutFokus('<div class="baca" style="padding:20px"><div class="kerangka" style="height:320px"></div></div>'); CK.muatBoot().then(() => (CK.cariMateri(prm.id) ? CK.mulai() : CK.go('#/materi'))).catch(CK.tampilGalat); return; } return CK.go('#/materi'); }
    pilih(m);
    const i = L.findIndex(l => l.id === prm.langkah);
    if (i < 0) return CK.go('#/materi/' + m.id + '/' + L[0].id);
    CK.layoutFokus('<div class="mt mt-langkah"></div>');
    pasang(CK.$('.mt-langkah'));
    halamanMateri(i);
    CK.tracker.ganti({ materi: m.id, halaman: L[i].latihan ? 'LATIHAN' : 'MATERI', langkah: L[i].id });
    if (CK._dariDalam) naik();
  }, { peran: SEMUA_PERAN });

  /** Pratinjau satu materi di jendela impor / moderasi: seluruh langkah berurutan, tanpa menyimpan jawaban. */
  CK.pratinjauMateri = function (el, m) {
    const lama = [M, L, LAT, SOAL, KUNCI, st, app];
    M = m; L = m.langkah; LAT = L.findIndex(x => x.latihan); SOAL = LAT > -1 ? L[LAT].soal : []; st = kosong();
    el.innerHTML = '<div class="mt">' + L.map(l => '<h2>' + e(l.nama) + ': ' + e(l.judul) + '</h2>' + (l.latihan
      ? Object.keys(l.stimulus).map(k => '<details class="stim"><summary>Teks: ' + e(l.stimulus[k].judul) + '</summary><div class="naskah">' + stimulusHtml(l.stimulus[k]) + '</div></details>').join('') + '<ol class="ulas-soal">' + l.soal.map(q => '<li>' + CK.kunciLatihan(q) + '</li>').join('') + '</ol>'
      : l.blok.map(b => '<section class="blok b-' + b.jenis + '">' + bukaSemua(b) + '</section>').join(''))).join('<hr>') + '</div>';
    el.querySelectorAll('.blok button').forEach(b => (b.disabled = true));
    [M, L, LAT, SOAL, KUNCI, st, app] = lama;
  };
  /** Gambar blok dalam keadaan sudah dijawab benar / terbuka. */
  function bukaSemua(b) {
    const semua = v => Object.fromEntries(b.isi.map((x, i) => [i, v(x, i)]));
    if (b.id) st.akt[b.id] = b.jenis === 'sortir' || b.jenis === 'lengkapi' ? semua(x => x.k) : b.jenis === 'kartu' ? semua(() => true) : b.jenis === 'susun' ? { u: b.isi.map((_, i) => i), cek: true } : b.jenis === 'bacaan' ? { m: 'struktur', p: semua(() => true), k: '' } : 0;
    if (b.jenis === 'bagan') return '<ul class="tujuan">' + b.isi.map(x => '<li><b>' + e(x.a) + ' · ' + e(x.n) + '</b><br>' + e(x.d) + ' <em>' + e(x.c) + '</em></li>').join('') + '</ul>';
    return B[b.jenis](b);
  }
  CK.kunciLatihan = q => '<p><b>' + e(q.t) + '</b> <small>(' + BENTUK[q.j] + ', ' + e(q.sk.length < 4 ? q.sk : q.a) + ')</small></p>' + (q.j === 'isian' ? '<p>Jawaban: <b>' + q.k.map(e).join(' / ') + '</b></p><p>' + e(q.u[0]) + '</p>'
    : '<ul>' + (q.j === 'jodoh' ? q.kiri : q.o).map((o, i) => '<li>' + (q.j === 'jodoh' ? e(o) + ' → <b>' + e(q.o[q.k[i]]) + '</b>' : q.j === 'kategori' ? e(o) + ' → <b>' + e(q.kat[q.k[i]]) + '</b>' : (q.k.indexOf(i) > -1 ? '<b>✓ ' + e(o) + '</b>' : e(o))) + '<br><small>' + e(q.u[i]) + '</small></li>').join('') + '</ul>') + '<p><small>Cara menemukannya: ' + e(q.b) + '</small></p>';

  function halamanMateri(i) {
    const l = L[i];
    st.kunjung[l.id] = 1; st.terakhir = i; simpan();
    document.title = l.nama + ': ' + M.judul;
    app.innerHTML = '<header class="atas"><div class="lebar"><a class="balik" href="#/materi">Semua materi</a><span class="jdl">' + e(M.judul) + '</span><button type="button" id="besar" aria-pressed="false" aria-label="Perbesar huruf">A<span>A</span></button></div></header>' +
      '<div class="m-kerangka lebar' + (l.latihan ? ' luas' : '') + '"><nav class="rel" aria-label="Langkah materi"><ol>' + L.map((x, n) => '<li class="' + (n === i ? 'kini' : st.kunjung[x.id] ? 'sudah' : '') + '"><a href="#/materi/' + M.id + '/' + x.id + '"' + (n === i ? ' aria-current="step"' : '') + '><i></i><span>' + e(x.nama) + '</span></a></li>').join('') + '</ol></nav>' +
      '<main>' + (l.sampul ? '<div class="sampul">' + sampul(M) + '<h1 tabindex="-1">' + e(l.judul) + '</h1></div>' : '<h1 tabindex="-1">' + e(l.judul) + '</h1>') +
      (l.latihan ? '<div id="latihan"></div>' : l.blok.map(b => '<section class="blok b-' + b.jenis + '"' + (b.id ? ' data-blok="' + b.id + '"' : '') + '>' + B[b.jenis](b) + '</section>').join('')) +
      '<nav class="m-kaki" aria-label="Pindah langkah">' + (i ? '<a class="m-btn sek" href="#/materi/' + M.id + '/' + L[i - 1].id + '">Kembali</a>' : '') + (i < L.length - 1 ? '<a class="m-btn" href="#/materi/' + M.id + '/' + L[i + 1].id + '">Lanjut: ' + e(L[i + 1].nama) + '</a>' : '') + '</nav></main></div>';
    terapkanBesar();
    if (l.latihan) { st.dari = Date.now(); gambarLatihan(); }
    const kini = app.querySelector('.rel .kini'), ol = app.querySelector('.rel ol');
    if (kini && ol.scrollWidth > ol.clientWidth) ol.scrollLeft = kini.offsetLeft - ol.clientWidth / 2 + kini.clientWidth / 2;
  }

})();
