/* CENDEKIA — berkas.js : impor dan ekspor soal serta materi lewat berkas Excel (.xlsx).
 * Berkas dibaca dan diperiksa di peramban, ditampilkan sebagai pratinjau, baru dikirim ke server.
 */
(function () {
  'use strict';
  const { e, ikon } = CK;
  const HURUF = ['A', 'B', 'C', 'D', 'E'];
  const BATAS = ' | ';

  // ======================= PEMBACA XLSX =======================
  async function bukaZip(buf) {
    const d = new DataView(buf), b = new Uint8Array(buf), dec = new TextDecoder();
    let p = b.length - 22;
    while (p >= 0 && d.getUint32(p, true) !== 0x06054b50) p--;
    if (p < 0) throw new Error('Berkas ini bukan Excel (.xlsx). Buka di Excel, lalu simpan sebagai .xlsx.');
    const n = d.getUint16(p + 10, true), isi = {};
    let o = d.getUint32(p + 16, true);
    for (let i = 0; i < n; i++) {
      const cara = d.getUint16(o + 10, true), pk = d.getUint32(o + 20, true), ln = d.getUint16(o + 28, true), le = d.getUint16(o + 30, true), lk = d.getUint16(o + 32, true), lo = d.getUint32(o + 42, true);
      isi[dec.decode(b.subarray(o + 46, o + 46 + ln))] = { cara, pk, lo };
      o += 46 + ln + le + lk;
    }
    return async nama => {
      const f = isi[nama]; if (!f) return null;
      const aw = f.lo + 30 + d.getUint16(f.lo + 26, true) + d.getUint16(f.lo + 28, true), data = b.subarray(aw, aw + f.pk);
      if (f.cara === 0) return dec.decode(data);
      if (typeof DecompressionStream === 'undefined') throw new Error('Peramban ini belum bisa membaca Excel. Perbarui Chrome atau Edge, lalu coba lagi.');
      return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    };
  }
  const kolomKe = ref => { let n = 0; for (const c of ref.replace(/\d+/g, '')) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };

  /** Baca berkas .xlsx menjadi { namaLembar: [{ no: nomorBaris, sel: [teks, ...] }] }. */
  async function bacaXlsx(file) {
    if (file.size > 8e6) throw new Error('Berkas lebih dari 8 MB. Hapus gambar di dalamnya, lalu coba lagi.');
    const ambil = await bukaZip(await file.arrayBuffer());
    const xml = async n => { const t = await ambil(n); return t ? new DOMParser().parseFromString(t, 'application/xml') : null; };
    const wb = await xml('xl/workbook.xml'); if (!wb) throw new Error('Berkas Excel tidak bisa dibaca.');
    const teks = el => Array.from(el.getElementsByTagNameNS('*', 't')).filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('').replace(/_x000D_/g, '').replace(/\r/g, '');
    const ss = await xml('xl/sharedStrings.xml'), bersama = ss ? Array.from(ss.getElementsByTagNameNS('*', 'si')).map(teks) : [];
    const rel = {}; Array.from((await xml('xl/_rels/workbook.xml.rels')).getElementsByTagNameNS('*', 'Relationship')).forEach(r => (rel[r.getAttribute('Id')] = r.getAttribute('Target').replace(/^\/?(xl\/)?/, 'xl/')));
    const buku = {};
    for (const sh of Array.from(wb.getElementsByTagNameNS('*', 'sheet'))) {
      const id = Array.from(sh.attributes).find(a => a.localName === 'id' && a.name !== 'sheetId');
      const doc = await xml(rel[id.value]); if (!doc) continue;
      buku[sh.getAttribute('name').trim()] = Array.from(doc.getElementsByTagNameNS('*', 'row')).map((r, i) => {
        const sel = [];
        Array.from(r.getElementsByTagNameNS('*', 'c')).forEach((c, j) => {
          const t = c.getAttribute('t'), v = c.getElementsByTagNameNS('*', 'v')[0], k = c.getAttribute('r') ? kolomKe(c.getAttribute('r')) : j;
          sel[k] = (t === 's' ? bersama[+v.textContent] : t === 'inlineStr' ? teks(c) : t === 'b' ? (v.textContent === '1' ? 'BENAR' : 'SALAH') : v ? v.textContent : '') || '';
        });
        return { no: +r.getAttribute('r') || i + 1, sel: Array.from(sel, x => (x || '').trim()) };
      });
    }
    return buku;
  }

  // ======================= LEMBAR → BARIS BERNAMA =======================
  const rapi = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const slug = s => rapi(s).slice(0, 24);
  /** Ubah lembar menjadi [{ _no, namaKolom: nilai }]. Baris judul dicari di 10 baris pertama. */
  function tabel(buku, nama, kolom, wajib) {
    const kunci = Object.keys(buku).find(k => rapi(k) === rapi(nama));
    if (!kunci) return null;
    const rows = buku[kunci], jd = rows.slice(0, 10).findIndex(r => wajib.every(w => r.sel.some(s => rapi(s) === rapi(w))));
    if (jd < 0) { const ada = (rows[0] || { sel: [] }).sel.map(rapi); throw new Error('Lembar "' + kunci + '" tidak punya kolom: ' + wajib.filter(w => ada.indexOf(rapi(w)) < 0).join(', ') + '. Pakai templat dari aplikasi.'); }
    const letak = kolom.map(k => rows[jd].sel.findIndex(s => rapi(s) === rapi(k)));
    return rows.slice(jd + 1).map(r => { const o = { _no: r.no }; kolom.forEach((k, i) => (o[k] = letak[i] < 0 ? '' : r.sel[letak[i]] || '')); return o; }).filter(o => kolom.some(k => o[k]));
  }

  const K_PILIH = HURUF.map(h => 'Pilihan ' + h), K_ALASAN = HURUF.map(h => 'Alasan ' + h);
  const K_SOAL = ['ID soal', 'Kode teks', 'Bentuk', 'Kompetensi', 'Pertanyaan', ...K_PILIH, 'Kunci', ...K_ALASAN, 'Cara menemukan jawaban', 'Label kategori'];
  const K_TEKS = ['Kode teks', 'Judul', 'Jenis teks', 'Isi teks', 'Sumber'];
  const K_MATERI = ['ID materi', 'Judul', 'Kelompok', 'Urutan', 'Ringkasan'];
  const K_ISI = ['ID materi', 'Langkah', 'Judul langkah', 'Bagian', 'Jenis bagian', 'Judul bagian', 'Petunjuk', 'Kolom 1', 'Kolom 2', 'Kolom 3', 'Kolom 4', 'Kolom 5'];
  const K_BACAAN = ['ID materi', 'Kode teks', 'Judul', 'Isi teks', 'Sumber'];
  const K_LATIHAN = ['ID materi', 'Kode teks', 'Bentuk', 'Kompetensi', 'Pertanyaan', ...K_PILIH, 'Kunci', ...K_ALASAN, 'Cara menemukan jawaban', 'Label kategori', 'Ulangi langkah'];
  const NAMA_BENTUK = { pg: 'PG', pgk: 'PGK', kategori: 'Kategori', jodoh: 'Jodoh', isian: 'Isian' };
  const BENTUK_DARI = { pg: 'pg', pilihanganda: 'pg', pgk: 'pgk', pilihangandakompleks: 'pgk', mcma: 'pgk', pgkmcma: 'pgk', kategori: 'kategori', pgkkategori: 'kategori', benarsalah: 'kategori', jodoh: 'jodoh', menjodohkan: 'jodoh', isian: 'isian', isiansingkat: 'isian' };

  // ======================= SOAL: BARIS ↔ DATA =======================
  /** Bentuk seragam: { j, t, o, k(indeks), u, b, kat, kiri }. Dipakai bank soal dan latihan. */
  function soalDariBaris(r, bentukSah) {
    const g = [], q = { t: r.Pertanyaan, b: r['Cara menemukan jawaban'] };
    q.j = BENTUK_DARI[rapi(r.Bentuk)];
    if (!q.j || bentukSah.indexOf(q.j) < 0) g.push('Bentuk "' + r.Bentuk + '" tidak dikenal. Pilih ' + bentukSah.map(x => NAMA_BENTUK[x]).join(', ') + '.');
    if (q.t.length < 5) g.push('Pertanyaan belum diisi.');
    const isi = K_PILIH.map(k => r[k]), akhir = isi.reduce((n, x, i) => (x ? i + 1 : n), 0), o = isi.slice(0, akhir);
    if (o.some(x => !x)) g.push('Ada pilihan yang dilewati. Isi berurutan mulai dari Pilihan A.');
    q.u = K_ALASAN.map(k => r[k]).slice(0, q.j === 'isian' ? 1 : akhir);
    const kunci = r.Kunci;
    if (q.j === 'isian') { q.k = kunci.split(/\s*\|\s*/).map(x => x.toLowerCase()).filter(Boolean); if (!q.k.length) g.push('Kunci belum diisi.'); return { q, g }; }
    if (q.j === 'jodoh') {
      const ps = o.map(x => { const i = x.indexOf(' = '); return i < 0 ? null : [x.slice(0, i).trim(), x.slice(i + 3).trim()]; });
      if (ps.length < 2 || ps.some(x => !x || !x[0] || !x[1])) { g.push('Tulis setiap pasangan dengan pola: kiri = kanan.'); return { q, g }; }
      const acak = ps.map((_, i) => i).sort((a, b) => ps[a][1].localeCompare(ps[b][1]));
      q.kiri = ps.map(x => x[0]); q.o = acak.map(i => ps[i][1]); q.k = ps.map((_, i) => acak.indexOf(i));
      return { q, g };
    }
    q.o = o;
    if (o.length < (q.j === 'kategori' ? 2 : 3)) g.push(q.j === 'kategori' ? 'Minimal 2 pernyataan.' : 'Minimal 3 pilihan.');
    if (q.j === 'kategori') {
      q.kat = (r['Label kategori'] || 'Benar | Salah').split(/\s*[|/]\s*/).filter(Boolean);
      const lb = q.kat.map(rapi);
      q.k = kunci.split(/\s*[|,;\n]\s*/).filter(Boolean).map(x => lb.indexOf(rapi(x)));
      if (q.k.length !== o.length || q.k.some(x => x < 0)) g.push('Kunci harus berisi ' + o.length + ' label (' + q.kat.join(' atau ') + '), dipisah dengan |.');
      return { q, g };
    }
    const hrf = kunci.toUpperCase().replace(/\bDAN\b/g, ' ').match(/[A-Z]+/g) || [];
    q.k = Array.from(new Set(hrf.join('').split(''))).map(h => HURUF.indexOf(h)).sort();
    if (!q.k.length) g.push('Kunci belum diisi.');
    else if (q.k.some(i => i < 0 || i >= o.length)) g.push('Kunci "' + kunci + '" tidak cocok dengan pilihan.');
    else if (q.j === 'pg' && q.k.length > 1) g.push('PG hanya boleh punya satu kunci.');
    else if (q.j === 'pgk' && q.k.length < 2) g.push('PGK harus punya lebih dari satu kunci.');
    else if (q.k.length === o.length) g.push('Tidak boleh semua pilihan menjadi kunci.');
    return { q, g };
  }
  const isiSel = (a, n) => Array.from({ length: n }, (_, i) => (a && a[i]) || '');
  function barisDariSoal(q) {
    return { Bentuk: NAMA_BENTUK[q.j], Pertanyaan: q.t, pilihan: q.j === 'jodoh' ? q.kiri.map((x, i) => x + ' = ' + q.o[q.k[i]]) : q.o || [],
      Kunci: q.j === 'isian' ? q.k.join(BATAS) : q.j === 'kategori' ? q.k.map(i => q.kat[i]).join(BATAS) : q.j === 'jodoh' ? '' : q.k.map(i => HURUF[i]).join(', '), u: q.u || [], b: q.b || '', kat: q.kat ? q.kat.join(BATAS) : '' };
  }
  // Bank soal (server) ↔ bentuk seragam
  const keServer = q => ({ bentuk: q.j.toUpperCase(), pertanyaan: q.t, opsi: q.o.map((t, i) => ({ t, u: q.u[i] || '' })), kategori: q.kat || '', kunci: q.j === 'kategori' ? q.k.map(i => i + 1).join(',') : q.k.map(i => HURUF[i]).join(','), pembahasan: q.b });
  const urai = (v, d) => { if (typeof v !== 'string') return v || d; try { return JSON.parse(v); } catch (x) { return d; } };
  /** Terima baris sheet (kontenSaya) atau soal bank (bankSoal), keluarkan satu bentuk. */
  CK.soalSeragam = function (s) {
    const opsi = urai(s.opsi_json || s.opsi, []).map((o, i) => ({ k: HURUF[i] || String.fromCharCode(65 + i), t: o.t, u: o.u || '' }));
    return { id: s.soal_id || s.id || '', stimulus: s.stimulus_id || s.stim || '', sk: s.subkompetensi || s.sk || '', aspek: s.aspek || String(s.subkompetensi || s.sk || 'T')[0], bentuk: s.bentuk || 'PG', tanya: s.pertanyaan || s.tanya || '', opsi, kategori: urai(s.kategori, []), kunci: String(s.kunci || ''), bahas: s.pembahasan || s.bahas || '' };
  };
  function barisBank(s) {
    const j = s.bentuk.toLowerCase(), kc = s.kunci.split(',');
    const x = barisDariSoal({ j, t: s.tanya, o: s.opsi.map(o => o.t), k: j === 'kategori' ? kc.map(n => n - 1) : kc.map(h => HURUF.indexOf(h)), u: s.opsi.map(o => o.u), b: s.bahas, kat: s.kategori.length ? s.kategori : null });
    return [s.id, s.stimulus, x.Bentuk, s.sk, x.Pertanyaan, ...isiSel(x.pilihan, 5), x.Kunci, ...isiSel(x.u, 5), x.b, x.kat];
  }
  const stimSeragam = s => ({ id: s.stimulus_id || s.id, judul: s.judul, jenis: s.jenis_teks || s.jenis || '', isi: s.isi_md || s.isi || '', sumber: s.sumber || '' });
  const barisTeks = s => [s.id, s.judul, s.jenis, s.isi, s.sumber];

  // ======================= PEMERIKSA KAIDAH TKA (saran, tidak menghalangi) =======================
  function saranTeks(isi, jenis, judul) {
    if (/puisi|pantun|syair/i.test(jenis + ' ' + judul)) return [];
    const bersih = isi.split('\n').filter(l => !/^\|.*\|$/.test(l.trim())).join('\n').replace(/\*/g, ''), kata = (bersih.match(/[^\s]+/g) || []).length, c = [];
    if (kata < 200 || kata > 250) c.push('Panjang teks ' + kata + ' kata. Kaidah TKA: 200–250 kata.');
    const pj = (bersih.match(/[^.!?\n]+[.!?]+/g) || []).filter(k => k.trim().split(/\s+/).length > 9).length;
    if (pj) c.push(pj + ' kalimat lebih dari 9 kata. Kaidah TKA: 5–9 kata.');
    return c;
  }
  function saranSoal(q) {
    const c = [];
    if (/pernyataan (yang|manakah yang)? ?(benar|salah|tepat|sesuai)\??$/i.test(q.t) && q.t.length < 60) c.push('Pokok soal terlalu umum. Sebutkan hal yang ditanyakan.');
    if (q.j === 'pg' || q.j === 'pgk') {
      const pj = q.o.map(x => x.length), mx = Math.max(...pj), mn = Math.min(...pj);
      if (mx > 2 * mn && mx - mn > 25) c.push('Panjang pilihan belum seimbang.');
      if (q.o.some(x => /\b(semua|seluruh) (jawaban|pilihan)|(benar|salah) semua|semua (benar|salah)/i.test(x))) c.push('Hindari pilihan seperti "semua benar".');
      if (new Set(q.o.map(x => x.toLowerCase())).size < q.o.length) c.push('Ada pilihan yang isinya sama.');
    }
    if (q.j !== 'isian' && q.u.filter(Boolean).length < q.o.length) c.push('Alasan setiap pilihan belum lengkap. Siswa memerlukannya di pembahasan.');
    return c;
  }

  // ======================= URAI BERKAS BANK SOAL =======================
  /** ada: { soal: {id: soalSeragam}, teks: {id: stimSeragam} } untuk mengenali isi yang tidak berubah. */
  function uraiSoal(buku, ada) {
    const tk = tabel(buku, 'Teks', K_TEKS, ['Kode teks', 'Isi teks']) || [], sl = tabel(buku, 'Soal', K_SOAL, ['Kode teks', 'Bentuk', 'Pertanyaan', 'Kunci']);
    if (!sl) throw new Error('Lembar "Soal" tidak ditemukan. Pakai templat soal dari aplikasi.');
    const kode = {};
    const sama = (a, b) => a.length === b.length && a.every((x, i) => String(x || '').trim() === String(b[i] || '').trim());
    const teks = tk.map(r => {
      const g = [], s = { id: r['Kode teks'], judul: r.Judul, jenis: r['Jenis teks'], isi: r['Isi teks'], sumber: r.Sumber };
      if (!s.id) g.push('Kode teks belum diisi.'); else if (kode[s.id]) g.push('Kode teks "' + s.id + '" dipakai dua kali.');
      if (s.judul.length < 3) g.push('Judul belum diisi.');
      if (s.isi.length < 30) g.push('Isi teks belum diisi atau terlalu pendek.');
      const it = { no: r._no, s, galat: g, saran: g.length ? [] : saranTeks(s.isi, s.jenis, s.judul), sama: !!ada.teks[s.id] && sama(barisTeks(ada.teks[s.id]), barisTeks(s)) };
      if (s.id && !kode[s.id]) kode[s.id] = it;
      return it;
    });
    const idPakai = {};
    const soal = sl.map(r => {
      const { q, g } = soalDariBaris(r, ['pg', 'pgk', 'kategori']);
      const kt = r['Kode teks'], sk = r.Kompetensi.toUpperCase().split(/[\s:.–-]/)[0], id = r['ID soal'];
      if (!kt) g.unshift('Kode teks belum diisi.'); else if (!kode[kt] && !ada.teks[kt]) g.unshift('Teks "' + kt + '" tidak ada di lembar Teks.'); else if (kode[kt] && kode[kt].galat.length) g.unshift('Teks "' + kt + '" masih bermasalah.');
      if (!/^(T[1-4]|I[1-4]|E[1-3])$/.test(sk)) g.push('Kompetensi "' + r.Kompetensi + '" tidak dikenal. Isi T1–T4, I1–I4, atau E1–E3.');
      if (id && idPakai[id]) g.push('ID soal "' + id + '" dipakai dua kali.');
      idPakai[id] = 1;
      const it = { no: r._no, teks: kt, id, q, sk, galat: g, saran: g.length ? [] : saranSoal(q) };
      if (!g.length) { it.data = Object.assign({ soal_id: id, kode_teks: kt, subkompetensi: sk }, keServer(q)); it.sama = !!(id && ada.soal[id]) && sama(barisBank(ada.soal[id]), barisBank(CK.soalSeragam(Object.assign({ stimulus_id: kt }, it.data)))); }
      return it;
    });
    if (!soal.length && !teks.length) throw new Error('Berkas ini belum berisi soal.');
    return { jenis: 'soal', teks, soal };
  }

  // ======================= MATERI: DATA ↔ BARIS =======================
  const NAMA_BLOK = { teks: 'Teks', daftar: 'Daftar', banding: 'Perbandingan', kartu: 'Kartu', sortir: 'Pilah', lengkapi: 'Lengkapi', susun: 'Urutkan', bagan: 'Bagan', bacaan: 'Bacaan', catatan: 'Catatan bacaan' };
  const BLOK_DARI = Object.fromEntries(Object.keys(NAMA_BLOK).map(k => [rapi(NAMA_BLOK[k]), k]));
  const WARNA = ['umum', 'bagian', 'puncak', 'tutup'];
  const TULIS = {
    teks: b => [[b.isi]],
    daftar: b => b.isi.map(x => [x]),
    banding: b => b.isi.map(x => [x.n, x.d, x.c]),
    kartu: b => b.isi.map(x => [x.n, x.d, x.c]),
    sortir: b => b.isi.map((x, i) => [x.t, b.pilihan[x.k], x.b, i ? '' : b.pilihan.join(BATAS)]),
    lengkapi: b => b.isi.map(x => [(x.a + ' ___ ' + x.z).trim(), x.o.join(BATAS), x.o[x.k], x.b]),
    susun: b => b.isi.map((x, i) => [x, i ? '' : b.bahas, i ? '' : b.bantu]),
    bagan: b => b.isi.map(x => [x.a, x.n, x.d, x.c, x.p]),
    bacaan: b => b.isi.map(x => [x.n, x.t, x.b, x.p])
  };
  const perlu = (r, ks, g) => ks.forEach(([k, n]) => { if (!r['Kolom ' + k]) g.push('Baris ' + r._no + ': Kolom ' + k + ' (' + n + ') belum diisi.'); });
  const BACA = {
    teks: rs => ({ isi: rs.map(r => r['Kolom 1']).filter(Boolean).join('\n\n') }),
    daftar: rs => ({ isi: rs.map(r => r['Kolom 1']).filter(Boolean) }),
    banding: (rs, g) => ({ isi: rs.map(r => { perlu(r, [[1, 'nama'], [2, 'penjelasan']], g); return { n: r['Kolom 1'], d: r['Kolom 2'], c: r['Kolom 3'] }; }) }),
    kartu: (rs, g) => BACA.banding(rs, g),
    sortir: (rs, g) => { const pilihan = (rs[0]['Kolom 4'] || Array.from(new Set(rs.map(r => r['Kolom 2']))).join('|')).split(/\s*\|\s*/).filter(Boolean); return { pilihan, isi: rs.map(r => { perlu(r, [[1, 'contoh'], [2, 'jawaban'], [3, 'penjelasan']], g); const k = pilihan.map(rapi).indexOf(rapi(r['Kolom 2'])); if (k < 0) g.push('Baris ' + r._no + ': jawaban "' + r['Kolom 2'] + '" tidak ada di daftar pilihan.'); return { t: r['Kolom 1'], k, b: r['Kolom 3'] }; }) }; },
    lengkapi: (rs, g) => ({ isi: rs.map(r => { const p = r['Kolom 1'].split(/\s*_{2,}\s*/), o = r['Kolom 2'].split(/\s*\|\s*/).filter(Boolean), k = o.indexOf(r['Kolom 3']); if (p.length !== 2) g.push('Baris ' + r._no + ': tulis satu tanda ___ pada kalimat rumpang.'); if (o.length < 2) g.push('Baris ' + r._no + ': pisahkan pilihan dengan tanda |.'); if (k < 0) g.push('Baris ' + r._no + ': jawaban harus sama persis dengan salah satu pilihan.'); return { a: p[0] || '', z: p[1] || '', o, k, b: r['Kolom 4'] }; }) }),
    susun: (rs, g) => { const isi = rs.map(r => r['Kolom 1']).filter(Boolean); if (isi.length < 3) g.push('Baris ' + rs[0]._no + ': bagian Urutkan perlu minimal 3 baris.'); return { isi, acak: isi.map((_, i) => i).sort((a, b) => (a * 7 + 3) % 11 - (b * 7 + 3) % 11), bahas: rs[0]['Kolom 2'], bantu: rs[0]['Kolom 3'] }; },
    bagan: (rs, g) => ({ isi: rs.map((r, i) => { perlu(r, [[2, 'nama'], [3, 'penjelasan']], g); return { a: r['Kolom 1'], n: r['Kolom 2'], d: r['Kolom 3'], c: r['Kolom 4'], p: WARNA.indexOf(r['Kolom 5']) > -1 ? r['Kolom 5'] : i ? i === rs.length - 1 ? 'tutup' : 'bagian' : 'umum' }; }) }),
    bacaan: (rs, g) => ({ catatan: {}, isi: rs.map((r, i) => { perlu(r, [[1, 'nama bagian'], [2, 'paragraf'], [3, 'penjelasan']], g); return { n: r['Kolom 1'], t: r['Kolom 2'], b: r['Kolom 3'], p: WARNA.indexOf(r['Kolom 4']) > -1 ? r['Kolom 4'] : i ? i === rs.length - 1 ? 'tutup' : 'bagian' : 'umum' }; }) })
  };
  const stimKeTeks = isi => isi.map(p => (p.tabel ? ['Tabel: ' + p.tabel, '| ' + p.kepala.join(' | ') + ' |'].concat(p.baris.map(r => '| ' + r.join(' | ') + ' |')).join('\n') : p)).join('\n\n');
  const teksKeStim = t => t.split(/\n\s*\n/).map(p => {
    const l = p.trim().split('\n'), tb = l.findIndex(x => /^\|.*\|$/.test(x.trim()));
    if (tb < 0) return p.trim();
    const s = l.slice(tb).filter(x => /^\|.*\|$/.test(x.trim()) && !/^[|\s:-]+$/.test(x)).map(x => x.trim().slice(1, -1).split('|').map(c => c.trim()));
    return { tabel: l.slice(0, tb).join(' ').replace(/^Tabel:\s*/i, ''), kepala: s[0], baris: s.slice(1) };
  }).filter(Boolean);

  function barisMateri(m) {
    const isi = [], bacaan = [], latihan = [], L = m.langkah.find(l => l.latihan), nama = id => (m.langkah.find(l => l.id === id) || { nama: '' }).nama;
    m.langkah.filter(l => !l.latihan).forEach(l => l.blok.forEach((b, n) => {
      const kepala = [m.id, l.nama, l.judul, String(n + 1)], rows = TULIS[b.jenis](b);
      rows.forEach((r, i) => isi.push(kepala.concat(NAMA_BLOK[b.jenis], i ? '' : b.judul || '', i ? '' : b.jenis === 'bacaan' ? b.sumber || '' : b.petunjuk || '', isiSel(r, 5))));
      if (b.jenis === 'bacaan') Object.keys(b.catatan || {}).forEach(k => isi.push(kepala.concat(NAMA_BLOK.catatan, '', '', isiSel([k].concat(b.catatan[k]), 5))));
    }));
    Object.keys(L.stimulus).forEach(k => bacaan.push([m.id, k, L.stimulus[k].judul, stimKeTeks(L.stimulus[k].isi), L.stimulus[k].sumber || '']));
    L.soal.forEach(q => { const x = barisDariSoal(q), sk = q.sk.length < 4 ? q.sk : Object.keys(CK.SK).find(k => CK.SK[k] === q.sk) || q.a; latihan.push([m.id, q.s, x.Bentuk, sk, x.Pertanyaan, ...isiSel(x.pilihan, 5), x.Kunci, ...isiSel(x.u, 5), x.b, x.kat, nama(q.r)]); });
    return { materi: [m.id, m.judul, m.grup === 'umum' ? 'Keterampilan berbahasa' : 'Jenis teks', String(m.urutan || ''), m.ringkasan || ''], isi, bacaan, latihan };
  }

  function uraiMateri(buku) {
    const tm = tabel(buku, 'Materi', K_MATERI, ['ID materi', 'Judul']), ti = tabel(buku, 'Isi', K_ISI, ['ID materi', 'Langkah', 'Jenis bagian', 'Kolom 1']) || [], tb = tabel(buku, 'Teks', K_BACAAN, ['ID materi', 'Kode teks', 'Isi teks']) || [], tl = tabel(buku, 'Latihan', K_LATIHAN, ['ID materi', 'Kode teks', 'Bentuk', 'Pertanyaan', 'Kunci']) || [];
    if (!tm) throw new Error('Lembar "Materi" tidak ditemukan. Pakai templat materi dari aplikasi.');
    if (!tm.length) throw new Error('Lembar "Materi" masih kosong.');
    const pakai = {};
    return { jenis: 'materi', materi: tm.map(r => {
      const id = slug(r['ID materi']), g = [], c = [], milik = a => a.filter(x => slug(x['ID materi']) === id);
      if (id.length < 2) g.push('Lembar Materi baris ' + r._no + ': ID materi belum diisi (huruf atau angka, minimal 2).');
      if (pakai[id]) g.push('ID materi "' + id + '" dipakai dua kali.'); pakai[id] = 1;
      if (r.Judul.length < 3) g.push('Judul materi belum diisi.');
      const lama = CK.cariMateri(id), langkah = [];
      milik(ti).forEach(x => {
        if (!x.Langkah) return g.push('Lembar Isi baris ' + x._no + ': nama langkah belum diisi.');
        let l = langkah.find(y => rapi(y.nama) === rapi(x.Langkah));
        if (!l) { const ll = lama && lama.langkah.find(y => y.nama === x.Langkah); l = { id: ll ? ll.id : slug(x.Langkah), nama: x.Langkah, judul: x['Judul langkah'] || x.Langkah, bag: [] }; langkah.push(l); }
        let b = l.bag.find(y => y.n === (x.Bagian || '1')); if (!b) { b = { n: x.Bagian || '1', rs: [] }; l.bag.push(b); }
        b.rs.push(x);
      });
      langkah.forEach((l, i) => {
        if (!i) { l.sampul = true; l.judul = r.Judul; }
        l.blok = l.bag.map(b => {
          const u = b.rs[0], j = BLOK_DARI[rapi(u['Jenis bagian'])], gg = [];
          if (!j || j === 'catatan') { g.push('Lembar Isi baris ' + u._no + ': jenis bagian "' + u['Jenis bagian'] + '" tidak dikenal.'); return null; }
          const cat = b.rs.filter(x => rapi(x['Jenis bagian']) === 'catatanbacaan'), badan = b.rs.filter(x => cat.indexOf(x) < 0), lain = badan.find(x => rapi(x['Jenis bagian']) !== rapi(NAMA_BLOK[j]));
          if (lain) g.push('Lembar Isi baris ' + lain._no + ': satu bagian hanya boleh berisi satu jenis. Beri nomor bagian baru.');
          const o = Object.assign({ jenis: j }, BACA[j](badan, gg));
          if (j !== 'teks' && j !== 'daftar') o.id = l.id.slice(0, 20) + b.n;
          if (u['Judul bagian']) o.judul = u['Judul bagian'];
          if (u.Petunjuk) o[j === 'bacaan' ? 'sumber' : 'petunjuk'] = u.Petunjuk;
          cat.forEach(x => (o.catatan[x['Kolom 1']] = [x['Kolom 2'], x['Kolom 3']]));
          if (j === 'bacaan') o.isi.forEach(p => (p.t.match(/\|([^\]|]+)\]\]/g) || []).forEach(k => { const kk = k.slice(1, -2); if (!o.catatan[kk]) gg.push('Catatan bacaan untuk "' + kk + '" belum ditulis.'); }));
          gg.forEach(x => g.push('Lembar Isi, langkah ' + l.nama + ': ' + x));
          return o;
        }).filter(Boolean);
        delete l.bag;
      });
      if (!langkah.length) g.push('Lembar Isi belum punya baris untuk materi ini.');
      const stimulus = {}; milik(tb).forEach(x => { if (!x['Kode teks'] || x['Isi teks'].length < 30) return g.push('Lembar Teks baris ' + x._no + ': kode atau isi teks belum lengkap.'); stimulus[x['Kode teks']] = { judul: x.Judul, sumber: x.Sumber, isi: teksKeStim(x['Isi teks']) }; saranTeks(x['Isi teks'], '', x.Judul + ' ' + r.Judul).forEach(y => c.push('Teks ' + x['Kode teks'] + ': ' + y)); });
      const soal = milik(tl).map((x, n) => {
        const h = soalDariBaris(x, ['pg', 'pgk', 'kategori', 'jodoh', 'isian']), q = h.q, sk = x.Kompetensi.toUpperCase().split(/[\s:.–-]/)[0], w = 'Lembar Latihan baris ' + x._no + ': ';
        if (!stimulus[x['Kode teks']]) h.g.push('teks "' + x['Kode teks'] + '" tidak ada di lembar Teks.');
        if (!/^(T[1-4]|I[1-4]|E[1-3]|K[1-3])$/.test(sk)) h.g.push('kompetensi "' + x.Kompetensi + '" tidak dikenal.');
        const ul = langkah.find(l => rapi(l.nama) === rapi(x['Ulangi langkah'])) || (x['Ulangi langkah'] ? null : langkah[Math.min(1, langkah.length - 1)]);
        if (!ul) h.g.push('langkah "' + x['Ulangi langkah'] + '" tidak ada.');
        h.g.forEach(y => g.push(w + y)); if (!h.g.length) saranSoal(q).forEach(y => c.push('Soal ' + (n + 1) + ': ' + y));
        return Object.assign({ s: x['Kode teks'], a: sk[0], sk, r: ul ? ul.id : '' }, q);
      });
      if (soal.length < 5 || soal.length > 10) g.push('Latihan harus berisi 5–10 soal. Sekarang ada ' + soal.length + '.');
      langkah.push({ id: 'latihan', nama: 'Latihan', judul: 'Latihan ' + soal.length + ' soal', latihan: true, versi: Date.now(), stimulus, soal });
      const data = { id, judul: r.Judul, grup: /umum|keterampilan/i.test(r.Kelompok) ? 'umum' : 'teks', urutan: Number(r.Urutan) || (lama ? lama.urutan : 500), ringkasan: r.Ringkasan, langkah };
      let sama = false; if (!g.length && lama) { const a = barisMateri(lama), b = barisMateri(data); a.materi[3] = b.materi[3]; sama = JSON.stringify(a) === JSON.stringify(b); }
      return { no: r._no, data, galat: g, saran: c, sama, baru: !lama };
    }) };
  }

  // ======================= UNDUH: EKSPOR & TEMPLAT =======================
  const lembar = (nama, kolom, baris, lebar, pilihan) => ({ nama, kolom, baris, bungkus: true, lebar: kolom.map(k => lebar[k] || (/^(Pilihan|Alasan)/.test(k) ? 28 : 14)), pilihan });
  const LB = { 'Isi teks': 90, Pertanyaan: 48, 'Cara menemukan jawaban': 40, Judul: 32, Sumber: 30, 'Kolom 1': 50, 'Kolom 2': 50, 'Kolom 3': 40, 'Kolom 4': 30, Petunjuk: 36, 'Judul langkah': 26, 'Judul bagian': 26, Kunci: 22, 'Label kategori': 20, Ringkasan: 40, 'Jenis bagian': 16, Kelompok: 24, 'ID soal': 16 };
  const pil = (kolom, k, isi) => ({ kolom: kolom.indexOf(k), isi });
  const KOMP = Object.keys(window.SUBKOMPETENSI);
  const lSoal = b => lembar('Soal', K_SOAL, b, LB, [pil(K_SOAL, 'Bentuk', ['PG', 'PGK', 'Kategori']), pil(K_SOAL, 'Kompetensi', KOMP.filter(k => k[0] !== 'K'))]);
  const lTeks = b => lembar('Teks', K_TEKS, b, LB);
  const petunjuk = baris => lembar('Petunjuk', ['Bagian', 'Penjelasan'], baris, { Bagian: 28, Penjelasan: 110 });
  const P_KOMP = KOMP.map(k => [k, window.SUBKOMPETENSI[k]]);
  const P_BENTUK = [['PG', 'Satu kunci. Tulis satu huruf, misalnya: B'], ['PGK', 'Lebih dari satu kunci. Contoh: A, C'], ['Kategori', 'Pilihan A–E berisi pernyataan. Label kategori diisi: Benar | Salah. Kunci ditulis urut sesuai pernyataan: Benar | Salah | Benar']];
  const P_SOAL = [['Cara memakai', 'Isi lembar Teks dan Soal, simpan sebagai .xlsx, lalu unggah lewat menu Soal & Materi. Baris contoh boleh dihapus. Jangan mengubah nama lembar dan judul kolom.'], ['ID soal', 'Kosongkan untuk soal baru. Bila berisi ID dari hasil unduhan, soal itu diperbarui.'], ['Kode teks', 'Bebas, misalnya T1. Kode di lembar Soal harus sama dengan kode di lembar Teks. Satu teks sebaiknya dipakai untuk beberapa soal.'], ['Isi teks', 'Tekan Alt+Enter dua kali untuk paragraf baru, satu kali untuk baris puisi. Tabel: tulis | Hari | Jumlah | per baris.'], ['Alasan A–E', 'Mengapa pilihan itu benar atau salah. Siswa melihatnya setelah mengumpulkan jawaban.'], ['Kaidah TKA', 'Teks 200–250 kata, kalimat 5–9 kata. Pilihan sejenis dan panjangnya seimbang. Hindari "semua benar".']];
  const CONTOH_TEKS = 'Warga RT 05 menanam sayur di kebun kosong. Kebun itu dahulu penuh sampah. Kini tanahnya hijau dan rapi. Setiap Minggu, warga menyiram tanaman bersama.\n\nHasil panen dibagi kepada semua keluarga. Sebagian sayur dijual di pasar. Uangnya dipakai untuk membeli bibit baru.';
  const CONTOH_SOAL = [['', 'T1', 'PG', 'I1', 'Apa ide pokok paragraf pertama?', 'Warga mengubah lahan kosong menjadi kebun sayur', 'Warga menjual hasil kebun sayur di pasar', 'Warga membuang sampah di lahan yang kosong', 'Warga membeli bibit baru untuk kebun sayur', '', 'A', 'Seluruh kalimat pada paragraf pertama mendukung gagasan ini.', 'Penjualan hasil kebun dibahas pada paragraf kedua.', 'Sampah menggambarkan keadaan kebun pada masa lalu.', 'Bibit baru dibahas pada paragraf kedua.', '', 'Cari gagasan yang mencakup seluruh isi paragraf.', ''],
    ['', 'T1', 'PGK', 'T3', 'Untuk apa hasil panen kebun digunakan? Pilihlah semua jawaban yang benar!', 'Dibagi kepada semua keluarga', 'Diberikan kepada sekolah', 'Dijual sebagian di pasar', 'Disimpan untuk bibit', '', 'A, C', 'Informasi ini tertulis pada kalimat pertama paragraf kedua.', 'Teks tidak menyebutkan sekolah.', 'Informasi ini tertulis pada kalimat kedua paragraf kedua.', 'Bibit dibeli dengan uang hasil penjualan.', '', 'Baca kembali paragraf kedua.', ''],
    ['', 'T1', 'Kategori', 'T3', 'Tentukan Benar atau Salah untuk setiap pernyataan berikut!', 'Kebun itu dahulu penuh sampah.', 'Warga menyiram tanaman setiap hari.', 'Uang hasil penjualan dipakai untuk membeli bibit.', '', '', 'Benar | Salah | Benar', 'Tertulis pada kalimat kedua.', 'Warga menyiram tanaman bersama setiap Minggu.', 'Tertulis pada kalimat terakhir.', '', '', 'Cocokkan setiap pernyataan dengan teks.', 'Benar | Salah']];
  const P_BLOK = [['Teks', 'Kolom 1: isi. Pakai **tebal** dan *miring*.'], ['Daftar', 'Satu baris satu butir di Kolom 1.'], ['Perbandingan', 'Kolom 1 nama, 2 penjelasan, 3 contoh.'], ['Kartu', 'Kartu yang bisa dibuka. Kolom 1 nama, 2 penjelasan, 3 contoh.'], ['Pilah', 'Siswa memilih kelompok yang tepat. Kolom 1 contoh, 2 jawaban, 3 penjelasan, 4 daftar pilihan dipisah | (cukup di baris pertama).'], ['Lengkapi', 'Kolom 1 kalimat dengan tanda ___, 2 pilihan dipisah |, 3 jawaban, 4 penjelasan.'], ['Urutkan', 'Kolom 1 bagian dalam urutan yang benar (aplikasi mengacaknya). Kolom 2 pembahasan dan 3 petunjuk, cukup di baris pertama.'], ['Bagan', 'Bagan struktur. Kolom 1 keterangan, 2 nama bagian, 3 penjelasan, 4 contoh, 5 warna (umum, bagian, puncak, tutup).'], ['Bacaan', 'Teks yang dibedah. Kolom 1 nama bagian, 2 paragraf, 3 penjelasan, 4 warna. Sumber teks ditulis di kolom Petunjuk. Kata penting ditulis [[kata|kode]].'], ['Catatan bacaan', 'Penjelasan kata penting. Pakai nomor bagian yang sama dengan Bacaan. Kolom 1 kode, 2 judul, 3 penjelasan.']];
  const P_MATERI = [['Cara memakai', 'Isi lembar Materi, Isi, Teks, dan Latihan, simpan sebagai .xlsx, lalu unggah lewat menu Soal & Materi. Jangan mengubah nama lembar dan judul kolom.'], ['ID materi', 'Kode singkat, huruf dan angka saja, misalnya iklan. Bila sama dengan materi yang sudah ada, materi itu diperbarui.'], ['Langkah', 'Satu materi terdiri atas beberapa langkah, misalnya Mulai, Pengertian, Struktur. Langkah pertama memakai gambar sampul.'], ['Bagian', 'Nomor urut bagian di dalam langkah. Beberapa baris dengan nomor yang sama menjadi satu bagian.'], ['Latihan', '5–10 soal. Selain PG, PGK, dan Kategori, latihan boleh memakai Jodoh dan Isian.'], ['Jodoh', 'Setiap Pilihan berisi pasangan yang benar dengan pola: kiri = kanan. Kunci dikosongkan.'], ['Isian', 'Kunci berisi jawaban. Bila ada beberapa jawaban yang diterima, pisahkan dengan |. Alasan ditulis di Alasan A.'], ['Ulangi langkah', 'Nama langkah yang disarankan bila siswa salah menjawab.']];
  const bukuMateri = (list, tambahan) => {
    const b = list.map(barisMateri), gab = k => b.reduce((a, x) => a.concat(x[k]), []);
    return tambahan.concat([lembar('Materi', K_MATERI, b.map(x => x.materi), LB, [pil(K_MATERI, 'Kelompok', ['Jenis teks', 'Keterampilan berbahasa'])]), lembar('Isi', K_ISI, gab('isi'), LB, [pil(K_ISI, 'Jenis bagian', Object.values(NAMA_BLOK))]), lembar('Teks', K_BACAAN, gab('bacaan'), LB), lembar('Latihan', K_LATIHAN, gab('latihan'), LB, [pil(K_LATIHAN, 'Bentuk', Object.values(NAMA_BENTUK)), pil(K_LATIHAN, 'Kompetensi', KOMP)])]);
  };
  const pt = (judul, isi) => [[judul, '']].concat(isi);
  const UNDUH = {
    templatSoal: () => CK.ekspor.xlsx('Templat_Soal_CENDEKIA', [petunjuk(P_SOAL.concat(pt('BENTUK SOAL', P_BENTUK), pt('KOMPETENSI', P_KOMP.filter(k => k[0][0] !== 'K')))), lTeks([['T1', 'Kebun Warga RT 05', 'Berita', CONTOH_TEKS, 'Contoh. Hapus baris ini']]), lSoal(CONTOH_SOAL)]),
    templatMateri: () => CK.ekspor.xlsx('Templat_Materi_CENDEKIA', bukuMateri([Object.assign({}, CK.materiBawaan.find(m => m.id === 'bak'), { id: 'contoh', judul: 'Contoh: ganti dengan judul materimu', urutan: '' })], [petunjuk(P_MATERI.concat(pt('JENIS BAGIAN', P_BLOK), pt('BENTUK SOAL', P_BENTUK), pt('KOMPETENSI', P_KOMP)))])),
    /** soal: daftar soalSeragam, teks: { id: stimSeragam } */
    soal: (nama, soal, teks) => { const id = Array.from(new Set(soal.map(s => s.stimulus))); CK.ekspor.xlsx(nama, [lTeks(id.filter(i => teks[i]).map(i => barisTeks(teks[i]))), lSoal(soal.map(barisBank))]); },
    materi: (nama, list) => CK.ekspor.xlsx(nama, bukuMateri(list, []))
  };

  // ======================= LAYAR IMPOR =======================
  /** CK.bukaImpor('soal' | 'materi', { soal, teks }, setelahSelesai) */
  function bukaImpor(jenis, ada, selesai) {
    const adm = CK.peran() === 'ADMIN', nm = jenis === 'soal' ? 'soal' : 'materi';
    const m = CK.modal('Impor ' + nm + ' dari Excel', '<div id="im1"><p>Isi templat di komputer, simpan sebagai .xlsx, lalu unggah di sini. Isinya bisa diperiksa dulu sebelum disimpan.</p><button type="button" class="btn sek" id="imTemplat" style="margin:12px 0">' + ikon('unduh') + 'Unduh templat ' + nm + '</button><div class="jatuh" id="imJatuh"><label class="f" for="imBerkas">Pilih berkas .xlsx atau seret ke sini</label><input type="file" id="imBerkas" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></div></div><p class="galat" id="imGalat" role="alert"></p><div id="im2" aria-live="polite"></div>', { lebar: true, tanpaFokus: true });
    const q = s => m.el.querySelector(s);
    q('#imTemplat').onclick = () => (jenis === 'soal' ? UNDUH.templatSoal() : UNDUH.templatMateri());
    const j = q('#imJatuh');
    ['dragover', 'dragenter'].forEach(x => j.addEventListener(x, ev => { ev.preventDefault(); j.classList.add('on'); }));
    ['dragleave', 'drop'].forEach(x => j.addEventListener(x, () => j.classList.remove('on')));
    j.addEventListener('drop', ev => { ev.preventDefault(); if (ev.dataTransfer.files[0]) baca(ev.dataTransfer.files[0]); });
    q('#imBerkas').onchange = ev => { if (ev.target.files[0]) baca(ev.target.files[0]); };
    async function baca(f) {
      q('#imGalat').textContent = ''; q('#im2').innerHTML = '<p>Membaca ' + e(f.name) + '…</p>';
      try {
        if (/\.xls$/i.test(f.name)) throw new Error('Format .xls lama tidak didukung. Simpan ulang sebagai .xlsx.');
        const buku = await bacaXlsx(f), adaMateri = Object.keys(buku).some(k => rapi(k) === 'materi');
        if (jenis === 'soal' && adaMateri) throw new Error('Ini berkas materi. Unggah lewat tab Materi.');
        if (jenis === 'materi' && !adaMateri) throw new Error('Ini bukan berkas materi. Lembar "Materi" tidak ditemukan.');
        tampil(f.name, jenis === 'soal' ? uraiSoal(buku, ada) : uraiMateri(buku));
      } catch (err) { q('#im2').innerHTML = ''; q('#imGalat').textContent = err.message; }
      q('#imBerkas').value = '';
    }
    const lencana = x => (x.galat.length ? '<span class="pil merah">Perlu diperbaiki</span>' : x.sama ? '<span class="pil abu">Tidak berubah</span>' : x.saran.length ? '<span class="pil oranye">Siap, ada saran</span>' : '<span class="pil hijau">Siap</span>');
    const daftar = (x, w) => (x.length ? '<ul class="lapor">' + x.map(t => '<li>' + e((w || '') + t) + '</li>').join('') + '</ul>' : '');
    function tampil(nama, h) {
      const semua = h.jenis === 'soal' ? h.teks.concat(h.soal) : h.materi, utama = h.jenis === 'soal' ? h.soal : h.materi;
      const siapUtama = utama.filter(x => !x.galat.length && !x.sama), siapTeks = h.jenis === 'soal' ? h.teks.filter(x => !x.galat.length && !x.sama) : [], salah = semua.filter(x => x.galat.length);
      const teksMilik = k => { const t = h.teks.find(x => x.s.id === k); return t ? t.s : ada.teks[k]; };
      const ringkas = '<b>' + e(nama) + '</b><p>' + (h.jenis === 'soal' ? h.soal.length + ' soal dan ' + h.teks.length + ' teks terbaca. ' : h.materi.length + ' materi terbaca. ') + siapUtama.length + ' ' + nm + ' siap disimpan' + (salah.length ? ', ' + salah.length + ' baris perlu diperbaiki' : '') + '.</p>';
      q('#im1').hidden = true;
      q('#im2').innerHTML = '<div class="' + (salah.length ? 'catat-merah' : 'daftar-item') + '" style="display:block;margin-bottom:14px">' + ringkas + (salah.length ? '<p class="kecil" style="margin-top:6px">Baris yang bermasalah tidak ikut disimpan. Perbaiki di Excel, lalu unggah lagi.</p>' : '') + '</div><div class="imp-daftar">' +
        (h.jenis === 'soal' ? h.teks.map((x, i) => '<details data-t="' + i + '"><summary>' + lencana(x) + ' Teks ' + e(x.s.id) + ': ' + e(x.s.judul) + '</summary><div>' + daftar(x.galat, 'Lembar Teks baris ' + x.no + ': ') + daftar(x.saran, 'Saran: ') + '<div class="md" style="font-size:16px">' + CK.md(x.s.isi) + '</div></div></details>').join('') +
          h.soal.map((x, i) => '<details' + (x.galat.length ? ' open' : '') + '><summary>' + lencana(x) + ' Soal ' + (i + 1) + ': ' + e(x.q.t || '(tanpa pertanyaan)') + '</summary><div>' + daftar(x.galat, 'Lembar Soal baris ' + x.no + ': ') + daftar(x.saran, 'Saran: ') + (x.data ? CK.pratinjauKonten('Soal', Object.assign({ stimulus_id: '' }, x.data), { stimulus: teksMilik(x.teks) }) : '') + '</div></details>').join('')
          : h.materi.map((x, i) => '<details data-m="' + i + '"' + (x.galat.length ? ' open' : '') + '><summary>' + lencana(x) + ' ' + e(x.data.judul) + ' <span class="kecil">(' + e(x.data.id) + (x.baru ? ', materi baru' : ', memperbarui materi yang ada') + ')</span></summary><div>' + daftar(x.galat) + daftar(x.saran, 'Saran: ') + '<div class="isi-materi"></div></div></details>').join('')) +
        '</div><p class="galat" id="imSimpanGalat" role="alert"></p><div class="bar-lengket baris"><button type="button" class="btn sek" id="imUlang">Pilih berkas lain</button>' + (siapUtama.length || siapTeks.length ? '<button type="button" class="btn sek" data-mode="draf">Simpan sebagai draf</button><button type="button" class="btn" data-mode="' + (adm ? 'tayang' : 'ajukan') + '">' + (adm ? (jenis === 'soal' ? 'Simpan ke bank soal' : 'Simpan dan tayangkan') : 'Simpan dan ajukan') + '</button>' : '') + '</div>';
      m.el.querySelectorAll('[data-m]').forEach(d => d.addEventListener('toggle', () => { const w = d.querySelector('.isi-materi'), x = h.materi[+d.dataset.m]; if (d.open && !w.innerHTML && !x.galat.length) CK.pratinjauMateri(w, x.data); }));
      q('#imUlang').onclick = () => { q('#im1').hidden = false; q('#im2').innerHTML = ''; };
      m.el.querySelectorAll('[data-mode]').forEach(b => (b.onclick = () => simpan(b, h, siapTeks, siapUtama)));
    }
    /** Kirim bertahap; teks selalu berangkat bersama soal yang memakainya. */
    function bagi(h, teks, utama) {
      if (h.jenis === 'materi') { const out = []; for (let i = 0; i < utama.length; i += 3) out.push({ materi: utama.slice(i, i + 3).map(x => Object.assign({ materi_id: x.data.id }, x.data)) }); return out; }
      const st = x => ({ kode: x.s.id, stimulus_id: ada.teks[x.s.id] ? x.s.id : '', judul: x.s.judul, jenis_teks: x.s.jenis, isi_md: x.s.isi, sumber: x.s.sumber }), sisa = teks.slice(), out = [];
      const grup = {}; utama.forEach(x => (grup[x.teks] = grup[x.teks] || []).push(x));
      let k = { stimulus: [], soal: [] };
      Object.keys(grup).forEach(id => {
        if (k.soal.length && k.soal.length + grup[id].length > 50) { out.push(k); k = { stimulus: [], soal: [] }; }
        const i = sisa.findIndex(x => x.s.id === id); if (i > -1) k.stimulus.push(st(sisa.splice(i, 1)[0]));
        grup[id].forEach(x => k.soal.push(x.data));
      });
      sisa.forEach(x => k.stimulus.push(st(x)));
      if (k.soal.length || k.stimulus.length) out.push(k);
      return out;
    }
    async function simpan(btn, h, teks, utama) {
      const tahap = bagi(h, teks, utama), galat = []; let ok = 0;
      m.el.querySelectorAll('.bar-lengket button').forEach(b => (b.disabled = true));
      const asli = btn.innerHTML;
      try {
        for (let i = 0; i < tahap.length; i++) {
          btn.textContent = 'Menyimpan ' + (i + 1) + ' dari ' + tahap.length + '…';
          const r = await CK.api('imporKonten', Object.assign({ mode: btn.dataset.mode, kirim_id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8) }, tahap[i]), { tenggat: 90000 });
          ok += r.tersimpan;
          ['materi', 'stimulus', 'soal'].forEach(k => r.hasil[k].forEach((x, n) => { if (!x.ok) { const d = tahap[i][k][n]; galat.push((d.judul || d.pertanyaan || '').slice(0, 60) + ': ' + x.pesan); } }));
        }
        selesai && selesai();
        if (!galat.length) { m.tutup(); return CK.toast(ok + ' konten disimpan' + (btn.dataset.mode === 'ajukan' ? ' dan diajukan ke admin.' : '.'), 'sukses'); }
        q('#im2').innerHTML = '<div class="catat-merah"><b>' + ok + ' konten disimpan, ' + galat.length + ' ditolak server.</b>' + daftar(galat) + '</div><button type="button" class="btn sek" data-tutup style="margin-top:14px">Tutup</button>';
      } catch (err) {
        q('#imSimpanGalat').textContent = err.message + (ok ? ' ' + ok + ' konten sudah tersimpan sebelum terputus.' : '');
        btn.innerHTML = asli; m.el.querySelectorAll('.bar-lengket button').forEach(b => (b.disabled = false));
        if (ok) selesai && selesai();
      }
    }
  }
  CK.bukaImpor = bukaImpor;
  /** Saran kaidah untuk editor satu per satu. */
  const saran = (ent, d) => {
    if (ent === 'Stimulus') return d.isi_md ? saranTeks(d.isi_md, d.jenis_teks, d.judul) : [];
    return d.pertanyaan && d.opsi.length ? saranSoal({ j: d.bentuk.toLowerCase(), t: d.pertanyaan, o: d.opsi.map(o => o.t), u: d.opsi.map(o => o.u) }) : [];
  };
  CK.berkas = { saran, teksStimulus: stimKeTeks, bacaXlsx, uraiSoal, uraiMateri, barisMateri, barisBank, stimSeragam, unduh: UNDUH };
})();
