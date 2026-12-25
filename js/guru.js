/* CENDEKIA — guru.js : dasbor, laporan resmi & tamu (terpisah), waktu eksplorasi,
 * detail siswa, soal dan materi (buat, impor, ekspor, ajukan), saran rombel. Admin juga memakai halaman ini. */
(function () {
  'use strict';
  const { e, ikon, S } = CK;
  const STAF = 'GURU,ADMIN';

  // ---------------- pemilih rombel ----------------
  function daftarRombel(cb) {
    return CK.swr('guruDasbor', 'guruDasbor', {}, 120e3, d => {
      CK.setLencana('saran', d.saranBaru || 0);
      cb(d.rombel || [], d);
    });
  }
  function rombelAktif(list) {
    let r = S.get('rombelPilih', '');
    if (!list.some(x => x.id === r)) r = list.length ? list[0].id : '';
    return r;
  }
  function pilihRombelHtml(list, aktif) {
    return '<select class="input" id="pilihRombel" style="min-width:150px;width:auto" aria-label="Pilih rombel">' + list.map(r => '<option value="' + e(r.id) + '"' + (r.id === aktif ? ' selected' : '') + '>' + e(r.nama) + '</option>').join('') + '</select>';
  }
  function pasangPilih(fn) { const s = CK.$('#pilihRombel'); if (s) s.onchange = () => { S.set('rombelPilih', s.value); fn(s.value); }; }
  function muatLap(rb, mode, render) {
    return CK.swr('lap:' + mode + ':' + rb, 'laporan', { rombel_id: rb, mode }, 120e3, render);
  }
  CK.muatLap = muatLap;

  // ---------------- perhitungan ----------------
  const awalMinggu = d => { const x = new Date(d); const h = (x.getDay() + 6) % 7; x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - h); return x; };
  const kunciTgl = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const paketIx = lap => { const m = {}; (lap.paket || []).forEach(p => (m[p.id] = p)); return m; };
  /** Hasil dicatat per materi (latihan, "M-<id>") atau per paket (simulasi). */
  const latihan = p => String(p).indexOf('M-') === 0;
  const namaKolom = (p, pk) => (latihan(p) ? CK.namaMateri(p.slice(2)) : (pk[p] || {}).judul || 'Simulasi ' + p);
  const urutKolom = (a, b) => latihan(a) - latihan(b) || urutMateri(a) - urutMateri(b);
  const urutMateri = p => CK.materi().findIndex(m => 'M-' + m.id === p);
  function trenMingguan(hasil, n) {
    const now = awalMinggu(new Date());
    const out = [];
    for (let i = (n || 8) - 1; i >= 0; i--) {
      const a = new Date(now); a.setDate(a.getDate() - i * 7);
      const b = new Date(a); b.setDate(b.getDate() + 7);
      const hs = hasil.filter(h => { const t = new Date(h.w); return t >= a && t < b; });
      out.push({ x: CK.tglPendek(a), y: CK.rata(hs.map(h => h.n)) });
    }
    return out;
  }
  function saringTanggal(arr, dari, sampai, ambil) {
    return arr.filter(x => { const t = ambil(x); return (!dari || t >= dari) && (!sampai || t <= sampai + 'T99'); });
  }
  function trenTeks(kini, lalu, satuan) {
    if (kini === null || lalu === null || lalu === undefined) return '<div class="tren sama">belum ada pembanding</div>';
    const d = Math.round((kini - lalu) * 10) / 10;
    return '<div class="tren ' + (d > 0 ? 'naik' : d < 0 ? 'turun' : 'sama') + '">' + (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + Math.abs(d) + (satuan || '') + ' vs minggu lalu</div>';
  }
  function kpi(ik, w, angka, ket, trenHtml) { return '<div class="kartu"><div class="kpi"><div class="ikon-kotak ' + w + '">' + ikon(ik) + '</div><div><div class="kecil">' + e(ket) + '</div><div class="angka">' + angka + '</div>' + (trenHtml || '') + '</div></div></div>'; }

  // ======================= DASBOR GURU =======================
  CK.rute('/g/dasbor', function () {
    const isi = CK.layout('Dasbor Guru', '#/g/dasbor');
    isi.innerHTML = '<div class="kerangka" style="height:260px"></div>';
    if (!CK.data) CK.muatBoot().catch(() => {});
    daftarRombel((list, d) => {
      if (!isi.isConnected) return;
      if (!list.length) { isi.innerHTML = '<div class="kartu kosong">' + ikon('users') + '<p>Anda belum ditugaskan ke rombel mana pun. Hubungi admin.</p></div>'; return; }
      const rb = rombelAktif(list);
      const gambar = lap => {
        if (!isi.isConnected || !lap || lap.rombel.id !== CK.$('#pilihRombel').value) return;
        const pk = paketIx(lap);
        const resmiH = lap.hasil;
        const now = Date.now(), w1 = awalMinggu(new Date()).getTime(), w0 = w1 - 7 * 864e5;
        const ini = resmiH.filter(h => new Date(h.w).getTime() >= w1), lalu = resmiH.filter(h => { const t = new Date(h.w).getTime(); return t >= w0 && t < w1; });
        const sudah = new Set(resmiH.map(h => h.s));
        const mnt = (a, b) => CK.menit(lap.aktivitas.filter(x => { const t = new Date(x[1]).getTime(); return t >= a && t < b; }).reduce((s, x) => s + x[4], 0));
        const paketResmi = (lap.paket || []).filter(p => (p.target || []).indexOf(lap.rombel.id) > -1);
        const pAkhir = paketResmi[paketResmi.length - 1];
        const belum = lap.siswa.filter(s => pAkhir ? !resmiH.some(h => h.s === s.id && h.p === pAkhir.id) : !sudah.has(s.id));
        const asp = ['T', 'I', 'E'].map(k => ({ label: CK.ASPEK[k], nilai: CK.rata(resmiH.map(h => h[k.toLowerCase()])), warna: CK.WARNA_ASPEK[k] }));
        CK.$('#dasborIsi').innerHTML =
          '<div class="grid g4">' + kpi('piala', 'biru', CK.pct(CK.rata(resmiH.map(h => h.n))), 'Rata-rata latihan dan simulasi', trenTeks(CK.rata(ini.map(h => h.n)), CK.rata(lalu.map(h => h.n)), ' poin')) +
          kpi('checkc', 'hijau', sudah.size + '/' + lap.siswa.length, 'Sudah mengerjakan', '<div class="tren sama">' + (lap.siswa.length ? Math.round(sudah.size / lap.siswa.length * 100) : 0) + '% siswa</div>') +
          kpi('clock', 'oranye', mnt(w1, now + 864e5) + '', 'Menit aktif minggu ini', trenTeks(mnt(w1, now + 864e5), mnt(w0, w1), ' mnt')) +
          kpi('msg', 'ungu', String(d.saranBaru || 0), 'Saran baru', '<a class="tren" href="#/g/saran">Lihat saran →</a>') + '</div>' +
          '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));margin-top:14px"><div class="kartu"><div class="kartu-kepala"><h3>Tren Skor per Minggu</h3><span class="pil">' + e(lap.rombel.nama) + '</span></div>' + CK.grafikGaris(trenMingguan(resmiH, 8), { maks: 100, label: 'Tren skor' }) + '</div>' +
          '<div class="kartu"><div class="kartu-kepala"><h3>Rata-rata per Aspek Literasi</h3></div>' + CK.grafikDonat(asp, CK.pct(CK.rata(resmiH.map(h => h.n)))) + '</div></div>' +
          '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>Belum Mengerjakan' + (pAkhir ? ': ' + e(pAkhir.judul) : '') + '</h3><span class="pil merah">' + belum.length + ' siswa</span></div>' +
          (belum.length ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px">' + belum.map(s => '<a class="daftar-item" style="color:inherit" href="#/g/siswa/' + e(lap.rombel.id) + '/' + e(s.id) + '"><div class="avatar">' + e(CK.inisial(s.nama)) + '</div><span>' + e(s.nama) + '</span></a>').join('') + '</div>' : '<p class="kosong">Semua siswa sudah mengerjakan.</p>') + '</div>' +
          '<p class="kecil" style="margin-top:10px">Data per ' + CK.tglJam(lap.dibuat) + ' · <a href="#/g/laporan">Buka laporan lengkap</a></p>';
      };
      isi.innerHTML = '<div class="baris antara" style="margin-bottom:14px"><div class="baris">' + pilihRombelHtml(list, rb) + '</div><a class="btn sek kecil" href="#/g/laporan">' + ikon('bar') + 'Laporan lengkap</a></div><div id="dasborIsi"><div class="kerangka" style="height:240px"></div></div>';
      pasangPilih(v => { CK.$('#dasborIsi').innerHTML = '<div class="kerangka" style="height:240px"></div>'; muatLap(v, 'RESMI', gambar); });
      muatLap(rb, 'RESMI', gambar);
    });
  }, { peran: STAF });

  // ======================= LAPORAN RESMI =======================
  CK.rute('/g/laporan', function () {
    const isi = CK.layout('Laporan Resmi', '#/g/laporan');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    if (!CK.data) CK.muatBoot().catch(() => {});
    daftarRombel(list => {
      if (!isi.isConnected) return;
      if (!list.length) { isi.innerHTML = '<div class="kartu kosong">Belum ada rombel yang diampu.</div>'; return; }
      const rb = rombelAktif(list);
      const f = S.get('filterLap', { materi: '', jenis: '', dari: '', sampai: '', aspek: '', status: '', q: '' });
      let lapKini = null, urut = { k: 'nama', arah: 1 };
      isi.innerHTML = '<div class="stack"><div class="kartu"><div class="saring">' +
        '<div><label class="f">Rombel</label>' + pilihRombelHtml(list, rb) + '</div>' +
        '<div><label class="f" for="fJenis">Jenis</label><select class="input" id="fJenis"><option value="">Latihan dan simulasi</option><option value="SIMULASI">Simulasi</option><option value="LATIHAN">Latihan materi</option></select></div>' +
        '<div><label class="f" for="fMateri">Materi</label><select class="input" id="fMateri"></select></div>' +
        '<div><label class="f">Status mengerjakan</label><select class="input" id="fStatus"><option value="">Semua siswa</option><option value="sudah">Sudah</option><option value="belum">Belum</option></select></div>' +
        '<div><label class="f">Dari tanggal</label><input class="input" type="date" id="fDari"></div><div><label class="f">Sampai</label><input class="input" type="date" id="fSampai"></div>' +
        '<div><label class="f">Fokus aspek</label><select class="input" id="fAspek"><option value="">Semua aspek</option><option value="T">Tekstual</option><option value="I">Inferensial</option><option value="E">Evaluasi &amp; Apresiasi</option></select></div>' +
        '<div><label class="f">Cari nama</label><input class="input" id="fCari" placeholder="Nama siswa…"></div></div></div>' +
        '<div id="lapIsi"><div class="kerangka" style="height:260px"></div></div></div>';
      const isiFilter = () => {
        CK.$('#fMateri').innerHTML = '<option value="">Semua materi</option>' + CK.materi().map(t => '<option value="' + e(t.id) + '">' + e(t.judul) + '</option>').join('');
        CK.$('#fMateri').value = f.materi || ''; CK.$('#fJenis').value = f.jenis; CK.$('#fStatus').value = f.status; CK.$('#fDari').value = f.dari; CK.$('#fSampai').value = f.sampai; CK.$('#fAspek').value = f.aspek; CK.$('#fCari').value = f.q;
      };
      isiFilter();
      if (!CK.data) CK.muatBoot().then(isiFilter).catch(() => {});
      const baca = () => { f.materi = CK.$('#fMateri').value; f.jenis = CK.$('#fJenis').value; f.status = CK.$('#fStatus').value; f.dari = CK.$('#fDari').value; f.sampai = CK.$('#fSampai').value; f.aspek = CK.$('#fAspek').value; f.q = CK.$('#fCari').value.trim().toLowerCase(); S.set('filterLap', Object.assign({}, f, { q: '' })); gambar(lapKini); };
      ['#fMateri', '#fJenis', '#fStatus', '#fDari', '#fSampai', '#fAspek'].forEach(s => (CK.$(s).onchange = baca));
      CK.$('#fCari').oninput = baca;

      function hitung(lap) {
        const pk = paketIx(lap);
        let hasil = lap.hasil.filter(h => (!f.materi || h.p === 'M-' + f.materi) && (!f.jenis || latihan(h.p) === (f.jenis === 'LATIHAN')));
        hasil = saringTanggal(hasil, f.dari, f.sampai, h => String(h.w));
        const akt = saringTanggal(lap.aktivitas, f.dari, f.sampai, a => a[1]).filter(a => !f.materi || a[2] === f.materi);
        const kolomList = Array.from(new Set(hasil.map(h => h.p))).sort(urutKolom);
        const baris = lap.siswa.map(s => {
          const hs = hasil.filter(h => h.s === s.id);
          const nilai = {};
          kolomList.forEach(t => { const x = hs.filter(h => h.p === t); nilai[t] = x.length ? Math.max(...x.map(h => h.n)) : null; });
          const as = akt.filter(a => a[0] === s.id);
          const terakhir = [].concat(hs.map(h => String(h.w).slice(0, 10)), as.map(a => a[1])).sort().pop() || '';
          return { id: s.id, nama: s.nama, nilai, rata: CK.rata(hs.map(h => h.n)), T: CK.rata(hs.map(h => h.t)), I: CK.rata(hs.map(h => h.i)), E: CK.rata(hs.map(h => h.e)), percobaan: hs.length, menit: CK.menit(as.reduce((x, a) => x + a[4], 0)), terakhir };
        }).filter(b => (!f.q || b.nama.toLowerCase().indexOf(f.q) > -1) && (!f.status || (f.status === 'sudah' ? b.percobaan > 0 : b.percobaan === 0)));
        return { hasil, akt, kolomList, baris, nk: t => namaKolom(t, pk) };
      }
      function gambar(lap) {
        lapKini = lap;
        if (!lap || !isi.isConnected || lap.rombel.id !== CK.$('#pilihRombel').value) return;
        const c = hitung(lap);
        const k = urut.k;
        c.baris.sort((a, b) => { const va = k === 'nama' ? a.nama : a[k] === null ? -1 : a[k], vb = k === 'nama' ? b.nama : b[k] === null ? -1 : b[k]; return (va > vb ? 1 : va < vb ? -1 : 0) * urut.arah; });
        const sudah = c.baris.filter(b => b.percobaan > 0).length;
        const tampilAspek = f.aspek ? [f.aspek] : ['T', 'I', 'E'];
        const asp = ['T', 'I', 'E'].map(a => ({ x: CK.ASPEK[a], y: CK.rata(c.hasil.map(h => h[a.toLowerCase()])) || 0 }));
        CK.$('#lapIsi').innerHTML = '<div class="grid g4">' + kpi('piala', 'biru', CK.pct(CK.rata(c.hasil.map(h => h.n))), 'Rata-rata skor') + kpi('checkc', 'hijau', sudah + '/' + c.baris.length, 'Sudah mengerjakan') + kpi('clock', 'oranye', CK.menit(c.akt.reduce((s, a) => s + a[4], 0)) + ' mnt', 'Total waktu aktif') + kpi('clip', 'ungu', String(c.hasil.length), 'Total percobaan') + '</div>' +
          '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));margin-top:14px"><div class="kartu"><h3 style="margin-bottom:12px">Rata-rata per Aspek Literasi</h3>' + CK.grafikBatang(asp, { horizontal: true, satuan: '%', warna: '#1E4FD8' }) + '</div><div class="kartu"><h3 style="margin-bottom:12px">Tren Skor per Minggu</h3>' + CK.grafikGaris(trenMingguan(c.hasil, 8), { maks: 100 }) + '</div></div>' +
          '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>Tabel Siswa · ' + e(lap.rombel.nama) + '</h3><div class="baris"><button class="btn sek kecil" id="xlsx">' + ikon('unduh') + 'Excel</button><button class="btn sek kecil" id="pdf">' + ikon('cetak') + 'PDF</button></div></div>' +
          (c.baris.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th data-k="nama">Nama</th>' + c.kolomList.map(t => '<th class="angka">' + e(c.nk(t)) + '</th>').join('') + tampilAspek.map(a => '<th class="angka" data-k="' + a + '">' + a + '</th>').join('') + '<th class="angka" data-k="rata">Rata²</th><th class="angka" data-k="percobaan">Percobaan</th><th class="angka" data-k="menit">Waktu aktif</th><th data-k="terakhir">Akses terakhir</th></tr></thead><tbody>' +
            c.baris.map(b => '<tr data-id="' + e(b.id) + '" style="cursor:pointer"><td class="utama-sel">' + e(b.nama) + '</td>' + c.kolomList.map(t => '<td data-l="' + e(c.nk(t)) + '" class="angka">' + (b.nilai[t] === null ? '–' : b.nilai[t]) + '</td>').join('') + tampilAspek.map(a => '<td data-l="' + CK.ASPEK[a] + '" class="angka">' + CK.pct(b[a]) + '</td>').join('') + '<td data-l="Rata-rata" class="angka"><b>' + CK.pct(b.rata) + '</b></td><td data-l="Percobaan" class="angka">' + b.percobaan + '</td><td data-l="Waktu aktif" class="angka">' + b.menit + ' mnt</td><td data-l="Akses terakhir">' + (b.terakhir ? CK.tgl(b.terakhir) : '–') + '</td></tr>').join('') +
            '</tbody></table></div>' : '<p class="kosong">Tidak ada siswa untuk filter ini.</p>') + '<p class="kecil" style="margin-top:10px">Data per ' + CK.tglJam(lap.dibuat) + '. Kolom materi dan paket menampilkan nilai tertinggi. Ketuk baris untuk detail siswa.</p></div>';
        CK.$$('#lapIsi th[data-k]').forEach(th => (th.onclick = () => { urut = { k: th.dataset.k, arah: urut.k === th.dataset.k ? -urut.arah : th.dataset.k === 'nama' ? 1 : -1 }; gambar(lapKini); }));
        CK.$$('#lapIsi tr[data-id]').forEach(tr => (tr.onclick = () => CK.go('#/g/siswa/' + lap.rombel.id + '/' + tr.dataset.id)));
        const kolom = ['Nama'].concat(c.kolomList.map(c.nk), tampilAspek.map(a => CK.ASPEK[a] + ' (%)'), ['Rata-rata (%)', 'Percobaan', 'Waktu aktif (menit)', 'Akses terakhir']);
        const data = c.baris.map(b => [b.nama].concat(c.kolomList.map(t => b.nilai[t]), tampilAspek.map(a => b[a]), [b.rata, b.percobaan, b.menit, b.terakhir]));
        const sub = 'Rombel ' + lap.rombel.nama + filterTeks(f);
        CK.$('#xlsx').onclick = () => CK.ekspor.xlsx('Laporan_Resmi_' + CK.ekspor.aman(lap.rombel.nama), [{ nama: 'Laporan Resmi', judul: 'Laporan Resmi — ' + lap.rombel.nama, sub, kolom, baris: data }, { nama: 'Ringkasan Aspek', kolom: ['Aspek', 'Rata-rata (%)'], baris: asp.map(a => [a.x, a.y]) }]);
        CK.$('#pdf').onclick = () => CK.ekspor.pdf({ judul: 'Laporan Resmi — ' + lap.rombel.nama, sub, kolom, baris: data, angkaKolom: kolom.map((_, i) => i).slice(1, -1), namaFile: 'Laporan_Resmi_' + CK.ekspor.aman(lap.rombel.nama) });
      }
      pasangPilih(v => { CK.$('#lapIsi').innerHTML = '<div class="kerangka" style="height:260px"></div>'; muatLap(v, 'RESMI', gambar); });
      muatLap(rb, 'RESMI', gambar);
    });
  }, { peran: STAF });

  function filterTeks(f) {
    const b = [];
    if (f.materi) b.push('materi ' + CK.namaMateri(f.materi));
    if (f.jenis) b.push(f.jenis === 'SIMULASI' ? 'simulasi' : 'latihan materi');
    if (f.dari || f.sampai) b.push((f.dari || '…') + ' s.d. ' + (f.sampai || '…'));
    if (f.status) b.push('status ' + f.status);
    return (b.length ? ' · Filter: ' + b.join(', ') : '') + ' · Dicetak ' + new Date().toLocaleString('id-ID');
  }

  // ======================= LAPORAN TAMU =======================
  CK.rute('/g/tamu', function () {
    const isi = CK.layout('Laporan Tamu', '#/g/tamu');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    daftarRombel(list => {
      if (!isi.isConnected || !list.length) return;
      const rb = rombelAktif(list);
      let q = '', dari = '', sampai = '';
      isi.innerHTML = '<div class="stack"><div class="kartu" style="background:var(--t-oranye)"><b>' + ikon('users') + ' Data tamu tidak terverifikasi</b><p class="kecil">Nama diisi sendiri oleh tamu dan rombel hanya klaim. Angka di halaman ini tidak pernah digabung ke laporan resmi.</p></div>' +
        '<div class="kartu"><div class="saring"><div><label class="f">Rombel klaim</label>' + pilihRombelHtml(list, rb) + '</div><div><label class="f">Dari</label><input class="input" type="date" id="tDari"></div><div><label class="f">Sampai</label><input class="input" type="date" id="tSampai"></div><div><label class="f">Cari nama</label><input class="input" id="tCari" placeholder="Nama tamu…"></div></div></div><div id="tamuIsi"><div class="kerangka" style="height:200px"></div></div></div>';
      let lapKini = null;
      const gambar = lap => {
        lapKini = lap;
        if (!lap || !isi.isConnected || lap.rombel.id !== CK.$('#pilihRombel').value) return;
        const hasil = saringTanggal(lap.hasil, dari, sampai, h => String(h.w));
        const akt = saringTanggal(lap.aktivitas, dari, sampai, a => a[1]);
        const nama = Array.from(new Set(hasil.map(h => h.nama).concat(akt.map(a => a[0].replace(/^T:/, '')))));
        const baris = nama.map(n => {
          const hs = hasil.filter(h => h.nama === n), as = akt.filter(a => a[0] === 'T:' + n);
          return { nama: n, jumlah: hs.length, rata: CK.rata(hs.map(h => h.n)), T: CK.rata(hs.map(h => h.t)), I: CK.rata(hs.map(h => h.i)), E: CK.rata(hs.map(h => h.e)), menit: CK.menit(as.reduce((s, a) => s + a[4], 0)), terakhir: [].concat(hs.map(h => String(h.w).slice(0, 10)), as.map(a => a[1])).sort().pop() || '' };
        }).filter(b => !q || b.nama.toLowerCase().indexOf(q) > -1).sort((a, b) => b.jumlah - a.jumlah || a.nama.localeCompare(b.nama));
        CK.$('#tamuIsi').innerHTML = '<div class="grid g4">' + kpi('users', 'oranye', String(baris.length), 'Nama tamu') + kpi('pen', 'hijau', String(hasil.length), 'Jumlah latihan') + kpi('piala', 'biru', CK.pct(CK.rata(hasil.map(h => h.n))), 'Rata-rata skor latihan') + kpi('clock', 'ungu', CK.menit(akt.reduce((s, a) => s + a[4], 0)) + ' mnt', 'Waktu aktif tamu') + '</div>' +
          '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>Tamu · rombel klaim ' + e(lap.rombel.nama) + ' <span class="pil oranye">Tidak terverifikasi</span></h3><div class="baris"><button class="btn sek kecil" id="xlsx">' + ikon('unduh') + 'Excel</button><button class="btn sek kecil" id="pdf">' + ikon('cetak') + 'PDF</button></div></div>' +
          (baris.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Nama (diisi tamu)</th><th class="angka">Latihan</th><th class="angka">Rata²</th><th class="angka">T</th><th class="angka">I</th><th class="angka">E</th><th class="angka">Waktu aktif</th><th>Terakhir</th></tr></thead><tbody>' +
            baris.map(b => '<tr><td class="utama-sel">' + e(b.nama) + '</td><td data-l="Latihan" class="angka">' + b.jumlah + '</td><td data-l="Rata-rata" class="angka"><b>' + CK.pct(b.rata) + '</b></td><td data-l="Tekstual" class="angka">' + CK.pct(b.T) + '</td><td data-l="Inferensial" class="angka">' + CK.pct(b.I) + '</td><td data-l="Evaluasi" class="angka">' + CK.pct(b.E) + '</td><td data-l="Waktu aktif" class="angka">' + b.menit + ' mnt</td><td data-l="Terakhir">' + (b.terakhir ? CK.tgl(b.terakhir) : '–') + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada tamu dari rombel ini.</p>') + '</div>';
        const kolom = ['Nama (tidak terverifikasi)', 'Jumlah latihan', 'Rata-rata (%)', 'Tekstual (%)', 'Inferensial (%)', 'Evaluasi (%)', 'Waktu aktif (menit)', 'Terakhir'];
        const data = baris.map(b => [b.nama, b.jumlah, b.rata, b.T, b.I, b.E, b.menit, b.terakhir]);
        const sub = 'Rombel klaim ' + lap.rombel.nama + ' · DATA TAMU TIDAK TERVERIFIKASI' + (dari || sampai ? ' · ' + (dari || '…') + ' s.d. ' + (sampai || '…') : '');
        CK.$('#xlsx').onclick = () => CK.ekspor.xlsx('Laporan_Tamu_' + CK.ekspor.aman(lap.rombel.nama), [{ nama: 'Laporan Tamu', judul: 'Laporan Tamu — ' + lap.rombel.nama, sub, kolom, baris: data }]);
        CK.$('#pdf').onclick = () => CK.ekspor.pdf({ judul: 'Laporan Tamu — ' + lap.rombel.nama, sub, kolom, baris: data, angkaKolom: [1, 2, 3, 4, 5, 6], namaFile: 'Laporan_Tamu_' + CK.ekspor.aman(lap.rombel.nama) });
      };
      CK.$('#tDari').onchange = ev => { dari = ev.target.value; gambar(lapKini); };
      CK.$('#tSampai').onchange = ev => { sampai = ev.target.value; gambar(lapKini); };
      CK.$('#tCari').oninput = ev => { q = ev.target.value.trim().toLowerCase(); gambar(lapKini); };
      pasangPilih(v => { CK.$('#tamuIsi').innerHTML = '<div class="kerangka" style="height:200px"></div>'; muatLap(v, 'TAMU', gambar); });
      muatLap(rb, 'TAMU', gambar);
    });
  }, { peran: STAF });

  // ======================= WAKTU EKSPLORASI =======================
  CK.rute('/g/eksplorasi', function () {
    const isi = CK.layout('Waktu Eksplorasi', '#/g/eksplorasi');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    if (!CK.data) CK.muatBoot().catch(() => {});
    daftarRombel(list => {
      if (!isi.isConnected || !list.length) return;
      const rb = rombelAktif(list);
      let mode = S.get('eksMode', 'RESMI'), hari = 14;
      isi.innerHTML = '<div class="stack"><div class="kartu"><div class="baris antara"><div class="baris">' + pilihRombelHtml(list, rb) + '<select class="input" id="eHari" style="width:auto"><option value="7">7 hari</option><option value="14" selected>14 hari</option><option value="30">30 hari</option><option value="90">90 hari</option></select></div><div class="tabs" id="eMode" style="min-width:220px"><button data-m="RESMI">Resmi</button><button data-m="TAMU">Tamu</button></div></div></div><div id="eksIsi"><div class="kerangka" style="height:240px"></div></div></div>';
      let lapKini = null;
      const gambar = lap => {
        lapKini = lap;
        CK.$$('#eMode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
        if (!lap || !isi.isConnected || lap.rombel.id !== CK.$('#pilihRombel').value || lap.mode !== mode) return;
        const batas = new Date(Date.now() - (hari - 1) * 864e5); const dari = kunciTgl(batas);
        const akt = lap.aktivitas.filter(a => a[1] >= dari);
        const hariList = []; for (let i = hari - 1; i >= 0; i--) hariList.push(kunciTgl(Date.now() - i * 864e5));
        const perHari = hariList.map(d => ({ x: CK.tglPendek(d), y: CK.menit(akt.filter(a => a[1] === d).reduce((s, a) => s + a[4], 0)) }));
        const perMateriMnt = {}, perMateriOrang = {};
        akt.forEach(a => { if (!a[2]) return; perMateriMnt[a[2]] = (perMateriMnt[a[2]] || 0) + a[4]; (perMateriOrang[a[2]] = perMateriOrang[a[2]] || new Set()).add(a[0] + a[1]); });
        const materiTop = Object.keys(perMateriOrang).map(t => ({ x: CK.namaMateri(t), y: perMateriOrang[t].size, m: CK.menit(perMateriMnt[t]) })).sort((a, b) => b.y - a.y).slice(0, 8);
        const orang = mode === 'RESMI' ? lap.siswa.map(s => ({ id: s.id, nama: s.nama })) : Array.from(new Set(akt.map(a => a[0]))).map(id => ({ id, nama: id.replace(/^T:/, '') }));
        const materiKol = Object.keys(perMateriMnt);
        const baris = orang.map(o => {
          const as = akt.filter(a => a[0] === o.id);
          const pt = {}; materiKol.forEach(t => (pt[t] = CK.menit(as.filter(a => a[2] === t).reduce((s, a) => s + a[4], 0))));
          return { id: o.id, nama: o.nama, total: CK.menit(as.reduce((s, a) => s + a[4], 0)), hari: new Set(as.map(a => a[1])).size, pt, rata: 0 };
        }).sort((a, b) => b.total - a.total);
        baris.forEach(b => (b.rata = b.hari ? Math.round(b.total / b.hari) : 0));
        CK.$('#eksIsi').innerHTML = (mode === 'TAMU' ? '<div class="kartu" style="background:var(--t-oranye);margin-bottom:14px"><span class="pil oranye">Tidak terverifikasi</span> <span class="kecil">Waktu eksplorasi tamu dicatat terpisah dari data resmi.</span></div>' : '') +
          '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))"><div class="kartu"><h3 style="margin-bottom:10px">Menit Aktif Harian · ' + e(lap.rombel.nama) + '</h3>' + CK.grafikBatang(perHari, { satuan: ' mnt', warna: mode === 'TAMU' ? '#F59E0B' : '#1E4FD8' }) + '</div>' +
          '<div class="kartu"><h3 style="margin-bottom:10px">Materi Paling Sering Dibuka</h3>' + CK.grafikBatang(materiTop.map(t => ({ x: t.x + ' (' + t.m + ' mnt)', y: t.y })), { horizontal: true, satuan: ' kunjungan', warna: '#16A34A' }) + '</div></div>' +
          '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>Per ' + (mode === 'RESMI' ? 'Siswa' : 'Tamu') + ' · ' + hari + ' hari terakhir</h3><div class="baris"><button class="btn sek kecil" id="xlsx">' + ikon('unduh') + 'Excel</button><button class="btn sek kecil" id="pdf">' + ikon('cetak') + 'PDF</button></div></div>' +
          (baris.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Nama</th><th class="angka">Total</th><th class="angka">Hari aktif</th><th class="angka">Rata²/hari</th>' + materiKol.map(t => '<th class="angka">' + e(CK.namaMateri(t)) + '</th>').join('') + '</tr></thead><tbody>' +
            baris.map(b => '<tr' + (mode === 'RESMI' ? ' data-id="' + e(b.id) + '" style="cursor:pointer"' : '') + '><td class="utama-sel">' + e(b.nama) + '</td><td data-l="Total" class="angka"><b>' + b.total + ' mnt</b></td><td data-l="Hari aktif" class="angka">' + b.hari + '</td><td data-l="Rata-rata/hari" class="angka">' + b.rata + ' mnt</td>' + materiKol.map(t => '<td data-l="' + e(CK.namaMateri(t)) + '" class="angka">' + b.pt[t] + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada aktivitas.</p>') + '</div>';
        CK.$$('#eksIsi tr[data-id]').forEach(tr => (tr.onclick = () => CK.go('#/g/siswa/' + lap.rombel.id + '/' + tr.dataset.id)));
        const kolom = ['Nama', 'Total (menit)', 'Hari aktif', 'Rata-rata/hari (menit)'].concat(materiKol.map(t => CK.namaMateri(t) + ' (menit)'));
        const data = baris.map(b => [b.nama, b.total, b.hari, b.rata].concat(materiKol.map(t => b.pt[t])));
        const judul = 'Waktu Eksplorasi ' + (mode === 'TAMU' ? 'Tamu' : 'Resmi') + ' — ' + lap.rombel.nama;
        const sub = hari + ' hari terakhir' + (mode === 'TAMU' ? ' · DATA TAMU TIDAK TERVERIFIKASI' : '');
        CK.$('#xlsx').onclick = () => CK.ekspor.xlsx('Eksplorasi_' + mode + '_' + CK.ekspor.aman(lap.rombel.nama), [{ nama: 'Per siswa', judul, sub, kolom, baris: data }, { nama: 'Harian', kolom: ['Tanggal', 'Menit aktif'], baris: hariList.map((d, i) => [d, perHari[i].y]) }, { nama: 'Materi', kolom: ['Materi', 'Kunjungan', 'Menit'], baris: materiTop.map(t => [t.x, t.y, t.m]) }]);
        CK.$('#pdf').onclick = () => CK.ekspor.pdf({ judul, sub, kolom, baris: data, angkaKolom: kolom.map((_, i) => i).slice(1), namaFile: 'Eksplorasi_' + mode + '_' + CK.ekspor.aman(lap.rombel.nama) });
      };
      const muat = () => { CK.$('#eksIsi').innerHTML = '<div class="kerangka" style="height:240px"></div>'; muatLap(CK.$('#pilihRombel').value, mode, gambar); };
      CK.$('#eMode').onclick = ev => { const b = ev.target.closest('button'); if (b) { mode = b.dataset.m; S.set('eksMode', mode); muat(); } };
      CK.$('#eHari').onchange = ev => { hari = +ev.target.value; gambar(lapKini); };
      pasangPilih(muat);
      muat();
    });
  }, { peran: STAF });

  // ======================= DETAIL SISWA =======================
  CK.rute('/g/siswa/:rb/:id', function (prm) {
    const isi = CK.layout('Detail Siswa', '#/g/laporan', { aksi: '<a class="btn sek kecil" href="#/g/laporan">' + ikon('kiri') + 'Laporan</a>' });
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    muatLap(prm.rb, 'RESMI', lap => {
      if (!isi.isConnected) return;
      const s = lap.siswa.find(x => x.id === prm.id);
      if (!s) { isi.innerHTML = '<div class="kartu kosong">Siswa tidak ditemukan.</div>'; return; }
      const pk = paketIx(lap);
      const hs = lap.hasil.filter(h => h.s === s.id).sort((a, b) => String(a.w).localeCompare(String(b.w)));
      const akt = lap.aktivitas.filter(a => a[0] === s.id);
      const hariList = []; for (let i = 29; i >= 0; i--) hariList.push(kunciTgl(Date.now() - i * 864e5));
      const harian = hariList.map(d => ({ x: CK.tglPendek(d), y: CK.menit(akt.filter(a => a[1] === d).reduce((t, a) => t + a[4], 0)) }));
      const multi = ['T', 'I', 'E'].map(k => '<div><div class="kecil tebal" style="color:' + CK.WARNA_ASPEK[k] + '">' + CK.ASPEK[k] + '</div>' + CK.grafikGaris(hs.map(h => ({ x: CK.tglPendek(h.w), y: h[k.toLowerCase()] })), { maks: 100, warna: CK.WARNA_ASPEK[k], tinggi: 140 }) + '</div>').join('');
      isi.innerHTML = '<div class="stack"><div class="kartu"><div class="baris"><div class="avatar" style="width:56px;height:56px;font-size:20px">' + e(CK.inisial(s.nama)) + '</div><div><h2>' + e(s.nama) + '</h2><div class="kecil">NISN ' + e(s.id) + ' · ' + e(lap.rombel.nama) + '</div></div></div>' +
        '<div class="grid g4" style="margin-top:14px">' + ['n', 't', 'i', 'e'].map((k, i) => '<div class="stat"><div class="ket">' + ['Rata-rata', 'Tekstual', 'Inferensial', 'Evaluasi'][i] + '</div><div class="angka">' + CK.pct(CK.rata(hs.map(h => h[k]))) + '</div></div>').join('') + '</div></div>' +
        '<div class="kartu"><h3 style="margin-bottom:10px">Perkembangan per Aspek</h3><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">' + multi + '</div></div>' +
        '<div class="kartu"><h3 style="margin-bottom:10px">Waktu Aktif Harian (30 hari)</h3>' + CK.grafikBatang(harian, { satuan: ' mnt' }) + '</div>' +
        '<div class="kartu"><div class="kartu-kepala"><h3>Riwayat Seluruh Percobaan</h3><button class="btn sek kecil" id="rinci">' + ikon('mata') + 'Rincian jawaban</button></div>' + (hs.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Materi / paket</th><th>Jenis</th><th class="angka">Ke-</th><th>Selesai</th><th class="angka">Skor</th><th class="angka">T</th><th class="angka">I</th><th class="angka">E</th><th class="angka">Durasi</th></tr></thead><tbody>' +
          hs.slice().reverse().map(h => { return '<tr><td class="utama-sel">' + e(namaKolom(h.p, pk)) + '</td><td data-l="Jenis">' + (!latihan(h.p) ? '<span class="pil">Simulasi</span>' : '<span class="pil hijau">Latihan</span>') + '</td><td data-l="Percobaan" class="angka">' + h.k + '</td><td data-l="Selesai">' + CK.tglJam(h.w) + '</td><td data-l="Skor" class="angka"><b>' + h.n + '</b></td><td data-l="T" class="angka">' + CK.pct(h.t) + '</td><td data-l="I" class="angka">' + CK.pct(h.i) + '</td><td data-l="E" class="angka">' + CK.pct(h.e) + '</td><td data-l="Durasi" class="angka">' + CK.durasi(h.d) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada percobaan.</p>') + '<div id="rinciIsi"></div></div></div>';
      CK.$('#rinci').onclick = ev => CK.sibuk(ev.currentTarget, async () => {
        const d = await CK.api('detailSiswa', { siswa_id: s.id });
        CK.$('#rinciIsi').innerHTML = d.percobaan.filter(p => !latihan(p.p)).reverse().map(p => '<div style="margin-top:14px"><b>' + e(namaKolom(p.p, pk)) + ' · percobaan ' + p.k + '</b> <span class="kecil">' + CK.tglJam(p.w) + '</span><div class="baris" style="margin-top:6px;gap:6px">' + p.rinci.map((r, i) => '<span class="pil ' + (r.benar ? 'hijau' : 'merah') + '" title="' + e(r.id) + ' · jawab ' + e(r.jawab || '–') + '">' + (i + 1) + ' ' + e(r.aspek) + ' ' + (r.benar ? 'benar' : 'salah') + '</span>').join('') + '</div></div>').join('') || '<p class="kosong">Rincian jawaban hanya ada untuk simulasi. Siswa ini belum mengerjakan simulasi.</p>';
      }, 'Memuat…');
    });
  }, { peran: STAF });

  // ======================= SARAN (GURU, baca saja) =======================
  CK.rute('/g/saran', function () {
    const isi = CK.layout('Saran dari Rombel Saya', '#/g/saran');
    isi.innerHTML = '<div class="kerangka" style="height:200px"></div>';
    let st = '';
    CK.swr('saranGuru', 'saranGuru', {}, 60e3, d => {
      if (!isi.isConnected) return;
      const gambar = () => {
        const list = d.saran.filter(s => !st || s.status === st);
        isi.innerHTML = '<div class="stack"><div class="tabs" id="tabS">' + ['', 'Baru', 'Dibaca', 'Ditindaklanjuti'].map(x => '<button data-s="' + x + '" class="' + (x === st ? 'on' : '') + '">' + (x || 'Semua') + '</button>').join('') + '</div>' +
          (list.length ? list.map(kartuSaran).join('') : '<div class="kartu kosong">' + ikon('inbox') + '<p>Belum ada saran.</p></div>') + '<p class="kecil">Saran ditindaklanjuti oleh admin. Guru dapat membaca saran dari rombel yang diampu.</p></div>';
        CK.$('#tabS').onclick = ev => { const b = ev.target.closest('button'); if (b) { st = b.dataset.s; gambar(); } };
      };
      gambar();
    });
  }, { peran: STAF });

  function kartuSaran(s) {
    const pil = s.status === 'Baru' ? 'merah' : s.status === 'Dibaca' ? 'oranye' : 'hijau';
    return '<div class="kartu"><div class="baris antara"><div class="baris"><span class="pil ' + pil + '">' + e(s.status) + '</span><span class="pil abu">' + e(s.kategori) + '</span>' + (s.materi ? '<span class="pil">' + e(CK.namaMateri(s.materi)) + '</span>' : '') + '</div><span class="kecil">' + CK.tglJam(s.waktu) + '</span></div><p style="margin:10px 0">' + e(s.isi) + '</p><div class="kecil">' + e(s.pengirim) + (s.rombel ? ' · ' + e(s.rombel) : '') + (s.mode === 'TAMU' ? ' · <span class="pil oranye">tamu</span>' : '') + '</div>' + (s.tanggapan ? '<div class="daftar-item" style="margin-top:10px"><b>Tanggapan admin:</b> ' + e(s.tanggapan) + '</div>' : '') + '</div>';
  }
  CK.kartuSaran = kartuSaran;

  // ======================= SOAL & MATERI =======================
  const ENT = { Materi: { label: 'Materi', kunci: 'materi_id' }, Soal: { label: 'Soal simulasi', kunci: 'soal_id' }, Stimulus: { label: 'Teks', kunci: 'stimulus_id' } };
  CK.ENT = ENT;
  const PIL = { Draft: ['Draf', 'abu'], 'Menunggu Persetujuan': ['Menunggu admin', 'oranye'], Tayang: ['Tayang', 'hijau'], 'Perlu Revisi': ['Perlu revisi', 'merah'], Arsip: ['Arsip', 'abu'] };
  const pilStatus = s => { const p = PIL[s] || [s, 'abu']; return '<span class="pil ' + p[1] + '">' + e(p[0]) + '</span>'; };
  CK.pilStatus = pilStatus;
  const urai = (v, d) => { try { return JSON.parse(v); } catch (x) { return d; } };
  /** Baris sheet Materi → objek materi yang dipakai penampil. */
  const materiDariBaris = r => ({ id: r.materi_id, judul: r.judul, grup: r.grup, urutan: +r.urutan, ringkasan: r.ringkasan, langkah: urai(r.isi_json, []).concat(urai(r.latihan_json, [])) });
  CK.materiDariBaris = materiDariBaris;
  const bisaUbah = r => r.status === 'Draft' || r.status === 'Perlu Revisi';
  const catatan = r => (r.status === 'Perlu Revisi' && r.catatan_admin ? '<div class="catat-merah" style="margin:8px 0"><b>Catatan admin:</b> ' + e(r.catatan_admin) + '</div>' : '');
  /** Versi terbaru tiap ID: draf atau ajuan didahulukan daripada yang sudah tayang. */
  const terbaru = (rows, k) => { const m = {}; rows.forEach(r => { const a = m[r[k]]; if (!a || +r.versi > +a.versi) m[r[k]] = r; }); return Object.values(m); };
  const kunciKe = (id, v) => id + '|' + v;

  CK.rute('/g/konten', function () {
    const isi = CK.layout('Soal & Materi', '#/g/konten');
    const adm = CK.peran() === 'ADMIN';
    let ent = S.get('entKonten', 'Soal'), st = '', q = '', D = null; if (!ENT[ent]) ent = 'Soal';
    const pilih = new Set();
    isi.innerHTML = '<div class="kerangka" style="height:240px"></div>';
    const muat = paksa => { if (paksa) CK.basikan('kontenSaya'); return Promise.all([CK.api('kontenSaya', {}), CK.data && !paksa ? null : CK.muatBoot()]).then(([d]) => { D = d; pilih.clear(); if (isi.isConnected) gambar(); }).catch(CK.tampilGalat); };
    const teksSemua = () => { const m = {}; D.ref.stimulus.forEach(s => (m[s.id] = CK.berkas.stimSeragam(s))); terbaru(D.konten.Stimulus, 'stimulus_id').forEach(s => (m[s.stimulus_id] = CK.berkas.stimSeragam(s))); return m; };
    const soalSemua = () => terbaru(D.konten.Soal, 'soal_id').map(CK.soalSeragam);

    function gambar() {
      const rows = terbaru(D.konten[ent], ENT[ent].kunci), jml = x => rows.filter(r => r.status === x).length;
      isi.innerHTML = '<div class="stack"><div class="tabs" id="tabE">' + Object.keys(ENT).map(k => '<button type="button" data-e="' + k + '" class="' + (k === ent ? 'on' : '') + '" aria-pressed="' + (k === ent) + '">' + ENT[k].label + '</button>').join('') + '</div>' +
        '<div class="kartu">' + { Materi: '<h2 style="font-size:18px">Materi untuk belajar</h2><p class="kecil" style="margin:4px 0 14px">Unduh satu materi, ubah di Excel, lalu unggah kembali. Untuk materi baru, mulai dari templat.</p>', Soal: '<h2 style="font-size:18px">Bank soal simulasi</h2><p class="kecil" style="margin:4px 0 14px">' + (adm ? 'Soal yang tayang dapat disusun menjadi paket 30 soal di menu Paket Simulasi.' : 'Ajukan soal di sini. Setelah disetujui, admin menyusunnya menjadi paket 30 soal.') + '</p>', Stimulus: '<h2 style="font-size:18px">Teks bacaan untuk soal simulasi</h2><p class="kecil" style="margin:4px 0 14px">Satu teks sebaiknya dipakai untuk beberapa soal. Teks ikut diajukan bersama soalnya.</p>' }[ent] +
        '<div class="baris">' + (ent !== 'Stimulus' ? '<button type="button" class="btn" id="impor">' + ikon('unggah') + 'Impor dari Excel</button><button type="button" class="btn sek" id="ekspor">' + ikon('unduh') + (ent === 'Materi' ? 'Unduh semua materi' : 'Ekspor ke Excel') + '</button><button type="button" class="btn sek" id="templat">' + ikon('file') + 'Unduh templat</button>' : '') + (ent !== 'Materi' ? '<a class="btn sek" href="#/g/konten/edit/' + ent + '/baru">' + ikon('plus') + (ent === 'Soal' ? 'Tulis soal' : 'Tulis teks') + '</a>' : '') + '</div></div>' +
        (ent === 'Materi' ? '<div id="daftarK"></div>' : '<div class="baris antara"><div class="cari" style="flex:1;min-width:200px">' + ikon('search') + '<input class="input" id="cariK" aria-label="Cari" placeholder="Cari ' + (ent === 'Soal' ? 'pertanyaan atau judul teks' : 'judul atau isi teks') + '" value="' + e(q) + '"></div><select class="input" id="stK" aria-label="Status" style="width:auto"><option value="">Semua status (' + rows.length + ')</option>' + ['Draft', 'Menunggu Persetujuan', 'Perlu Revisi', 'Tayang'].map(x => '<option value="' + x + '"' + (st === x ? ' selected' : '') + '>' + PIL[x][0] + ' (' + jml(x) + ')</option>').join('') + '</select></div><div id="daftarK"></div>') + '</div>';
      CK.$('#tabE').onclick = ev => { const b = ev.target.closest('button'); if (b) { ent = b.dataset.e; S.set('entKonten', ent); st = q = ''; pilih.clear(); gambar(); } };
      const ada = () => ({ soal: Object.fromEntries(soalSemua().map(s => [s.id, s])), teks: teksSemua() });
      if (CK.$('#impor')) {
        CK.$('#impor').onclick = () => CK.bukaImpor(ent === 'Materi' ? 'materi' : 'soal', ada(), () => muat(true));
        CK.$('#templat').onclick = () => (ent === 'Materi' ? CK.berkas.unduh.templatMateri() : CK.berkas.unduh.templatSoal());
        CK.$('#ekspor').onclick = () => {
          if (ent === 'Materi') return CK.berkas.unduh.materi('Semua_Materi_CENDEKIA', CK.materi());
          const l = saring().map(CK.soalSeragam); if (!l.length) return CK.toast('Belum ada soal untuk diekspor.', 'galat');
          CK.berkas.unduh.soal('Soal_CENDEKIA', l, teksSemua());
        };
      }
      if (ent !== 'Materi') {
        CK.$('#cariK').oninput = ev => { q = ev.target.value; daftar(); };
        CK.$('#stK').onchange = ev => { st = ev.target.value; pilih.clear(); daftar(); };
      }
      daftar();
    }

    function saring() {
      const t = teksSemua(), k = q.trim().toLowerCase();
      return terbaru(D.konten[ent], ENT[ent].kunci).filter(r => (!st || r.status === st) && (!k || (ent === 'Soal' ? r.pertanyaan + ' ' + ((t[r.stimulus_id] || {}).judul || '') : r.judul + ' ' + r.isi_md).toLowerCase().indexOf(k) > -1)).sort((a, b) => String(b.dibuat_pada).localeCompare(String(a.dibuat_pada)));
    }
    const siapa = r => (adm && r.kontributor ? ' · ' + e(r.kontributor) : '');
    const aksiBaris = (r, id) => (bisaUbah(r) ? '<button type="button" class="btn kecil" data-ajukan="' + e(id) + '" data-v="' + r.versi + '">' + ikon('unggah') + 'Ajukan</button><button type="button" class="btn teks kecil" style="color:var(--merah)" data-hapus="' + e(id) + '" data-v="' + r.versi + '">' + ikon('sampah') + 'Hapus</button>' : '') + (adm && r.status === 'Tayang' ? '<button type="button" class="btn teks kecil" data-arsip="' + e(id) + '" data-v="' + r.versi + '">Arsipkan</button>' : '');

    function daftar() {
      const w = CK.$('#daftarK');
      if (ent === 'Materi') w.innerHTML = daftarMateri();
      else {
        const list = saring(), draf = list.filter(bisaUbah);
        w.innerHTML = !list.length ? '<div class="kartu kosong">' + ikon('file') + '<p>' + (q || st ? 'Tidak ada yang cocok dengan pencarian ini.' : ent === 'Soal' ? 'Belum ada soal. Unduh templat, isi di Excel, lalu impor. Bisa juga menulis satu per satu.' : 'Belum ada teks. Teks dari berkas impor akan muncul di sini.') + '</p></div>' :
          (ent === 'Soal' ? daftarSoal(list) : '<div class="stack">' + list.map(r => '<section class="kartu"><div class="baris antara"><div class="baris">' + pilStatus(r.status) + '<span class="kecil">' + e(r.jenis_teks || 'Teks') + ' · ' + D.konten.Soal.filter(s => s.stimulus_id === r.stimulus_id).length + ' soal' + siapa(r) + '</span></div></div><h3 style="margin:8px 0">' + e(r.judul) + '</h3><p class="kecil">' + e(r.isi_md.slice(0, 160)) + '…</p>' + catatan(r) + '<div class="baris" style="margin-top:10px"><a class="btn sek kecil" href="#/g/konten/edit/Stimulus/' + encodeURIComponent(r.stimulus_id) + '">' + ikon('edit') + (r.status === 'Menunggu Persetujuan' ? 'Lihat' : 'Ubah') + '</a>' + aksiBaris(r, r.stimulus_id) + '</div></section>').join('') + '</div>') +
          (ent === 'Soal' && draf.length ? '<div class="bar-lengket baris antara"><button type="button" class="btn teks" id="semuaDraf">Pilih semua draf (' + draf.length + ')</button><button type="button" class="btn" id="ajukanPilih">' + ikon('unggah') + 'Ajukan <span id="nPilih">0</span> soal</button></div>' : '');
        if (CK.$('#semuaDraf')) {
          const segar = () => { CK.$('#nPilih').textContent = pilih.size; CK.$('#ajukanPilih').disabled = !pilih.size; };
          CK.$$('[data-cek]').forEach(c => (c.onchange = () => { c.checked ? pilih.add(c.dataset.cek) : pilih.delete(c.dataset.cek); segar(); }));
          CK.$('#semuaDraf').onclick = () => { draf.forEach(r => pilih.add(kunciKe(r.soal_id, r.versi))); CK.$$('[data-cek]').forEach(c => (c.checked = true)); segar(); };
          CK.$('#ajukanPilih').onclick = ev => jalan(ev.currentTarget, 'kontenAjukan', { entitas: 'Soal', items: Array.from(pilih).map(x => { const i = x.lastIndexOf('|'); return { id: x.slice(0, i), versi: +x.slice(i + 1) }; }) });
          segar();
        }
      }
      CK.$$('[data-ajukan]').forEach(b => (b.onclick = () => jalan(b, 'kontenAjukan', { entitas: ent, items: [{ id: b.dataset.ajukan, versi: +b.dataset.v }] })));
      CK.$$('[data-hapus]').forEach(b => (b.onclick = async () => { if (await CK.konfirmasi('Hapus draf?', 'Draf ini dihapus dan tidak bisa dikembalikan.', 'Hapus', 'merah')) jalan(b, 'kontenHapus', { entitas: ent, id: b.dataset.hapus, versi: +b.dataset.v }); }));
      CK.$$('[data-arsip]').forEach(b => (b.onclick = async () => { if (await CK.konfirmasi('Arsipkan?', ent === 'Materi' ? 'Materi ini berhenti tampil. Bila menggantikan materi bawaan, isi bawaan akan tampil lagi.' : 'Tidak bisa dipakai lagi untuk paket baru.', 'Arsipkan', 'merah')) jalan(b, 'moderasiPutus', { entitas: ent, aksi: 'ARSIPKAN', items: [{ id: b.dataset.arsip, versi: +b.dataset.v }] }); }));
      CK.$$('[data-tampil]').forEach(b => (b.onclick = () => jalan(b, 'materiTampil', { materi_id: b.dataset.tampil, tampil: b.dataset.ya === '1' })));
      CK.$$('[data-unduh]').forEach(b => (b.onclick = () => { const r = b.dataset.baris && D.konten.Materi.find(x => kunciKe(x.materi_id, x.versi) === b.dataset.baris), m = r ? materiDariBaris(r) : CK.cariMateri(b.dataset.unduh); CK.berkas.unduh.materi('Materi_' + CK.ekspor.aman(m.judul), [m]); }));
      CK.$$('[data-lihat]').forEach(b => (b.onclick = () => { const m = materiDariBaris(D.konten.Materi.find(x => kunciKe(x.materi_id, x.versi) === b.dataset.lihat)), md = CK.modal(m.judul, '<div id="lihatM"></div>', { lebar: true, tanpaFokus: true }); CK.pratinjauMateri(md.el.querySelector('#lihatM'), m); }));
    }
    function daftarSoal(list) {
      const t = teksSemua(), g = {}; list.forEach(r => (g[r.stimulus_id] = g[r.stimulus_id] || []).push(r));
      return '<div class="stack">' + Object.keys(g).map(id => '<section class="kartu"><h3>' + e((t[id] || { judul: 'Teks ' + id }).judul) + '</h3><p class="kecil" style="margin-bottom:6px">' + g[id].length + ' soal</p>' + g[id].map(r => {
        const kk = kunciKe(r.soal_id, r.versi);
        return '<div style="border-top:1px solid var(--garis);padding:12px 0"><div class="baris" style="align-items:flex-start;flex-wrap:nowrap">' + (bisaUbah(r) ? '<label style="padding:10px 6px 10px 0;cursor:pointer"><input type="checkbox" data-cek="' + e(kk) + '"' + (pilih.has(kk) ? ' checked' : '') + '><span class="sr">Pilih soal ini</span></label>' : '') + '<div style="flex:1;min-width:0"><div class="baris">' + pilStatus(r.status) + '<span class="kecil">' + e(CK.BENTUK[r.bentuk] || r.bentuk) + ' · ' + e(r.subkompetensi) + siapa(r) + '</span></div><p style="margin:6px 0">' + e(r.pertanyaan.slice(0, 200)) + '</p>' + catatan(r) + '<div class="baris"><a class="btn sek kecil" href="#/g/konten/edit/Soal/' + encodeURIComponent(r.soal_id) + '">' + ikon('edit') + (r.status === 'Menunggu Persetujuan' ? 'Lihat' : 'Ubah') + '</a>' + aksiBaris(r, r.soal_id) + '</div></div></div></div>';
      }).join('') + '</section>').join('') + '</div>';
    }
    function daftarMateri() {
      const punya = {}; terbaru(D.konten.Materi, 'materi_id').forEach(r => (punya[r.materi_id] = r));
      const semua = CK.materi().slice(), ada = new Set(semua.map(m => m.id));
      Object.values(punya).forEach(r => { if (!ada.has(r.materi_id)) semua.push(Object.assign(materiDariBaris(r), { belum: true })); });
      return ['teks', 'umum'].map(gr => { const l = semua.filter(m => m.grup === gr); return l.length ? '<section class="kartu" style="margin-top:14px"><h3>' + (gr === 'teks' ? 'Jenis teks' : 'Keterampilan berbahasa') + '</h3>' + l.map(m => {
        const r = punya[m.id], kk = r ? kunciKe(r.materi_id, r.versi) : '', beda = r && r.status !== 'Tayang';
        return '<div style="border-top:1px solid var(--garis);padding:12px 0;margin-top:10px"><div class="baris"><b>' + e(m.judul) + '</b>' + (m.sembunyi ? '<span class="pil abu">Disembunyikan</span>' : '') + (r ? pilStatus(r.status) : '') + '</div><p class="kecil" style="margin:2px 0 8px">' + (m.bawaan && !r ? 'Materi bawaan' : r ? 'Versi guru' + siapa(r) : 'Kontributor: ' + e(m.kontributor || '')) + ' · ' + m.langkah.length + ' langkah, ' + m.langkah.find(l2 => l2.latihan).soal.length + ' soal latihan · ID ' + e(m.id) + '</p>' + (r ? catatan(r) : '') +
          '<div class="baris">' + (m.belum ? '' : '<a class="btn sek kecil" href="#/materi/' + e(m.id) + '">' + ikon('mata') + 'Buka</a>') + (beda ? '<button type="button" class="btn sek kecil" data-lihat="' + e(kk) + '">' + ikon('mata') + 'Lihat ' + (r.status === 'Menunggu Persetujuan' ? 'ajuan' : 'draf') + '</button>' : '') + '<button type="button" class="btn sek kecil" data-unduh="' + e(m.id) + '" data-baris="' + e(beda ? kk : '') + '">' + ikon('unduh') + 'Unduh Excel</button>' + (r ? aksiBaris(r, m.id) : '') + (adm && !m.belum ? '<button type="button" class="btn teks kecil" data-tampil="' + e(m.id) + '" data-ya="' + (m.sembunyi ? 1 : 0) + '">' + (m.sembunyi ? 'Tampilkan ke siswa' : 'Sembunyikan') + '</button>' : '') + '</div></div>';
      }).join('') + '</section>' : ''; }).join('');
    }
    async function jalan(btn, aksi, data) {
      try { await CK.sibuk(btn, async () => { const r = await CK.api(aksi, data); CK.toast(r.pesan, 'sukses'); await muat(true); }); } catch (err) { CK.toast(err.message, 'galat'); }
    }
    muat();
  }, { peran: STAF });

  // ---------- menulis soal dan teks satu per satu ----------
  CK.rute('/g/konten/edit/:ent/:id', function (prm) {
    const ent = prm.ent, baru = prm.id === 'baru'; if (ent !== 'Soal' && ent !== 'Stimulus') return CK.go('#/g/konten');
    const adm = CK.peran() === 'ADMIN', nm = ent === 'Soal' ? 'soal' : 'teks', k = ENT[ent].kunci;
    const isi = CK.layout((baru ? 'Tulis ' : 'Ubah ') + nm, '#/g/konten', { aksi: '<a class="btn sek kecil" href="#/g/konten">' + ikon('kiri') + 'Kembali</a>' });
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    CK.api('kontenSaya', {}).then(d => {
      if (!isi.isConnected) return;
      const r = terbaru(d.konten[ent], k).find(x => x[k] === prm.id) || (ent === 'Stimulus' && d.ref.stimulus.filter(s => s.id === prm.id).map(s => ({ stimulus_id: s.id, judul: s.judul, jenis_teks: s.jenis, isi_md: s.isi, sumber: s.sumber, status: 'Tayang' }))[0]) || {};
      if (!baru && !r[k]) { isi.innerHTML = '<div class="kartu kosong">Konten tidak ditemukan. <a href="#/g/konten">Kembali</a></div>'; return; }
      const tutup = r.status === 'Menunggu Persetujuan', teks = {};
      d.ref.stimulus.forEach(s => (teks[s.id] = { judul: s.judul, isi: s.isi })); terbaru(d.konten.Stimulus, 'stimulus_id').forEach(s => (teks[s.stimulus_id] = { judul: s.judul, isi: s.isi_md }));
      const sel = (nama, opsi, nilai, kosong) => '<select class="input" id="f-' + nama + '" name="' + nama + '">' + (kosong ? '<option value="">' + kosong + '</option>' : '') + opsi.map(o => '<option value="' + e(o[0]) + '"' + (String(nilai) === String(o[0]) ? ' selected' : '') + '>' + e(o[1]) + '</option>').join('') + '</select>';
      const inp = (nama, nilai, ph) => '<input class="input" id="f-' + nama + '" name="' + nama + '" value="' + e(nilai || '') + '" placeholder="' + e(ph || '') + '">';
      const area = (nama, nilai, t) => '<textarea class="input" id="f-' + nama + '" name="' + nama + '" style="min-height:' + t + 'px">' + e(nilai || '') + '</textarea>';
      const med = (nama, label, html, bantu) => '<div class="medan"><label class="f" for="f-' + nama + '">' + label + '</label>' + html + (bantu ? '<div class="bantu">' + bantu + '</div>' : '') + '</div>';
      const q = CK.soalSeragam(r), kc = q.kunci.split(',');
      let O = q.opsi.length ? q.opsi.map((o, i) => ({ t: o.t, u: o.u, b: kc.indexOf(o.k) > -1, c: q.bentuk === 'KATEGORI' ? kc[i] : '' })) : [1, 2, 3, 4].map(() => ({ t: '', u: '', b: false, c: '' }));
      const form = ent === 'Stimulus' ? '<div class="grid g2">' + med('judul', 'Judul', inp('judul', r.judul)) + med('jenis_teks', 'Jenis teks', inp('jenis_teks', r.jenis_teks, 'mis. Berita')) + '</div>' + med('isi_md', 'Isi teks', area('isi_md', r.isi_md, 280), 'Kosongkan satu baris untuk paragraf baru. Tabel: tulis | Hari | Jumlah | per baris.') + med('sumber', 'Sumber', inp('sumber', r.sumber))
        : med('stimulus_id', 'Teks bacaan', sel('stimulus_id', Object.keys(teks).map(id => [id, teks[id].judul]), r.stimulus_id, 'Pilih teks'), Object.keys(teks).length ? '' : 'Belum ada teks. <a href="#/g/konten/edit/Stimulus/baru">Tulis teks dulu</a>.') +
          '<div class="grid g2">' + med('bentuk', 'Bentuk soal', sel('bentuk', Object.keys(CK.BENTUK).map(b => [b, CK.BENTUK[b]]), q.bentuk)) + med('subkompetensi', 'Kompetensi yang diuji', sel('subkompetensi', Object.keys(CK.SK).filter(x => x[0] !== 'K').map(x => [x, x + ' ' + CK.SK[x]]), r.subkompetensi, 'Pilih kompetensi')) + '</div>' +
          med('pertanyaan', 'Pertanyaan', area('pertanyaan', r.pertanyaan, 90)) + '<div id="labelKat">' + med('kategori', 'Label kategori', inp('kategori', q.kategori.length ? q.kategori.join(' | ') : 'Benar | Salah'), 'Pisahkan dengan tanda |. Contoh: Sesuai | Tidak sesuai') + '</div><fieldset style="border:0"><legend class="f" id="legOpsi"></legend><div id="opsiEdit"></div><button type="button" class="btn teks kecil" id="tambahOpsi">' + ikon('plus') + 'Tambah</button></fieldset>' + med('pembahasan', 'Cara menemukan jawaban', area('pembahasan', r.pembahasan, 90));
      isi.innerHTML = '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));align-items:start"><form class="kartu" id="fk">' + (r.status ? '<div class="baris" style="margin-bottom:12px">' + pilStatus(r.status) + '</div>' : '') + catatan(r) +
        (r.status === 'Tayang' && !adm ? '<div class="daftar-item" style="margin-bottom:12px">Perubahan menjadi ajuan baru. Yang lama tetap dipakai sampai admin menyetujui.</div>' : '') +
        '<fieldset ' + (tutup ? 'disabled' : '') + ' style="border:0;min-width:0">' + form + '</fieldset><div id="kaidah"></div><p class="galat" id="gk" role="alert"></p>' + (tutup ? '<p class="kecil">Sedang ditinjau admin, jadi belum bisa diubah.</p>' : '<div class="baris" style="margin-top:14px"><button class="btn sek" type="submit" value="draf">Simpan draf</button><button class="btn" type="submit" value="' + (adm ? 'tayang' : 'ajukan') + '">' + (adm ? (ent === 'Soal' ? 'Simpan ke bank soal' : 'Simpan dan tayangkan') : 'Simpan dan ajukan') + '</button></div>') + '</form>' +
        '<div class="kartu"><h3 style="margin-bottom:12px">Pratinjau</h3><div class="pratinjau" id="prev"></div></div></div>';
      const f = CK.$('#fk'), kat = () => f.kategori.value.split('|').map(x => x.trim()).filter(Boolean);
      function gambarOpsi() {
        const b = f.bentuk.value; CK.$('#labelKat').hidden = b !== 'KATEGORI';
        CK.$('#legOpsi').textContent = b === 'KATEGORI' ? 'Pernyataan dan kuncinya' : b === 'PGK' ? 'Pilihan jawaban (centang semua yang benar)' : 'Pilihan jawaban (tandai satu yang benar)';
        CK.$('#opsiEdit').innerHTML = O.map((o, i) => { const h = String.fromCharCode(65 + i); return '<div data-i="' + i + '" style="border:1px solid var(--garis);border-radius:12px;padding:10px;margin-bottom:10px"><div class="baris" style="flex-wrap:nowrap">' + (b === 'KATEGORI' ? '<b>' + (i + 1) + '</b>' : '<label class="cek" style="margin:0"><input type="' + (b === 'PG' ? 'radio' : 'checkbox') + '" name="_b" data-f="b"' + (o.b ? ' checked' : '') + '><b>' + h + '</b><span class="sr"> kunci</span></label>') + '<input class="input" data-f="t" aria-label="' + (b === 'KATEGORI' ? 'Pernyataan ' + (i + 1) : 'Pilihan ' + h) + '" value="' + e(o.t) + '"><button type="button" class="ikon-btn" data-buang aria-label="Hapus pilihan ini">' + ikon('x') + '</button></div>' +
          (b === 'KATEGORI' ? '<div class="kat-pilih" style="margin-top:8px">' + kat().map((x, c) => '<button type="button" data-c="' + (c + 1) + '" class="' + (o.c === String(c + 1) ? 'pilih' : '') + '" aria-pressed="' + (o.c === String(c + 1)) + '">' + e(x) + '</button>').join('') + '</div>' : '') + '<input class="input" data-f="u" style="margin-top:8px" aria-label="Alasan" placeholder="Mengapa benar atau salah?" value="' + e(o.u) + '"></div>'; }).join('');
        CK.$('#tambahOpsi').hidden = O.length >= 5;
      }
      const data = () => {
        const o = {}; Array.from(f.elements).forEach(el => { if (el.name && el.name[0] !== '_') o[el.name] = el.value; });
        if (ent === 'Soal') { const a = O.filter(x => x.t.trim()), h = i => String.fromCharCode(65 + i); o.opsi = a.map(x => ({ t: x.t, u: x.u })); o.kategori = o.bentuk === 'KATEGORI' ? kat() : ''; o.kunci = o.bentuk === 'KATEGORI' ? a.map(x => x.c || 0).join(',') : a.map((x, i) => (x.b ? h(i) : '')).filter(Boolean).join(','); }
        o[k] = baru ? '' : prm.id;
        return o;
      };
      const pratinjau = () => { const x = data(), s = CK.berkas.saran(ent, x); CK.$('#prev').innerHTML = CK.pratinjauKonten(ent, x, { stimulus: teks[x.stimulus_id] }); CK.$('#kaidah').innerHTML = s.length ? '<div class="catat-kuning" style="margin-top:12px"><b>Saran kaidah TKA</b><ul style="padding-left:18px" class="kecil">' + s.map(y => '<li>' + e(y) + '</li>').join('') + '</ul></div>' : ''; };
      if (ent === 'Soal') {
        gambarOpsi();
        f.bentuk.onchange = () => { if (f.bentuk.value === 'PG') { let ada = false; O.forEach(o => { if (ada) o.b = false; ada = ada || o.b; }); } gambarOpsi(); pratinjau(); };
        f.kategori.oninput = gambarOpsi;
        const box = CK.$('#opsiEdit'), di = ev => { const x = ev.target.closest('[data-i]'); return x ? +x.dataset.i : -1; };
        box.addEventListener('input', ev => { const i = di(ev), n = ev.target.dataset.f; if (n === 'b') { if (f.bentuk.value === 'PG') O.forEach(o => (o.b = false)); O[i].b = ev.target.checked; } else if (n) O[i][n] = ev.target.value; });
        box.addEventListener('click', ev => { const i = di(ev), c = ev.target.closest('[data-c]'); if (c) { O[i].c = c.dataset.c; gambarOpsi(); pratinjau(); CK.$('#opsiEdit [data-i="' + i + '"] [data-c="' + c.dataset.c + '"]').focus(); } else if (ev.target.closest('[data-buang]')) { O.splice(i, 1); gambarOpsi(); pratinjau(); } });
        CK.$('#tambahOpsi').onclick = () => { O.push({ t: '', u: '', b: false, c: '' }); gambarOpsi(); CK.$('#opsiEdit [data-i="' + (O.length - 1) + '"] [data-f="t"]').focus(); };
      }
      f.addEventListener('input', pratinjau);
      pratinjau();
      f.onsubmit = async ev => {
        ev.preventDefault(); CK.$('#gk').textContent = '';
        const btn = ev.submitter || f.querySelector('[type=submit]');
        try { await CK.sibuk(btn, async () => { const res = await CK.api('kontenSimpan', { entitas: ent, data: data(), mode: btn.value }); CK.basikan('kontenSaya'); CK.toast(res.pesan, 'sukses'); S.set('entKonten', ent); CK.go('#/g/konten'); }, 'Menyimpan…'); } catch (err) { CK.$('#gk').textContent = err.message; }
      };
    }).catch(CK.tampilGalat);
  }, { peran: STAF });

  /** Pratinjau soal dan teks beserta kuncinya (editor, impor, moderasi, paket). */
  CK.pratinjauKonten = function (ent, r, ctx) {
    ctx = ctx || {};
    if (ent === 'Stimulus') return '<div class="stimulus"><h2 style="margin-bottom:4px">' + e(r.judul || '') + '</h2>' + (r.sumber ? '<p class="kecil" style="font-style:italic">Sumber: ' + e(r.sumber) + '</p>' : '') + '<div class="md">' + CK.md(r.isi_md || '') + '</div></div>';
    const s = CK.soalSeragam(r), st = ctx.stimulus;
    return (st ? '<details class="stimulus" style="margin-bottom:12px"><summary class="tebal" style="cursor:pointer">Teks: ' + e(st.judul) + '</summary><div class="md" style="margin-top:8px">' + CK.md(st.isi || '') + '</div></details>' : '') +
      '<p class="kecil">' + e(CK.BENTUK[s.bentuk] || '') + (s.sk ? ' · ' + e(CK.ASPEK[s.sk[0]]) + ' · ' + e(s.sk) + ' ' + e(CK.SK[s.sk] || '') : '') + '</p><p style="font-size:16px;margin:8px 0 12px;white-space:pre-line">' + e(s.tanya || '(pertanyaan)') + '</p>' + CK.opsiTerbahas(s, '', s.kunci, s.opsi.map(o => o.u)) +
      (s.bahas ? '<p style="margin-top:12px;background:var(--t-biru);padding:12px;border-radius:12px"><b>Cara menemukannya:</b> ' + e(s.bahas) + '</p>' : '');
  };
})();
