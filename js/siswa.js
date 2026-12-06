/* CENDEKIA — siswa.js : beranda publik, masuk, dan seluruh halaman Tamu & Siswa resmi. */
(function () {
  'use strict';
  const { e, ikon, S } = CK;
  const SISWA = 'SISWA,TAMU';
  const SEMUA = 'SISWA,TAMU,GURU,ADMIN';

  // ---------- data lokal siswa ----------
  const kunciU = k => k + ':' + (CK.profil() ? CK.profil().id : '-');
  const dibaca = () => S.get(kunciU('dibaca'), {});
  const tandaiBaca = id => { const d = dibaca(); if (!d[id]) { d[id] = Date.now(); S.set(kunciU('dibaca'), d); } };
  const hasilLokal = () => S.get(kunciU('hasil'), []);
  const simpanHasil = h => { const a = hasilLokal().filter(x => x.id !== h.id); a.push(h); S.set(kunciU('hasil'), a.slice(-100)); };
  CK.hasilLokal = hasilLokal;

  function kemajuanTopik(tid) {
    const bag = (CK.data.ix.bagianTopik[tid] || []);
    const d = dibaca();
    const n = bag.filter(b => d[b.id]).length;
    return { n, total: bag.length, pct: bag.length ? Math.round(n / bag.length * 100) : 0 };
  }
  function judulPaket(pid) { const p = CK.data && CK.data.ix.paket[pid]; return p ? p.judul : pid; }

  // ---------- ilustrasi beranda (SVG asli, ringan) ----------
  const ILUS = '<svg class="hero-ilus" viewBox="0 0 420 220" aria-hidden="true"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#DCE4FF"/><stop offset="1" stop-color="#EEF3FF"/></linearGradient></defs><rect x="10" y="20" width="400" height="190" rx="24" fill="url(#lg)"/><rect x="60" y="60" width="130" height="100" rx="10" fill="#fff"/><path d="M75 82h100M75 98h86M75 114h96M75 130h70" stroke="#C7D2FE" stroke-width="6" stroke-linecap="round"/><rect x="225" y="52" width="140" height="116" rx="12" fill="#1E4FD8"/><path d="M247 78h96M247 96h70" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/><circle cx="260" cy="134" r="12" fill="#F59E0B"/><circle cx="295" cy="134" r="12" fill="#16A34A"/><circle cx="330" cy="134" r="12" fill="#7C3AED"/><path d="M190 170c40-30 70-30 110 0" stroke="#0F2A80" stroke-width="4" fill="none" stroke-dasharray="6 8"/><circle cx="48" cy="44" r="8" fill="#F59E0B"/><circle cx="386" cy="190" r="10" fill="#16A34A" opacity=".7"/></svg>';

  // ======================= LANDING =======================
  CK.rute('/', function () {
    if (CK.sesi) return CK.go(CK.beranda());
    document.title = 'CENDEKIA — Portal Literasi Bahasa Indonesia & TKA';
    CK.app().innerHTML = '<div class="landing"><header><div class="merek" style="padding:0"><div class="logo">' + CK.logo() + '</div><div><b>CENDEKIA</b><small>Portal Literasi Bahasa Indonesia &amp; TKA</small></div></div></header><main>' + ILUS +
      '<h1>Belajar Bahasa Indonesia per Jenis Teks</h1><p class="sub">Latihan membaca ala TKA untuk kelas 7, 8, dan 9.</p>' +
      '<div class="baris" style="justify-content:center"><span class="pil T">' + ikon('file') + 'Tekstual</span><span class="pil I">' + ikon('otak') + 'Inferensial</span><span class="pil E">' + ikon('spark') + 'Evaluasi &amp; Apresiasi</span></div>' +
      '<div class="pintu"><div class="kartu"><div class="kepala"><div class="ikon-kotak oranye">' + ikon('kompas') + '</div><div><h2>Belajar sebagai Tamu</h2><p class="redup">Latihan bebas, nilai tidak direkap</p></div></div><a class="btn garis-oranye penuh" href="#/masuk/tamu">Masuk sebagai Tamu ' + ikon('panah') + '</a></div>' +
      '<div class="kartu"><div class="kepala"><div class="ikon-kotak biru">' + ikon('idcard') + '</div><div><h2>Masuk Resmi</h2><p class="redup">Pakai NISN + PIN, nilai masuk rekap guru</p></div></div><a class="btn penuh" href="#/masuk/resmi">Masuk Resmi ' + ikon('panah') + '</a></div></div>' +
      '<a class="tautan-staf" href="#/masuk/staf">' + ikon('shield') + 'Masuk sebagai Guru / Admin</a></main><footer class="kaki" style="display:flex;justify-content:space-between"><span>CENDEKIA — Portal Literasi</span><span>Bahasa Indonesia &amp; TKA</span></footer></div>';
    CK.muatBoot().catch(() => {}); // panaskan konten di latar
  });

  function halamanMasuk(judul, sub, ikonNama, warna, formHtml, onSubmit) {
    document.title = judul + ' — CENDEKIA';
    CK.app().innerHTML = '<div class="landing"><header><a href="#/" class="baris" style="color:inherit">' + ikon('kiri') + '<span class="tebal">Kembali</span></a></header><main><div class="kartu form-masuk"><div class="kepala baris" style="margin-bottom:18px;flex-wrap:nowrap"><div class="ikon-kotak ' + warna + '">' + ikon(ikonNama) + '</div><div><h2>' + e(judul) + '</h2><p class="redup kecil">' + e(sub) + '</p></div></div><form id="fm" novalidate>' + formHtml + '<p class="galat" id="galat"></p></form></div></main></div>';
    const f = CK.$('#fm');
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      CK.$('#galat').textContent = '';
      const btn = f.querySelector('button[type=submit]');
      try { await CK.sibuk(btn, () => onSubmit(f)); } catch (err) { CK.$('#galat').textContent = err.message; }
    });
  }
  function selesaiMasuk(res) { CK.simpanSesi(res); CK.toast('Selamat datang, ' + (res.profil.peran === 'SISWA' || res.profil.peran === 'TAMU' ? res.profil.nama.split(' ')[0] : res.profil.nama) + '!', 'sukses'); CK.go(CK.beranda()); }

  CK.rute('/masuk/tamu', function () {
    if (CK.sesi && CK.peran() !== 'TAMU') return CK.go(CK.beranda());
    const lama = S.get('tamuData', {});
    halamanMasuk('Belajar sebagai Tamu', 'Latihan bebas. Nilai hanya tersimpan di perangkat ini.', 'kompas', 'oranye',
      '<div class="medan"><label class="f" for="nama">Nama panggilan</label><input class="input" id="nama" name="nama" maxlength="40" autocomplete="nickname" value="' + e(lama.nama || '') + '" placeholder="mis. Raka"></div>' +
      '<div class="medan"><label class="f" for="rb">Rombel</label><select class="input" id="rb" name="rb"><option value="">Memuat rombel…</option></select></div>' +
      '<button class="btn oranye penuh" type="submit" style="margin-top:18px">Mulai Belajar ' + ikon('panah') + '</button>',
      async f => {
        const nama = f.nama.value.trim(), rb = f.rb.value;
        if (nama.length < 2 || nama.length > 40) throw new Error('Nama harus 2–40 karakter.');
        if (!rb) throw new Error('Pilih rombel.');
        const res = await CK.api('loginTamu', { nama, rombel_id: rb, perangkat: navigator.userAgent.slice(0, 100) });
        S.set('tamuData', { nama, rb }); selesaiMasuk(res);
      });
    CK.muatBoot().then(d => {
      const sel = CK.$('#rb'); if (!sel) return;
      const grup = { 7: [], 8: [], 9: [] };
      d.rombel.forEach(r => (grup[r.jenjang] = grup[r.jenjang] || []).push(r));
      sel.innerHTML = '<option value="">Pilih rombel</option>' + Object.keys(grup).map(j => '<optgroup label="Kelas ' + j + '">' + grup[j].map(r => '<option value="' + e(r.id) + '"' + (r.id === lama.rb ? ' selected' : '') + '>' + e(r.nama) + '</option>').join('') + '</optgroup>').join('');
    }).catch(err => { CK.$('#galat').textContent = err.message; });
  });

  CK.rute('/masuk/resmi', function () {
    halamanMasuk('Masuk Resmi', 'Pakai NISN dan PIN dari wali kelas. Nilai masuk rekap guru.', 'idcard', 'biru',
      '<div class="medan"><label class="f" for="nisn">NISN (10 digit)</label><input class="input" id="nisn" name="nisn" inputmode="numeric" pattern="[0-9]*" maxlength="10" autocomplete="username" placeholder="0012345678"></div>' +
      '<div class="medan"><label class="f" for="pin">PIN (6 digit)</label><input class="input" id="pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="current-password" placeholder="••••••"></div>' +
      '<button class="btn penuh" type="submit" style="margin-top:18px">Masuk ' + ikon('panah') + '</button><p class="bantu" style="margin-top:12px">Lupa PIN? Minta wali kelas atau admin untuk mereset.</p>',
      async f => {
        const nisn = f.nisn.value.replace(/\D/g, ''), pin = f.pin.value.replace(/\D/g, '');
        if (nisn.length !== 10) throw new Error('NISN harus 10 digit.');
        if (pin.length !== 6) throw new Error('PIN harus 6 digit.');
        if (CK.sesi && CK.peran() === 'TAMU') { CK.tracker.flush(false); }
        selesaiMasuk(await CK.api('loginSiswa', { nisn, pin, perangkat: navigator.userAgent.slice(0, 100) }));
      });
    CK.muatBoot().catch(() => {});
  });

  CK.rute('/masuk/staf', function () {
    halamanMasuk('Masuk Guru / Admin', 'Gunakan email dan sandi yang diberikan admin.', 'shield', 'ungu',
      '<div class="medan"><label class="f" for="em">Email</label><input class="input" id="em" name="em" type="email" autocomplete="username" placeholder="nama@sekolah.sch.id"></div>' +
      '<div class="medan"><label class="f" for="sd">Sandi</label><input class="input" id="sd" name="sd" type="password" autocomplete="current-password"></div>' +
      '<button class="btn ungu penuh" type="submit" style="margin-top:18px">Masuk ' + ikon('panah') + '</button>',
      async f => {
        const email = f.em.value.trim(), sandi = f.sd.value;
        if (!email || !sandi) throw new Error('Email dan sandi wajib diisi.');
        selesaiMasuk(await CK.api('loginStaf', { email, sandi }));
      });
    CK.muatBoot().catch(() => {});
  });

  // ======================= BERANDA SISWA =======================
  function siapData(isi, fn) {
    if (CK.data) return fn();
    isi.innerHTML = '<div class="stack"><div class="kerangka" style="height:180px"></div><div class="grid g4"><div class="kerangka" style="height:140px"></div><div class="kerangka" style="height:140px"></div><div class="kerangka" style="height:140px"></div><div class="kerangka" style="height:140px"></div></div></div>';
    CK.muatBoot().then(fn).catch(CK.tampilGalat);
  }

  CK.rute('/beranda', function () {
    const p = CK.profil();
    const isi = CK.layout('Beranda', '#/beranda');
    siapData(isi, () => gambarBeranda(isi, p, null));
    if (p.peran === 'SISWA') CK.swr('beranda', 'beranda', {}, 60e3, d => gambarBeranda(isi, p, d));
  });

  function gabungHasil(server) {
    const lokal = hasilLokal();
    if (!server) return lokal.slice().sort((a, b) => String(a.w).localeCompare(String(b.w)));
    const ix = {}; lokal.forEach(h => (ix[h.id] = h));
    const out = server.map(h => Object.assign({ id: h.id, paket: h.p, w: h.w, skor: h.n, T: h.t, I: h.i, E: h.e, durasi: h.d, percobaan: h.k }, ix[h.id] ? { rinci: ix[h.id].rinci, judul: ix[h.id].judul, topik: ix[h.id].topik, jenis: ix[h.id].jenis } : {}));
    // hasil lokal yang belum tersinkron (mis. baru dikirim)
    lokal.forEach(h => { if (!out.some(x => x.id === h.id)) out.push(h); });
    return out.sort((a, b) => String(a.w).localeCompare(String(b.w)));
  }

  function gambarBeranda(isi, p, d) {
    if (!CK.data || !isi.isConnected) return;
    const hasil = gabungHasil(p.peran === 'SISWA' && d ? d.hasil : null);
    const resmi = d ? d.resmi : (S.get('swr:' + p.id + ':beranda', null) || { d: { resmi: [] } }).d.resmi || [];
    const terakhir = hasil[hasil.length - 1];
    const totalBag = CK.data.bagian.length, d0 = dibaca();
    const nBaca = CK.data.bagian.filter(b => d0[b.id]).length;
    const kemajuan = totalBag ? Math.round(nBaca / totalBag * 100) : 0;
    const topikSelesai = CK.data.topik.filter(t => { const k = kemajuanTopik(t.id); return k.total && k.n === k.total; }).length;
    const rata = CK.rata(hasil.map(h => h.skor));
    const rataI = CK.rata(hasil.map(h => h.I));
    const lanjut = lanjutBelajar();
    const menitHari = CK.menit(CK.tracker.hariIni());
    const tren = hasil.slice(-10).map(h => ({ x: CK.tglPendek(h.w), y: h.skor }));
    const asp = ['T', 'I', 'E'].map(k => ({ label: CK.ASPEK[k], nilai: CK.rata(hasil.map(h => h[k])), warna: CK.WARNA_ASPEK[k] }));
    const buka = resmi.filter(r => r.status !== 'Tutup');
    const pengumuman = String(CK.cfg('pengumuman') || '').split('\n').filter(Boolean);
    isi.innerHTML = '<div class="dua-kolom"><div class="stack">' +
      '<section class="banner"><div class="banner-isi"><div><p>Selamat datang kembali,</p><h1>' + e(p.nama) + ' 👋</h1><p>' + e(p.rombelNama || p.rombel) + (lanjut ? ' · Lanjutkan ' + e(lanjut.judul) : '') + '</p>' +
      '<a class="btn putih" style="margin-top:16px" href="' + (lanjut ? lanjut.href : '#/topik') + '">Lanjutkan Belajar ' + ikon('panah') + '</a></div>' +
      '<div class="mini"><div><span>Waktu aktif hari ini</span><b>' + menitHari + ' menit</b></div><div><span>Skor terakhir</span><b>' + (terakhir ? terakhir.skor : '–') + '</b></div></div></div></section>' +
      '<section class="grid g4">' +
      aksi('biru', 'book', 'Baca Materi', 'Materi per jenis teks', '#/topik', 'Mulai Baca', '') +
      aksi('hijau', 'pen', 'Latihan Soal', 'Uji pemahaman mandiri', '#/latihan', 'Latihan', 'hijau') +
      aksi('ungu', 'bar', 'Hasil Saya', 'Pantau nilai & progres', '#/riwayat', 'Lihat Hasil', 'ungu') +
      (p.peran === 'SISWA' ? aksi('oranye', 'clip', 'Asesmen Resmi', buka.length ? buka.length + ' asesmen tersedia' : 'Asesmen terjadwal', '#/resmi', 'Kerjakan', 'gelap') : aksi('oranye', 'idcard', 'Daftar Resmi', 'Masuk dengan NISN agar nilai direkap', '#/masuk/resmi', 'Masuk Resmi', 'gelap')) +
      '</section>' +
      '<section class="kartu"><div class="kartu-kepala"><h2>Ringkasan Belajar</h2>' + (p.peran === 'TAMU' ? '<span class="pil oranye">Tersimpan di perangkat</span>' : '') + '</div><div class="grid g4">' +
      stat('book', 'biru', topikSelesai + '/' + CK.data.topik.length, 'Topik selesai dibaca') +
      stat('piala', 'hijau', rata === null ? '–' : rata + '%', 'Rata-rata skor') +
      stat('otak', 'oranye', rataI === null ? '–' : rataI + '%', 'Skor inferensial') +
      stat('clock', 'merah', String(menitHari), 'Menit aktif hari ini') + '</div></section>' +
      '<section class="grid g2" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))"><div class="kartu"><div class="kartu-kepala"><h3>Tren Skor</h3>' + (terakhir ? '<span class="pil">' + terakhir.skor + '% · ' + CK.tglPendek(terakhir.w) + '</span>' : '') + '</div>' + CK.grafikGaris(tren, { maks: 100, satuan: '%', label: 'Tren skor' }) + '</div>' +
      '<div class="kartu"><div class="kartu-kepala"><h3>Skor per Aspek</h3></div>' + CK.grafikDonat(asp, rata === null ? '–' : rata + '%') + '</div></section></div>' +
      // kolom kanan
      '<aside class="stack"><section class="kartu"><div class="kartu-kepala"><h3>Profil ' + (p.peran === 'TAMU' ? 'Tamu' : 'Siswa') + '</h3>' + (p.peran === 'SISWA' ? '<button class="btn teks kecil" id="gantiPin">' + ikon('kunci') + 'Ganti PIN</button>' : '') + '</div><div class="baris" style="flex-wrap:nowrap"><div class="avatar" style="width:52px;height:52px;font-size:18px">' + e(CK.inisial(p.nama)) + '</div><div><b>' + e(p.nama) + '</b><div class="kecil">' + (p.peran === 'SISWA' ? 'NISN ' + e(String(p.id).slice(0, 2) + '••••••' + String(p.id).slice(-2)) : 'Tamu · belum terverifikasi') + '</div><div class="kecil tebal" style="color:var(--biru)">' + e(p.rombelNama || p.rombel) + '</div></div></div>' +
      '<div class="baris antara kecil" style="margin:16px 0 6px"><span>Kemajuan topik</span><b style="color:var(--biru)">' + kemajuan + '%</b></div><div class="bilah"><i style="width:' + kemajuan + '%"></i></div></section>' +
      (p.peran === 'SISWA' ? '<section class="kartu"><div class="kartu-kepala"><h3>Asesmen Mendatang</h3><a href="#/resmi" class="kecil tebal">Lihat semua</a></div>' + (resmi.length ? resmi.slice(0, 3).map(itemAsesmen).join('') : '<p class="kosong kecil">Belum ada asesmen resmi untuk rombelmu.</p>') + '</section>' : '') +
      '<section class="kartu"><div class="kartu-kepala"><h3>Pengumuman</h3></div>' + (pengumuman.length ? pengumuman.map(x => '<div class="daftar-item"><div class="ikon-kotak biru" style="width:40px;height:40px">' + ikon('lonceng') + '</div><p>' + e(x) + '</p></div>').join('') : '<p class="kosong kecil">Tidak ada pengumuman.</p>') + '</section></aside></div>';
    const gp = CK.$('#gantiPin'); if (gp) gp.onclick = bukaGantiPin;
  }
  function aksi(w, ik, judul, sub, href, label, btn) {
    return '<a class="aksi ' + w + '" href="' + href + '"><div class="ikon-kotak ' + w + '" style="background:#fff">' + ikon(ik) + '</div><h3>' + e(judul) + '</h3><p>' + e(sub) + '</p><span class="btn ' + btn + '">' + e(label) + ' ' + ikon('panah') + '</span></a>';
  }
  function stat(ik, w, angka, ket) { return '<div class="stat"><div class="ikon-kotak ' + w + '" style="width:40px;height:40px">' + ikon(ik) + '</div><div class="angka">' + e(angka) + '</div><div class="ket">' + e(ket) + '</div></div>'; }
  function itemAsesmen(r) {
    const t = r.buka ? new Date(r.buka) : null;
    const tutup = r.tutup ? new Date(r.tutup) : null;
    const pil = r.status === 'Buka' ? 'hijau' : r.status === 'Segera' ? 'oranye' : 'abu';
    const tg = r.status === 'Segera' && t ? t : tutup || t;
    return '<a class="daftar-item" href="#/resmi" style="color:inherit"><div class="tgl"><b>' + (tg ? tg.getDate() : '–') + '</b><span>' + (tg ? CK.bulanPendek(tg) : '') + '</span></div><div style="flex:1;min-width:0"><b style="display:block">' + e(r.judul) + '</b><span class="kecil">' + (r.status === 'Segera' ? 'Dibuka ' + CK.tglJam(r.buka) : tutup ? 'Ditutup ' + CK.tglJam(r.tutup) : r.jumlah + ' soal') + '</span></div><span class="pil ' + pil + '">' + e(r.status) + '</span></a>';
  }
  function lanjutBelajar() {
    const d = dibaca();
    for (const t of CK.data.topik) {
      const bag = CK.data.ix.bagianTopik[t.id] || [];
      const i = bag.findIndex(b => !d[b.id]);
      if (i > -1 && (i > 0 || bag.some(b => d[b.id]))) return { judul: t.judul, href: '#/materi/' + t.id + '/' + (i + 1) };
    }
    const t = CK.data.topik.find(t => kemajuanTopik(t.id).n === 0);
    return t ? { judul: t.judul, href: '#/materi/' + t.id + '/1' } : null;
  }
  function bukaGantiPin() {
    const m = CK.modal('Ganti PIN', '<form id="fp"><div class="medan"><label class="f">PIN lama</label><input class="input" name="lama" type="password" inputmode="numeric" maxlength="6"></div><div class="medan"><label class="f">PIN baru (6 digit)</label><input class="input" name="baru" type="password" inputmode="numeric" maxlength="6"></div><p class="galat" id="gp"></p><button class="btn penuh" type="submit">Simpan PIN</button></form>');
    m.el.querySelector('#fp').onsubmit = async ev => {
      ev.preventDefault();
      const f = ev.target;
      try { await CK.sibuk(f.querySelector('button'), () => CK.api('gantiPin', { lama: f.lama.value, baru: f.baru.value })); m.tutup(); CK.toast('PIN berhasil diganti.', 'sukses'); }
      catch (err) { m.el.querySelector('#gp').textContent = err.message; }
    };
  }

  // ======================= TOPIK =======================
  CK.rute('/topik', function () {
    const isi = CK.layout('Topik', '#/topik');
    siapData(isi, () => {
      let kelas = S.get('filterKelas', ''), kat = '', cari = '';
      const kategori = Array.from(new Set(CK.data.topik.map(t => t.kategori).filter(Boolean)));
      isi.innerHTML = '<div class="stack"><div class="baris"><div class="cari">' + ikon('search') + '<input class="input" id="cari" placeholder="Cari topik atau jenis teks…"></div></div>' +
        '<div class="chips" id="fKelas">' + ['', '7', '8', '9'].map(k => '<button class="chip" data-k="' + k + '">' + (k ? 'Kelas ' + k : 'Semua kelas') + '</button>').join('') + '</div>' +
        (kategori.length > 1 ? '<div class="chips" id="fKat"><button class="chip on" data-k="">Semua kategori</button>' + kategori.map(k => '<button class="chip" data-k="' + e(k) + '">' + e(k) + '</button>').join('') + '</div>' : '') +
        '<div class="grid" id="daftar" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))"></div></div>';
      const gambar = () => {
        CK.$$('#fKelas .chip').forEach(c => c.classList.toggle('on', c.dataset.k === kelas));
        CK.$$('#fKat .chip').forEach(c => c.classList.toggle('on', c.dataset.k === kat));
        const q = cari.toLowerCase();
        const list = CK.data.topik.filter(t => (!kelas || t.jenjang === kelas) && (!kat || t.kategori === kat) && (!q || (t.judul + ' ' + t.ringkasan + ' ' + t.kategori).toLowerCase().indexOf(q) > -1));
        CK.$('#daftar').innerHTML = list.length ? list.map(t => {
          const k = kemajuanTopik(t.id);
          const selesai = k.total && k.n === k.total;
          return '<a class="kartu kartu-topik" href="#/materi/' + e(t.id) + '/' + Math.min(k.n + 1, Math.max(k.total, 1)) + '" style="color:inherit"><div class="baris antara"><span class="pil">Saran kelas ' + e(t.jenjang) + '</span>' + (selesai ? '<span class="baca-tanda">' + ikon('checkc') + 'Sudah dibaca</span>' : k.n ? '<span class="pil oranye">Sedang dibaca</span>' : '') + '</div><h3>' + e(t.judul) + '</h3><p class="redup" style="flex:1">' + e(t.ringkasan) + '</p><div class="kecil">' + e(t.kategori) + ' · ' + k.total + ' bagian</div><div class="bilah"><i style="width:' + k.pct + '%"></i></div></a>';
        }).join('') : '<div class="kartu kosong">' + ikon('search') + '<p>Tidak ada topik yang cocok.</p></div>';
      };
      CK.$('#fKelas').onclick = ev => { const c = ev.target.closest('.chip'); if (!c) return; kelas = c.dataset.k; S.set('filterKelas', kelas); gambar(); };
      const fk = CK.$('#fKat'); if (fk) fk.onclick = ev => { const c = ev.target.closest('.chip'); if (!c) return; kat = c.dataset.k; gambar(); };
      CK.$('#cari').oninput = ev => { cari = ev.target.value; gambar(); };
      gambar();
    });
  }, { peran: SEMUA });

  // ======================= MATERI (mode baca fokus) =======================
  CK.rute('/materi/:topik/:n', function (prm) {
    const tampil = () => {
      const t = CK.data.ix.topik[prm.topik];
      if (!t) return CK.go('#/topik');
      const bag = CK.data.ix.bagianTopik[t.id] || [];
      const n = Math.min(Math.max(parseInt(prm.n, 10) || 1, 1), Math.max(bag.length, 1));
      const b = bag[n - 1];
      const kelasMode = S.get('layarKelas', false);
      const paketLatihan = CK.data.paket.filter(p => p.topik === t.id);
      CK.layoutFokus('<header class="baca-kepala"><div class="isi"><a class="ikon-btn" href="#/topik" aria-label="Kembali">' + ikon('kiri') + '</a><div class="judul"><b>' + e(t.judul) + '</b><span class="kecil">Bagian ' + n + ' dari ' + bag.length + '</span></div>' +
        '<button class="ikon-btn" id="btnKelas" title="Layar Kelas (huruf besar)" aria-label="Layar Kelas">' + ikon(kelasMode ? 'kecilkan' : 'besar') + '</button><button class="ikon-btn" data-saran aria-label="Kotak saran">' + ikon('msg') + '</button></div><div class="bilah" style="border-radius:0;height:4px"><i style="width:' + (bag.length ? n / bag.length * 100 : 0) + '%"></i></div></header>' +
        '<main class="baca" style="padding:18px 16px 0">' + (b ? '<article class="kartu" style="padding:22px 20px"><span class="pil">' + e(t.kategori) + '</span><h1 style="margin:10px 0 14px">' + e(b.judul) + '</h1><div class="md">' + CK.md(b.isi) + '</div>' + (b.gambar ? '<img loading="lazy" src="' + CK.gambarUrl(b.gambar) + '" alt="" style="border-radius:12px;margin-top:14px">' : '') + (b.kontributor ? '<div class="kontributor">' + ikon('user') + 'Kontributor: ' + e(b.kontributor) + '</div>' : '') + '</article>' : '<div class="kartu kosong">Materi topik ini belum tersedia.</div>') +
        '<nav class="nav-bagian">' + (n > 1 ? '<a class="btn sek" href="#/materi/' + t.id + '/' + (n - 1) + '">' + ikon('kiri') + 'Sebelumnya</a>' : '<a class="btn sek" href="#/topik">' + ikon('kiri') + 'Daftar topik</a>') +
        (n < bag.length ? '<a class="btn" id="lanjut" href="#/materi/' + t.id + '/' + (n + 1) + '">Lanjut ' + ikon('kanan') + '</a>' : paketLatihan.length ? '<a class="btn hijau" id="lanjut" href="#/kerjakan/' + paketLatihan[0].id + '">Coba Latihan ' + ikon('panah') + '</a>' : '<a class="btn" id="lanjut" href="#/topik">Selesai ' + ikon('check') + '</a>') + '</nav></main>');
      document.body.classList.toggle('layar-kelas', kelasMode);
      document.title = (b ? b.judul : t.judul) + ' — CENDEKIA';
      CK.$('#btnKelas').onclick = () => { S.set('layarKelas', !kelasMode); tampil(); };
      if (b) {
        CK.tracker.ganti({ topik: t.id, halaman: 'MATERI', bagian: b.id });
        if (CK.peran() === 'SISWA' || CK.peran() === 'TAMU') {
          const tm = setTimeout(() => tandaiBaca(b.id), 6000);
          CK.$('#lanjut').addEventListener('click', () => { clearTimeout(tm); tandaiBaca(b.id); });
        }
        const nx = bag[n]; if (nx && nx.gambar) { const im = new Image(); im.src = CK.gambarUrl(nx.gambar); } // prefetch
      }
    };
    if (CK.data) tampil(); else { CK.layoutFokus('<div class="baca" style="padding:20px"><div class="kerangka" style="height:320px"></div></div>'); CK.muatBoot().then(tampil).catch(CK.tampilGalat); }
  }, { peran: SEMUA });

  // ======================= LATIHAN =======================
  CK.rute('/latihan', function () {
    const isi = CK.layout('Latihan Soal', '#/latihan');
    siapData(isi, () => {
      const hasil = hasilLokal();
      const per = {};
      CK.data.paket.forEach(p => (per[p.topik] = per[p.topik] || []).push(p));
      const blok = CK.data.topik.filter(t => per[t.id]).map(t => '<section class="kartu"><div class="kartu-kepala"><div><h2>' + e(t.judul) + '</h2><span class="kecil">Saran kelas ' + e(t.jenjang) + ' · ' + e(t.kategori) + '</span></div><a class="btn teks kecil" href="#/materi/' + t.id + '/1">' + ikon('book') + 'Baca materi</a></div>' +
        per[t.id].map(p => {
          const hs = hasil.filter(h => h.paket === p.id);
          const terbaik = hs.length ? Math.max(...hs.map(h => h.skor)) : null;
          const asp = { T: 0, I: 0, E: 0 }; p.soal.forEach(id => { const s = CK.data.ix.soal[id]; if (s) asp[s.aspek]++; });
          return '<div class="daftar-item" style="background:var(--t-hijau)"><div class="ikon-kotak hijau" style="background:#fff">' + ikon('pen') + '</div><div style="flex:1;min-width:0"><b>' + e(p.judul) + '</b><div class="kecil">' + p.soal.length + ' soal · ' + Object.keys(asp).filter(k => asp[k]).map(k => k + ' ' + asp[k]).join(' · ') + (terbaik !== null ? ' · terbaik ' + terbaik + '%' : '') + '</div></div><a class="btn hijau kecil" href="#/kerjakan/' + e(p.id) + '">' + (hs.length ? 'Ulangi' : 'Mulai') + '</a></div>';
        }).join('') + '</section>').join('');
      isi.innerHTML = '<div class="stack">' + (blok || '<div class="kartu kosong">' + ikon('pen') + '<p>Belum ada paket latihan.</p></div>') + '</div>';
    });
  }, { peran: SEMUA });

  // ======================= ASESMEN RESMI =======================
  CK.rute('/resmi', function () {
    const isi = CK.layout('Asesmen Resmi', '#/resmi');
    isi.innerHTML = '<div class="kerangka" style="height:220px"></div>';
    CK.swr('beranda', 'beranda', {}, 30e3, d => {
      if (!isi.isConnected) return;
      isi.innerHTML = '<div class="stack"><div class="kartu" style="background:var(--t-biru)"><b>Asesmen Resmi</b><p class="kecil">Nilai tercatat dan masuk rekap guru. Kunci jawaban baru terlihat setelah dikumpulkan. Pastikan sinyal stabil; jawabanmu tetap tersimpan di perangkat bila sinyal putus.</p></div>' +
        (d.resmi.length ? d.resmi.map(r => {
          const sisa = Math.max(0, r.maks - (r.dipakai || 0));
          const bisa = r.status === 'Buka' && sisa > 0;
          return '<section class="kartu"><div class="baris antara" style="align-items:flex-start"><div><span class="pil ' + (r.status === 'Buka' ? 'hijau' : r.status === 'Segera' ? 'oranye' : 'abu') + '">' + e(r.status) + '</span><h2 style="margin-top:8px">' + e(r.judul) + '</h2><p class="kecil">' + r.jumlah + ' soal' + (r.durasi ? ' · ' + r.durasi + ' menit' : '') + ' · kesempatan ' + (r.dipakai || 0) + '/' + r.maks + '</p><p class="kecil">' + (r.buka ? 'Buka ' + CK.tglJam(r.buka) : '') + (r.tutup ? ' · Tutup ' + CK.tglJam(r.tutup) : '') + '</p></div>' +
            (bisa ? '<a class="btn" href="#/kerjakan/' + e(r.id) + '">Kerjakan ' + ikon('panah') + '</a>' : '<span class="btn sek" aria-disabled="true">' + (sisa ? (r.status === 'Segera' ? 'Belum dibuka' : 'Ditutup') : 'Kesempatan habis') + '</span>') + '</div></section>';
        }).join('') : '<div class="kartu kosong">' + ikon('clip') + '<p>Belum ada asesmen resmi untuk rombelmu.</p></div>') + '</div>';
    });
  }, { peran: 'SISWA' });

  // ======================= PENGERJAAN SOAL =======================
  CK.rute('/kerjakan/:paket', function (prm) {
    const mulai = () => {
      const p = CK.profil();
      const dk = 'draft:' + p.id + ':' + prm.paket;
      let dr = S.get(dk, null);
      const pk = CK.data.ix.paket[prm.paket];
      if (dr && dr.tiketExp && dr.tiketExp < Date.now()) { S.del(dk); dr = null; }
      if (dr) return jalankan(dr, dk);
      if (pk) { // latihan: mulai seketika tanpa menunggu server
        dr = { paket: pk.id, judul: pk.judul, jenis: 'CONTOH', topik: pk.topik, urutan: pk.soal.filter(id => CK.data.ix.soal[id]), jawaban: {}, ragu: {}, idx: 0, aktif: 0, mulai: Date.now() };
        S.set(dk, dr); return jalankan(dr, dk);
      }
      // resmi: konfirmasi lalu minta tiket ke server
      CK.layoutFokus('<div class="baca" style="padding:24px 16px"><div class="kartu"><h2>Mulai Asesmen Resmi?</h2><p class="redup" style="margin:8px 0 16px">Nilai akan tercatat dan masuk rekap guru. Waktu berjalan sejak kamu menekan Mulai.</p><div class="baris"><a class="btn sek" href="#/resmi">Batal</a><button class="btn" id="btnMulai">Mulai ' + ikon('panah') + '</button></div><p class="galat" id="gm"></p></div></div>');
      CK.$('#btnMulai').onclick = ev => CK.sibuk(ev.currentTarget, async () => {
        try {
          const r = await CK.api('mulaiPaket', { paket_id: prm.paket });
          const t0 = new Date(r.mulai).getTime();
          dr = { paket: prm.paket, judul: r.judul, jenis: r.jenis, topik: '', urutan: r.urutan, jawaban: {}, ragu: {}, idx: 0, aktif: 0, mulai: t0, tiket: r.tiket, durasi: r.durasi, tiketExp: t0 + ((r.durasi || 120) + 30) * 60e3 };
          S.set(dk, dr); jalankan(dr, dk);
        } catch (err) { CK.$('#gm').textContent = err.message; }
      }, 'Menyiapkan soal…');
    };
    if (CK.data) mulai(); else { CK.layoutFokus('<div class="kerja"><div class="kerangka" style="height:300px"></div></div>'); CK.muatBoot().then(mulai).catch(CK.tampilGalat); }
  }, { peran: SEMUA });

  function jalankan(dr, dk) {
    const ix = CK.data.ix;
    const soal = dr.urutan.map(id => ix.soal[id]).filter(Boolean);
    if (!soal.length) { CK.layoutFokus('<div class="baca" style="padding:24px"><div class="kartu kosong">Soal paket ini belum tersedia. <a href="#/latihan">Kembali</a></div></div>'); return; }
    const resmi = dr.jenis === 'RESMI';
    const ke = CK.renderKe();
    let terakhirInteraksi = Date.now();
    const simpan = () => S.set(dk, dr);
    CK.layoutFokus('<header class="baca-kepala"><div class="isi" style="max-width:1180px"><a class="ikon-btn" href="' + (resmi ? '#/resmi' : '#/latihan') + '" aria-label="Keluar">' + ikon('kiri') + '</a><div class="judul"><b>' + e(dr.judul) + '</b><span class="status-sinkron" id="sinkron">' + ikon('check') + 'Tersimpan di perangkat</span></div>' + (resmi && dr.durasi ? '<span class="timer" id="timer">' + ikon('clock') + '<span>--:--</span></span>' : '') + '</div></header><div class="kerja" id="kerja"></div>');
    const topikSoal = id => { const st = ix.stimulus[ix.soal[id].stimulus]; return st ? st.topik : dr.topik; };
    function gambar() {
      const i = dr.idx, s = soal[i];
      const st = ix.stimulus[s.stimulus];
      const jaw = String(dr.jawaban[s.id] || '');
      const pilihan = jaw ? jaw.split(',') : [];
      const pgk = s.bentuk === 'PGK';
      CK.tracker.ganti({ topik: st ? st.topik : dr.topik, halaman: 'SOAL', bagian: '' });
      CK.$('#kerja').innerHTML =
        '<section class="stimulus' + (S.get('stimLipat', false) ? ' lipat' : '') + '" id="stim"><div class="baris antara"><span class="pil">Teks Stimulus</span><button class="btn teks kecil btn-lipat" id="lipat">' + ikon(S.get('stimLipat', false) ? 'bawah' : 'atas') + (S.get('stimLipat', false) ? 'Buka teks' : 'Lipat teks') + '</button></div>' +
        (st ? '<h2 style="margin:10px 0 4px">' + e(st.judul) + '</h2>' + (st.sumber ? '<p class="kecil" style="font-style:italic;margin-bottom:10px">Sumber: ' + e(st.sumber) + '</p>' : '') + '<div class="md">' + CK.md(st.isi) + '</div>' : '<p class="redup">Tanpa stimulus.</p>') + '</section>' +
        '<section class="kartu"><div class="baris antara" style="border-bottom:1px solid var(--garis);padding-bottom:10px;margin-bottom:14px"><h3>Soal ' + (i + 1) + ' dari ' + soal.length + '</h3><span class="pil ' + s.aspek + '">' + e(CK.ASPEK[s.aspek]) + '</span></div>' +
        '<p style="font-size:16px;line-height:1.6;margin-bottom:14px">' + e(s.tanya) + '</p>' + (pgk ? '<p class="kecil" style="margin:-6px 0 12px">Pilih semua jawaban yang benar.</p>' : '') +
        '<div id="opsi">' + s.opsi.map(o => '<button class="opsi' + (pilihan.indexOf(o.k) > -1 ? ' pilih' : '') + '" data-k="' + o.k + '" aria-pressed="' + (pilihan.indexOf(o.k) > -1) + '"><span class="huruf">' + o.k + '</span><span>' + e(o.t) + '</span></button>').join('') + '</div>' +
        '<div style="border-top:1px solid var(--garis);margin-top:18px;padding-top:14px"><div class="baris antara" style="margin-bottom:10px"><span class="redup">Peta Nomor Soal</span><button class="btn sek kecil" id="ragu">' + ikon('flag') + (dr.ragu[s.id] ? 'Batal ragu' : 'Tandai ragu') + '</button></div><div class="peta">' +
        soal.map((x, j) => '<button data-j="' + j + '" class="' + (dr.jawaban[x.id] ? 'isi ' : '') + (j === i ? 'kini ' : '') + (dr.ragu[x.id] ? 'ragu' : '') + '" aria-label="Soal ' + (j + 1) + '">' + (j + 1) + '</button>').join('') + '</div></div>' +
        '<div class="baris" style="border-top:1px solid var(--garis);margin-top:16px;padding-top:16px"><button class="btn sek" id="prev"' + (i === 0 ? ' disabled' : '') + '>' + ikon('kiri') + 'Sebelumnya</button>' + (i < soal.length - 1 ? '<button class="btn" id="next">Berikutnya ' + ikon('kanan') + '</button>' : '') + '<span style="flex:1"></span><button class="btn hijau" id="kumpul">Kumpulkan</button></div></section>';
      CK.$('#opsi').onclick = ev => {
        const b = ev.target.closest('.opsi'); if (!b) return;
        const k = b.dataset.k;
        let arr = pgk ? pilihan.slice() : [];
        if (pgk) { const pos = arr.indexOf(k); if (pos > -1) arr.splice(pos, 1); else arr.push(k); } else arr = [k];
        dr.jawaban[s.id] = arr.sort().join(','); if (!dr.jawaban[s.id]) delete dr.jawaban[s.id];
        simpan(); gambar();
        if (!pgk && i < soal.length - 1 && S.get('autoLanjut', false)) setTimeout(() => { dr.idx++; simpan(); gambar(); }, 250);
      };
      CK.$('.peta').onclick = ev => { const b = ev.target.closest('[data-j]'); if (b) { dr.idx = +b.dataset.j; simpan(); gambar(); window.scrollTo({ top: 0 }); } };
      CK.$('#prev').onclick = () => { dr.idx--; simpan(); gambar(); };
      const nx = CK.$('#next'); if (nx) nx.onclick = () => { dr.idx++; simpan(); gambar(); if (innerWidth < 900) CK.$('#kerja .kartu').scrollIntoView({ behavior: 'smooth' }); };
      CK.$('#ragu').onclick = () => { dr.ragu[s.id] = !dr.ragu[s.id]; simpan(); gambar(); };
      CK.$('#lipat').onclick = () => { S.set('stimLipat', !S.get('stimLipat', false)); gambar(); };
      CK.$('#kumpul').onclick = () => kumpulkan(false);
    }
    // penghitung durasi aktif (hanya saat halaman terlihat & ada interaksi)
    const onAct = () => (terakhirInteraksi = Date.now());
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, onAct, { passive: true }));
    const idle = (Number(CK.cfg('idle_detik')) || 60) * 1000;
    const iv = setInterval(() => {
      if (CK.renderKe() !== ke) { clearInterval(iv); ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.removeEventListener(ev, onAct)); return; }
      if (document.visibilityState === 'visible' && Date.now() - terakhirInteraksi < idle) { dr.aktif++; if (dr.aktif % 5 === 0) simpan(); }
      perbaruiTimer();
    }, 1000);
    function perbaruiTimer() {
      if (!resmi || !dr.durasi) return;
      const sisa = Math.max(0, Math.round((dr.mulai + dr.durasi * 60e3 - Date.now()) / 1000));
      const tm = CK.$('#timer span'); if (tm) { tm.textContent = String(Math.floor(sisa / 60)).padStart(2, '0') + ':' + String(sisa % 60).padStart(2, '0'); CK.$('#timer').classList.toggle('kritis', sisa < 120); }
      if (sisa === 0 && !dr.dikumpul) { dr.dikumpul = true; CK.toast('Waktu habis. Jawaban dikumpulkan otomatis.'); kumpulkan(true); }
    }
    perbaruiTimer();

    async function kumpulkan(paksa) {
      const kosong = soal.filter(x => !dr.jawaban[x.id]).length;
      const ragu = soal.filter(x => dr.ragu[x.id]).length;
      if (!paksa) {
        const ok = await CK.konfirmasi('Kumpulkan jawaban?', (kosong ? kosong + ' soal belum dijawab. ' : 'Semua soal sudah dijawab. ') + (ragu ? ragu + ' soal ditandai ragu. ' : '') + (resmi ? 'Nilai akan tercatat.' : ''), 'Kumpulkan', 'hijau');
        if (!ok) return;
      }
      const btn = CK.$('#kumpul');
      const kirimData = { paket_id: dr.paket, tiket: dr.tiket, jawaban: dr.jawaban, durasi_aktif: dr.aktif };
      try {
        const r = await (btn ? CK.sibuk(btn, () => CK.api('kirimJawaban', kirimData), 'Menilai…') : CK.api('kirimJawaban', kirimData));
        clearInterval(iv);
        const id = r.hasil_id || ('L' + Date.now());
        const topik = dr.topik || topikSoal(soal[0].id);
        simpanHasil({ id, paket: dr.paket, judul: dr.judul, jenis: dr.jenis, topik, w: new Date().toISOString(), skor: r.skor, benar: r.benar, total: r.total, T: r.T, I: r.I, E: r.E, durasi: r.durasi, rinci: r.rinci, jawaban: dr.jawaban, pratinjau: !!r.pratinjau, percobaan: r.percobaan, maks: r.maks });
        S.del(dk);
        CK.basikan('beranda');
        CK.go('#/hasil/' + encodeURIComponent(id));
      } catch (err) {
        const s = CK.$('#sinkron');
        if (err.kode === 'JARINGAN') {
          if (s) { s.className = 'status-sinkron offline'; s.innerHTML = ikon('wifi') + 'Offline — jawaban aman di perangkat'; }
          CK.toast('Sinyal terputus. Jawaban tersimpan di perangkat — tekan Kumpulkan lagi saat online.', 'galat');
          if (paksa) window.addEventListener('online', () => kumpulkan(true), { once: true });
        } else CK.toast(err.message, 'galat');
      }
    }
    gambar();
  }

  // ======================= HASIL & PEMBAHASAN =======================
  CK.rute('/hasil/:id', function (prm) {
    const tampil = () => {
      const h = hasilLokal().find(x => x.id === prm.id);
      const isi = CK.layout('Hasil & Pembahasan', '#/riwayat');
      if (!h) { isi.innerHTML = '<div class="kartu kosong">' + ikon('file') + '<p>Rincian hasil ini hanya tersedia di perangkat tempat soal dikerjakan.</p><a class="btn sek" href="#/riwayat" style="margin-top:12px">Ke Riwayat</a></div>'; return; }
      CK.tracker.ganti({ topik: h.topik, halaman: 'HASIL', bagian: '' });
      const ix = CK.data.ix;
      const warna = h.skor >= 80 ? 'var(--hijau)' : h.skor >= 60 ? 'var(--oranye)' : 'var(--merah)';
      isi.innerHTML = '<div class="dua-kolom"><div class="stack">' +
        '<section class="kartu" style="text-align:center"><span class="pil ' + (h.jenis === 'RESMI' ? '' : 'hijau') + '">' + (h.pratinjau ? 'Pratinjau guru' : h.jenis === 'RESMI' ? 'Asesmen Resmi' + (h.percobaan ? ' · percobaan ' + h.percobaan + '/' + h.maks : '') : 'Latihan') + '</span><h2 style="margin:10px 0">' + e(h.judul) + '</h2><div class="skor-besar" style="color:' + warna + '">' + h.skor + '</div><p class="redup" style="margin-top:6px">' + h.benar + ' dari ' + h.total + ' soal benar · ' + CK.durasi(h.durasi) + ' aktif</p>' +
        '<div class="baris" style="justify-content:center;margin-top:16px"><a class="btn sek" href="' + CK.beranda() + '">' + ikon('home') + 'Beranda</a>' + (h.jenis !== 'RESMI' ? '<a class="btn hijau" href="#/kerjakan/' + e(h.paket) + '">' + ikon('segar') + 'Ulangi latihan</a>' : '') + '</div></section>' +
        '<section class="kartu"><h3 style="margin-bottom:14px">Skor per Aspek Literasi</h3>' + ['T', 'I', 'E'].map(k => '<div class="aspek-baris"><span class="kecil tebal">' + CK.ASPEK[k] + '</span><div class="bilah"><i style="width:' + (h[k] || 0) + '%;background:' + CK.WARNA_ASPEK[k] + '"></i></div><b class="kecil">' + CK.pct(h[k]) + '</b></div>').join('') + '</section>' +
        '<section class="kartu"><h3 style="margin-bottom:12px">Pembahasan</h3>' + (h.rinci || []).map((r, i) => {
          const s = ix.soal[r.id]; if (!s) return '';
          const jaw = String(r.jawab || '').split(','), kunci = String(r.kunci).split(',');
          const bg = r.rujukan && ix.bagian[r.rujukan];
          const nBag = bg ? (ix.bagianTopik[bg.topik] || []).findIndex(x => x.id === bg.id) + 1 : 0;
          return '<details class="kartu" style="box-shadow:none;border:1px solid var(--garis);margin-top:10px"' + (r.benar ? '' : ' open') + '><summary class="baris antara" style="cursor:pointer;list-style:none"><span class="baris"><span class="pil ' + (r.benar ? 'hijau' : 'merah') + '">' + ikon(r.benar ? 'check' : 'x') + (i + 1) + '</span><span class="pil ' + s.aspek + '">' + s.aspek + '</span></span>' + ikon('bawah') + '</summary><p style="margin:12px 0">' + e(s.tanya) + '</p>' +
            s.opsi.map(o => '<div class="opsi ' + (kunci.indexOf(o.k) > -1 ? 'benar' : jaw.indexOf(o.k) > -1 ? 'salah' : '') + '" style="cursor:default"><span class="huruf">' + o.k + '</span><span>' + e(o.t) + '</span></div>').join('') +
            (r.bahas ? '<div class="md" style="font-size:15px;margin-top:12px;background:var(--t-biru);padding:12px;border-radius:12px"><b>Pembahasan:</b> ' + e(r.bahas) + '</div>' : '') +
            (bg ? '<a class="btn teks kecil" style="margin-top:8px" href="#/materi/' + bg.topik + '/' + nBag + '">' + ikon('book') + 'Ulangi materi: ' + e(bg.judul) + '</a>' : '') + '</details>';
        }).join('') + '</section></div>' +
        '<aside class="stack"><section class="kartu"><h3 style="margin-bottom:8px">Saran belajar</h3>' + saranBelajar(h) + '</section></aside></div>';
    };
    if (CK.data) tampil(); else CK.muatBoot().then(tampil).catch(CK.tampilGalat);
  }, { peran: SEMUA });

  function saranBelajar(h) {
    const lemah = ['T', 'I', 'E'].filter(k => h[k] !== null && h[k] !== undefined).sort((a, b) => h[a] - h[b])[0];
    if (!lemah) return '<p class="redup">Kerjakan latihan untuk mendapat saran.</p>';
    const tips = { T: 'Baca ulang teks dengan teliti dan cari kata kunci yang sama dengan pertanyaan.', I: 'Latih menghubungkan dua informasi dalam teks. Uji setiap pilihan: apakah ada buktinya di teks?', E: 'Nilai kekuatan bukti dan pesan penulis. Tanyakan: mengapa penulis memilih kata atau data itu?' };
    return '<p><span class="pil ' + lemah + '">' + CK.ASPEK[lemah] + ' · ' + h[lemah] + '%</span></p><p class="redup" style="margin-top:10px">' + tips[lemah] + '</p>';
  }

  // ======================= RIWAYAT =======================
  CK.rute('/riwayat', function () {
    const p = CK.profil();
    const isi = CK.layout('Riwayat', '#/riwayat');
    let filter = '';
    const gambar = d => {
      if (!CK.data || !isi.isConnected) return;
      const semua = gabungHasil(p.peran === 'SISWA' && d ? d.hasil : null).slice().reverse();
      const list = semua.filter(h => !filter || (filter === 'RESMI' ? (h.jenis || (CK.data.ix.paket[h.paket] ? 'CONTOH' : 'RESMI')) === 'RESMI' : (h.jenis || (CK.data.ix.paket[h.paket] ? 'CONTOH' : 'RESMI')) !== 'RESMI'));
      isi.innerHTML = '<div class="stack">' + (p.peran === 'TAMU' ? '<div class="kartu" style="background:var(--t-oranye)"><b>Mode Tamu</b><p class="kecil">Riwayat hanya tersimpan di perangkat ini dan tidak masuk rekap resmi. <a href="#/masuk/resmi">Masuk Resmi</a> agar nilaimu tercatat.</p></div>' : '') +
        '<div class="tabs" id="tab"><button data-f="" class="' + (!filter ? 'on' : '') + '">Semua</button><button data-f="CONTOH" class="' + (filter === 'CONTOH' ? 'on' : '') + '">Latihan</button>' + (p.peran === 'SISWA' ? '<button data-f="RESMI" class="' + (filter === 'RESMI' ? 'on' : '') + '">Resmi</button>' : '') + '</div>' +
        '<div class="kartu">' + (list.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Paket</th><th>Tanggal</th><th class="angka">Skor</th><th class="angka">T</th><th class="angka">I</th><th class="angka">E</th><th class="angka">Waktu</th><th></th></tr></thead><tbody>' +
          list.map(h => '<tr><td class="utama-sel">' + e(h.judul || judulPaket(h.paket)) + '</td><td data-l="Tanggal">' + CK.tglJam(h.w) + '</td><td data-l="Skor" class="angka"><b>' + h.skor + '</b></td><td data-l="Tekstual" class="angka">' + CK.pct(h.T) + '</td><td data-l="Inferensial" class="angka">' + CK.pct(h.I) + '</td><td data-l="Evaluasi" class="angka">' + CK.pct(h.E) + '</td><td data-l="Waktu aktif" class="angka">' + CK.durasi(h.durasi) + '</td><td data-l="">' + (h.rinci ? '<a class="btn teks kecil" href="#/hasil/' + encodeURIComponent(h.id) + '">Pembahasan</a>' : '') + '</td></tr>').join('') +
          '</tbody></table></div>' : '<div class="kosong">' + ikon('history') + '<p>Belum ada riwayat. Yuk mulai latihan!</p><a class="btn hijau" href="#/latihan" style="margin-top:10px">Latihan</a></div>') + '</div></div>';
      CK.$('#tab').onclick = ev => { const b = ev.target.closest('button'); if (b) { filter = b.dataset.f; gambar(d); } };
    };
    siapData(isi, () => gambar(null));
    if (p.peran === 'SISWA') CK.swr('riwayat', 'riwayat', {}, 60e3, d => gambar(d));
  }, { peran: SISWA });

  // ======================= KOTAK SARAN =======================
  CK.bukaSaran = function () {
    const p = CK.profil();
    if (!p) return;
    const opsiTopik = CK.data ? CK.data.topik.map(t => '<option value="' + e(t.id) + '">' + e(t.judul) + '</option>').join('') : '';
    const m = CK.modal('Kotak Saran', '<form id="fs"><div class="grid g2"><div><label class="f">Kategori</label><select class="input" name="kat"><option>Materi</option><option>Soal</option><option>Tampilan</option><option>Lainnya</option></select></div><div><label class="f">Topik (opsional)</label><select class="input" name="topik"><option value="">—</option>' + opsiTopik + '</select></div></div>' +
      '<div class="medan" style="margin-top:12px"><label class="f">Isi saran</label><textarea class="input" name="isi" maxlength="500" placeholder="Tulis saran atau masukanmu…"></textarea><div class="baris antara bantu"><span>Pengirim: ' + e(p.peran === 'TAMU' ? p.nama + ' (tamu)' : p.nama) + '</span><span id="hit">0/500</span></div></div><p class="galat" id="gs"></p><button class="btn penuh" type="submit">' + ikon('msg') + 'Kirim Saran</button></form>');
    const f = m.el.querySelector('#fs');
    f.isi.oninput = () => (m.el.querySelector('#hit').textContent = f.isi.value.length + '/500');
    f.onsubmit = async ev => {
      ev.preventDefault();
      const isi = f.isi.value.trim();
      if (isi.length < 5) return (m.el.querySelector('#gs').textContent = 'Isi saran minimal 5 karakter.');
      const jam = S.get('saranJam', []).filter(t => Date.now() - t < 3600e3);
      if (jam.length >= 3) return (m.el.querySelector('#gs').textContent = 'Batas 3 saran per jam tercapai. Coba lagi nanti.');
      try {
        await CK.sibuk(f.querySelector('button[type=submit]'), () => CK.api('kirimSaran', { kategori: f.kat.value, topik_id: f.topik.value, isi, perangkat: CK.perangkat }));
        jam.push(Date.now()); S.set('saranJam', jam);
        m.tutup(); CK.toast('Terima kasih! Saranmu sudah terkirim.', 'sukses');
      } catch (err) { m.el.querySelector('#gs').textContent = err.message; }
    };
  };
})();
