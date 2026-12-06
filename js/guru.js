/* CENDEKIA — guru.js : dasbor, laporan resmi & tamu (terpisah), waktu eksplorasi,
 * detail siswa, konten saya (draf → ajuan), saran rombel. Admin juga memakai halaman ini. */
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
  const namaTopik = id => (CK.data && CK.data.ix.topik[id] ? CK.data.ix.topik[id].judul : id || '—');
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
        const paketResmi = (lap.paket || []).filter(p => p.jenis === 'RESMI' && (p.target || []).indexOf(rb) > -1);
        const pAkhir = paketResmi[paketResmi.length - 1];
        const belum = lap.siswa.filter(s => pAkhir ? !resmiH.some(h => h.s === s.id && h.p === pAkhir.id) : !sudah.has(s.id));
        const asp = ['T', 'I', 'E'].map(k => ({ label: CK.ASPEK[k], nilai: CK.rata(resmiH.map(h => h[k.toLowerCase()])), warna: CK.WARNA_ASPEK[k] }));
        CK.$('#dasborIsi').innerHTML =
          '<div class="grid g4">' + kpi('piala', 'biru', CK.pct(CK.rata(resmiH.map(h => h.n))), 'Rata-rata skor', trenTeks(CK.rata(ini.map(h => h.n)), CK.rata(lalu.map(h => h.n)), ' poin')) +
          kpi('checkc', 'hijau', sudah.size + '/' + lap.siswa.length, 'Sudah mengerjakan', '<div class="tren sama">' + (lap.siswa.length ? Math.round(sudah.size / lap.siswa.length * 100) : 0) + '% siswa</div>') +
          kpi('clock', 'oranye', mnt(w1, now + 864e5) + '', 'Menit aktif minggu ini', trenTeks(mnt(w1, now + 864e5), mnt(w0, w1), ' mnt')) +
          kpi('msg', 'ungu', String(d.saranBaru || 0), 'Saran baru', '<a class="tren" href="#/g/saran">Lihat saran →</a>') + '</div>' +
          '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));margin-top:14px"><div class="kartu"><div class="kartu-kepala"><h3>Tren Skor Resmi per Minggu</h3><span class="pil">' + e(lap.rombel.nama) + '</span></div>' + CK.grafikGaris(trenMingguan(resmiH, 8), { maks: 100, label: 'Tren skor' }) + '</div>' +
          '<div class="kartu"><div class="kartu-kepala"><h3>Rata-rata per Aspek Literasi</h3></div>' + CK.grafikDonat(asp, CK.pct(CK.rata(resmiH.map(h => h.n)))) + '</div></div>' +
          '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>Belum Mengerjakan' + (pAkhir ? ': ' + e(pAkhir.judul) : '') + '</h3><span class="pil merah">' + belum.length + ' siswa</span></div>' +
          (belum.length ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px">' + belum.map(s => '<a class="daftar-item" style="color:inherit" href="#/g/siswa/' + e(rb) + '/' + e(s.id) + '"><div class="avatar">' + e(CK.inisial(s.nama)) + '</div><span>' + e(s.nama) + '</span></a>').join('') + '</div>' : '<p class="kosong">Semua siswa sudah mengerjakan. 🎉</p>') + '</div>' +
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
      const f = S.get('filterLap', { topik: '', jenis: '', dari: '', sampai: '', aspek: '', status: '', q: '' });
      let lapKini = null, urut = { k: 'nama', arah: 1 };
      isi.innerHTML = '<div class="stack"><div class="kartu"><div class="saring">' +
        '<div><label class="f">Rombel</label>' + pilihRombelHtml(list, rb) + '</div>' +
        '<div><label class="f">Topik</label><select class="input" id="fTopik"><option value="">Semua topik</option></select></div>' +
        '<div><label class="f">Jenis</label><select class="input" id="fJenis"><option value="">Latihan + Resmi</option><option value="RESMI">Asesmen Resmi</option><option value="CONTOH">Latihan</option></select></div>' +
        '<div><label class="f">Status mengerjakan</label><select class="input" id="fStatus"><option value="">Semua siswa</option><option value="sudah">Sudah</option><option value="belum">Belum</option></select></div>' +
        '<div><label class="f">Dari tanggal</label><input class="input" type="date" id="fDari"></div><div><label class="f">Sampai</label><input class="input" type="date" id="fSampai"></div>' +
        '<div><label class="f">Fokus aspek</label><select class="input" id="fAspek"><option value="">Semua aspek</option><option value="T">Tekstual</option><option value="I">Inferensial</option><option value="E">Evaluasi &amp; Apresiasi</option></select></div>' +
        '<div><label class="f">Cari nama</label><input class="input" id="fCari" placeholder="Nama siswa…"></div></div></div>' +
        '<div id="lapIsi"><div class="kerangka" style="height:260px"></div></div></div>';
      const isiFilter = () => {
        CK.$('#fTopik').innerHTML = '<option value="">Semua topik</option>' + (CK.data ? CK.data.topik : []).map(t => '<option value="' + e(t.id) + '">' + e(t.judul) + '</option>').join('');
        CK.$('#fTopik').value = f.topik; CK.$('#fJenis').value = f.jenis; CK.$('#fStatus').value = f.status; CK.$('#fDari').value = f.dari; CK.$('#fSampai').value = f.sampai; CK.$('#fAspek').value = f.aspek; CK.$('#fCari').value = f.q;
      };
      isiFilter();
      if (!CK.data) CK.muatBoot().then(isiFilter).catch(() => {});
      const baca = () => { f.topik = CK.$('#fTopik').value; f.jenis = CK.$('#fJenis').value; f.status = CK.$('#fStatus').value; f.dari = CK.$('#fDari').value; f.sampai = CK.$('#fSampai').value; f.aspek = CK.$('#fAspek').value; f.q = CK.$('#fCari').value.trim().toLowerCase(); S.set('filterLap', Object.assign({}, f, { q: '' })); gambar(lapKini); };
      ['#fTopik', '#fJenis', '#fStatus', '#fDari', '#fSampai', '#fAspek'].forEach(s => (CK.$(s).onchange = baca));
      CK.$('#fCari').oninput = baca;

      function hitung(lap) {
        const pk = paketIx(lap);
        let hasil = lap.hasil.filter(h => { const p = pk[h.p] || {}; return (!f.topik || p.topik === f.topik) && (!f.jenis || p.jenis === f.jenis); });
        hasil = saringTanggal(hasil, f.dari, f.sampai, h => String(h.w));
        const akt = saringTanggal(lap.aktivitas, f.dari, f.sampai, a => a[1]).filter(a => !f.topik || a[2] === f.topik);
        const topikList = Array.from(new Set(hasil.map(h => (pk[h.p] || {}).topik).filter(Boolean)));
        const baris = lap.siswa.map(s => {
          const hs = hasil.filter(h => h.s === s.id);
          const nilaiTopik = {};
          topikList.forEach(t => { const x = hs.filter(h => (pk[h.p] || {}).topik === t); nilaiTopik[t] = x.length ? Math.max(...x.map(h => h.n)) : null; });
          const as = akt.filter(a => a[0] === s.id);
          const terakhir = [].concat(hs.map(h => String(h.w).slice(0, 10)), as.map(a => a[1])).sort().pop() || '';
          return { id: s.id, nama: s.nama, nilaiTopik, rata: CK.rata(hs.map(h => h.n)), T: CK.rata(hs.map(h => h.t)), I: CK.rata(hs.map(h => h.i)), E: CK.rata(hs.map(h => h.e)), percobaan: hs.length, menit: CK.menit(as.reduce((x, a) => x + a[4], 0)), terakhir };
        }).filter(b => (!f.q || b.nama.toLowerCase().indexOf(f.q) > -1) && (!f.status || (f.status === 'sudah' ? b.percobaan > 0 : b.percobaan === 0)));
        return { hasil, akt, topikList, baris };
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
          (c.baris.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th data-k="nama">Nama</th>' + c.topikList.map(t => '<th class="angka">' + e(namaTopik(t)) + '</th>').join('') + tampilAspek.map(a => '<th class="angka" data-k="' + a + '">' + a + '</th>').join('') + '<th class="angka" data-k="rata">Rata²</th><th class="angka" data-k="percobaan">Percobaan</th><th class="angka" data-k="menit">Waktu aktif</th><th data-k="terakhir">Akses terakhir</th></tr></thead><tbody>' +
            c.baris.map(b => '<tr data-id="' + e(b.id) + '" style="cursor:pointer"><td class="utama-sel">' + e(b.nama) + '</td>' + c.topikList.map(t => '<td data-l="' + e(namaTopik(t)) + '" class="angka">' + (b.nilaiTopik[t] === null ? '–' : b.nilaiTopik[t]) + '</td>').join('') + tampilAspek.map(a => '<td data-l="' + CK.ASPEK[a] + '" class="angka">' + CK.pct(b[a]) + '</td>').join('') + '<td data-l="Rata-rata" class="angka"><b>' + CK.pct(b.rata) + '</b></td><td data-l="Percobaan" class="angka">' + b.percobaan + '</td><td data-l="Waktu aktif" class="angka">' + b.menit + ' mnt</td><td data-l="Akses terakhir">' + (b.terakhir ? CK.tgl(b.terakhir) : '–') + '</td></tr>').join('') +
            '</tbody></table></div>' : '<p class="kosong">Tidak ada siswa untuk filter ini.</p>') + '<p class="kecil" style="margin-top:10px">Data per ' + CK.tglJam(lap.dibuat) + '. Ketuk baris untuk detail siswa.</p></div>';
        CK.$$('#lapIsi th[data-k]').forEach(th => (th.onclick = () => { urut = { k: th.dataset.k, arah: urut.k === th.dataset.k ? -urut.arah : th.dataset.k === 'nama' ? 1 : -1 }; gambar(lapKini); }));
        CK.$$('#lapIsi tr[data-id]').forEach(tr => (tr.onclick = () => CK.go('#/g/siswa/' + lap.rombel.id + '/' + tr.dataset.id)));
        const kolom = ['Nama'].concat(c.topikList.map(namaTopik), tampilAspek.map(a => CK.ASPEK[a] + ' (%)'), ['Rata-rata (%)', 'Percobaan', 'Waktu aktif (menit)', 'Akses terakhir']);
        const data = c.baris.map(b => [b.nama].concat(c.topikList.map(t => b.nilaiTopik[t]), tampilAspek.map(a => b[a]), [b.rata, b.percobaan, b.menit, b.terakhir]));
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
    if (f.topik) b.push('topik ' + namaTopik(f.topik));
    if (f.jenis) b.push(f.jenis === 'RESMI' ? 'asesmen resmi' : 'latihan');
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
        const perTopikMnt = {}, perTopikOrang = {};
        akt.forEach(a => { if (!a[2]) return; perTopikMnt[a[2]] = (perTopikMnt[a[2]] || 0) + a[4]; (perTopikOrang[a[2]] = perTopikOrang[a[2]] || new Set()).add(a[0] + a[1]); });
        const topikTop = Object.keys(perTopikOrang).map(t => ({ x: namaTopik(t), y: perTopikOrang[t].size, m: CK.menit(perTopikMnt[t]) })).sort((a, b) => b.y - a.y).slice(0, 8);
        const orang = mode === 'RESMI' ? lap.siswa.map(s => ({ id: s.id, nama: s.nama })) : Array.from(new Set(akt.map(a => a[0]))).map(id => ({ id, nama: id.replace(/^T:/, '') }));
        const topikKol = Object.keys(perTopikMnt);
        const baris = orang.map(o => {
          const as = akt.filter(a => a[0] === o.id);
          const pt = {}; topikKol.forEach(t => (pt[t] = CK.menit(as.filter(a => a[2] === t).reduce((s, a) => s + a[4], 0))));
          return { id: o.id, nama: o.nama, total: CK.menit(as.reduce((s, a) => s + a[4], 0)), hari: new Set(as.map(a => a[1])).size, pt, rata: 0 };
        }).sort((a, b) => b.total - a.total);
        baris.forEach(b => (b.rata = b.hari ? Math.round(b.total / b.hari) : 0));
        CK.$('#eksIsi').innerHTML = (mode === 'TAMU' ? '<div class="kartu" style="background:var(--t-oranye);margin-bottom:14px"><span class="pil oranye">Tidak terverifikasi</span> <span class="kecil">Waktu eksplorasi tamu dicatat terpisah dari data resmi.</span></div>' : '') +
          '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))"><div class="kartu"><h3 style="margin-bottom:10px">Menit Aktif Harian · ' + e(lap.rombel.nama) + '</h3>' + CK.grafikBatang(perHari, { satuan: ' mnt', warna: mode === 'TAMU' ? '#F59E0B' : '#1E4FD8' }) + '</div>' +
          '<div class="kartu"><h3 style="margin-bottom:10px">Topik Paling Sering Dibuka</h3>' + CK.grafikBatang(topikTop.map(t => ({ x: t.x + ' (' + t.m + ' mnt)', y: t.y })), { horizontal: true, satuan: ' kunjungan', warna: '#16A34A' }) + '</div></div>' +
          '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>Per ' + (mode === 'RESMI' ? 'Siswa' : 'Tamu') + ' · ' + hari + ' hari terakhir</h3><div class="baris"><button class="btn sek kecil" id="xlsx">' + ikon('unduh') + 'Excel</button><button class="btn sek kecil" id="pdf">' + ikon('cetak') + 'PDF</button></div></div>' +
          (baris.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Nama</th><th class="angka">Total</th><th class="angka">Hari aktif</th><th class="angka">Rata²/hari</th>' + topikKol.map(t => '<th class="angka">' + e(namaTopik(t)) + '</th>').join('') + '</tr></thead><tbody>' +
            baris.map(b => '<tr' + (mode === 'RESMI' ? ' data-id="' + e(b.id) + '" style="cursor:pointer"' : '') + '><td class="utama-sel">' + e(b.nama) + '</td><td data-l="Total" class="angka"><b>' + b.total + ' mnt</b></td><td data-l="Hari aktif" class="angka">' + b.hari + '</td><td data-l="Rata-rata/hari" class="angka">' + b.rata + ' mnt</td>' + topikKol.map(t => '<td data-l="' + e(namaTopik(t)) + '" class="angka">' + b.pt[t] + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada aktivitas.</p>') + '</div>';
        CK.$$('#eksIsi tr[data-id]').forEach(tr => (tr.onclick = () => CK.go('#/g/siswa/' + lap.rombel.id + '/' + tr.dataset.id)));
        const kolom = ['Nama', 'Total (menit)', 'Hari aktif', 'Rata-rata/hari (menit)'].concat(topikKol.map(t => namaTopik(t) + ' (menit)'));
        const data = baris.map(b => [b.nama, b.total, b.hari, b.rata].concat(topikKol.map(t => b.pt[t])));
        const judul = 'Waktu Eksplorasi ' + (mode === 'TAMU' ? 'Tamu' : 'Resmi') + ' — ' + lap.rombel.nama;
        const sub = hari + ' hari terakhir' + (mode === 'TAMU' ? ' · DATA TAMU TIDAK TERVERIFIKASI' : '');
        CK.$('#xlsx').onclick = () => CK.ekspor.xlsx('Eksplorasi_' + mode + '_' + CK.ekspor.aman(lap.rombel.nama), [{ nama: 'Per siswa', judul, sub, kolom, baris: data }, { nama: 'Harian', kolom: ['Tanggal', 'Menit aktif'], baris: hariList.map((d, i) => [d, perHari[i].y]) }, { nama: 'Topik', kolom: ['Topik', 'Kunjungan', 'Menit'], baris: topikTop.map(t => [t.x, t.y, t.m]) }]);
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
        '<div class="kartu"><div class="kartu-kepala"><h3>Riwayat Seluruh Percobaan</h3><button class="btn sek kecil" id="rinci">' + ikon('mata') + 'Rincian jawaban</button></div>' + (hs.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Paket</th><th>Jenis</th><th class="angka">Ke-</th><th>Selesai</th><th class="angka">Skor</th><th class="angka">T</th><th class="angka">I</th><th class="angka">E</th><th class="angka">Durasi</th></tr></thead><tbody>' +
          hs.slice().reverse().map(h => { const p = pk[h.p] || {}; return '<tr><td class="utama-sel">' + e(p.judul || h.p) + '</td><td data-l="Jenis">' + (p.jenis === 'RESMI' ? '<span class="pil">Resmi</span>' : '<span class="pil hijau">Latihan</span>') + '</td><td data-l="Percobaan" class="angka">' + h.k + '</td><td data-l="Selesai">' + CK.tglJam(h.w) + '</td><td data-l="Skor" class="angka"><b>' + h.n + '</b></td><td data-l="T" class="angka">' + CK.pct(h.t) + '</td><td data-l="I" class="angka">' + CK.pct(h.i) + '</td><td data-l="E" class="angka">' + CK.pct(h.e) + '</td><td data-l="Durasi" class="angka">' + CK.durasi(h.d) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada percobaan.</p>') + '<div id="rinciIsi"></div></div></div>';
      CK.$('#rinci').onclick = ev => CK.sibuk(ev.currentTarget, async () => {
        const d = await CK.api('detailSiswa', { siswa_id: s.id });
        CK.$('#rinciIsi').innerHTML = d.percobaan.slice().reverse().map(p => '<div style="margin-top:14px"><b>' + e((pk[p.p] || {}).judul || p.p) + ' · percobaan ' + p.k + '</b> <span class="kecil">' + CK.tglJam(p.w) + '</span><div class="baris" style="margin-top:6px;gap:6px">' + p.rinci.map((r, i) => '<span class="pil ' + (r.benar ? 'hijau' : 'merah') + '" title="' + e(r.id) + ' · jawab ' + e(r.jawab || '–') + '">' + (i + 1) + ' ' + e(r.aspek) + ' ' + (r.benar ? '✓' : '✗') + '</span>').join('') + '</div></div>').join('') || '<p class="kosong">Tidak ada rincian.</p>';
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
    return '<div class="kartu"><div class="baris antara"><div class="baris"><span class="pil ' + pil + '">' + e(s.status) + '</span><span class="pil abu">' + e(s.kategori) + '</span>' + (s.topik ? '<span class="pil">' + e(namaTopik(s.topik)) + '</span>' : '') + '</div><span class="kecil">' + CK.tglJam(s.waktu) + '</span></div><p style="margin:10px 0">' + e(s.isi) + '</p><div class="kecil">' + e(s.pengirim) + (s.rombel ? ' · ' + e(s.rombel) : '') + (s.mode === 'TAMU' ? ' · <span class="pil oranye">tamu</span>' : '') + '</div>' + (s.tanggapan ? '<div class="daftar-item" style="margin-top:10px"><b>Tanggapan admin:</b> ' + e(s.tanggapan) + '</div>' : '') + '</div>';
  }
  CK.kartuSaran = kartuSaran;

  // ======================= KONTEN SAYA =======================
  const ENT = { Topik: { label: 'Topik', kunci: 'topik_id', judul: r => r.judul }, MateriBagian: { label: 'Materi', kunci: 'bagian_id', judul: r => r.judul }, Stimulus: { label: 'Stimulus', kunci: 'stimulus_id', judul: r => r.judul }, Soal: { label: 'Soal', kunci: 'soal_id', judul: r => r.pertanyaan } };
  CK.ENT = ENT;
  const pilStatus = s => '<span class="pil ' + ({ Draft: 'abu', 'Menunggu Persetujuan': 'oranye', Tayang: 'hijau', 'Perlu Revisi': 'merah', Arsip: 'abu' }[s] || 'abu') + '">' + e(s) + '</span>';
  CK.pilStatus = pilStatus;

  CK.rute('/g/konten', function () {
    const isi = CK.layout('Konten Saya', '#/g/konten', { aksi: '<a class="btn kecil" href="#/g/konten/edit/' + S.get('entKonten', 'Soal') + '/baru">' + ikon('plus') + '<span>Buat</span></a>' });
    let ent = S.get('entKonten', 'Soal');
    isi.innerHTML = '<div class="kerangka" style="height:240px"></div>';
    CK.swr('kontenSaya', 'kontenSaya', {}, 30e3, d => {
      if (!isi.isConnected) return;
      const gambar = () => {
        const rows = (d.konten[ent] || []).slice().sort((a, b) => String(b.dibuat_pada).localeCompare(String(a.dibuat_pada)));
        isi.innerHTML = '<div class="stack"><div class="tabs" id="tabE">' + Object.keys(ENT).map(k => '<button data-e="' + k + '" class="' + (k === ent ? 'on' : '') + '">' + ENT[k].label + ' (' + (d.konten[k] || []).length + ')</button>').join('') + '</div>' +
          '<div class="kartu" style="background:var(--t-biru)"><p class="kecil">Alur: <b>Draft</b> → ajukan → <b>Menunggu Persetujuan</b> → admin → <b>Tayang</b> atau <b>Perlu Revisi</b>. Mengubah konten yang sudah Tayang membuat versi baru; versi lama diarsipkan saat versi baru disetujui.</p></div>' +
          (rows.length ? rows.map(r => {
            const id = r[ENT[ent].kunci];
            const bisa = r.status === 'Draft' || r.status === 'Perlu Revisi';
            return '<div class="kartu"><div class="baris antara"><div class="baris">' + pilStatus(r.status) + '<span class="kecil">v' + r.versi + ' · ' + e(id) + '</span>' + (ent === 'Soal' ? '<span class="pil ' + e(r.aspek) + '">' + e(r.aspek) + '</span>' : '') + '</div><span class="kecil">' + CK.tgl(r.dibuat_pada) + '</span></div><p class="tebal" style="margin:8px 0">' + e(String(ENT[ent].judul(r) || '').slice(0, 160)) + '</p>' +
              (r.status === 'Perlu Revisi' && r.catatan_admin ? '<div class="daftar-item" style="background:var(--t-merah);margin-bottom:8px"><b>Catatan admin:</b> ' + e(r.catatan_admin) + '</div>' : '') +
              '<div class="baris"><a class="btn sek kecil" href="#/g/konten/edit/' + ent + '/' + encodeURIComponent(id) + '">' + ikon('edit') + (r.status === 'Tayang' ? 'Buat versi baru' : bisa ? 'Edit' : 'Lihat') + '</a>' + (bisa ? '<button class="btn kecil" data-ajukan="' + e(id) + '" data-v="' + r.versi + '">' + ikon('unggah') + 'Ajukan</button><button class="btn teks kecil" style="color:var(--merah)" data-hapus="' + e(id) + '" data-v="' + r.versi + '">' + ikon('sampah') + 'Hapus</button>' : '') + '</div></div>';
          }).join('') : '<div class="kartu kosong">' + ikon('file') + '<p>Belum ada ' + ENT[ent].label.toLowerCase() + '.</p><a class="btn" style="margin-top:10px" href="#/g/konten/edit/' + ent + '/baru">' + ikon('plus') + 'Buat ' + ENT[ent].label + '</a></div>') + '</div>';
        CK.$('#tabE').onclick = ev => { const b = ev.target.closest('button'); if (b) { ent = b.dataset.e; S.set('entKonten', ent); CK.$('#aksiTop').innerHTML = '<a class="btn kecil" href="#/g/konten/edit/' + ent + '/baru">' + ikon('plus') + '<span>Buat</span></a>'; gambar(); } };
        CK.$$('[data-ajukan]').forEach(b => (b.onclick = () => CK.sibuk(b, async () => { try { await CK.api('kontenAjukan', { entitas: ent, id: b.dataset.ajukan, versi: +b.dataset.v }); const r = d.konten[ent].find(x => x[ENT[ent].kunci] === b.dataset.ajukan && +x.versi === +b.dataset.v); if (r) r.status = 'Menunggu Persetujuan'; CK.basikan('kontenSaya'); CK.toast('Diajukan ke admin.', 'sukses'); gambar(); } catch (err) { CK.toast(err.message, 'galat'); } })));
        CK.$$('[data-hapus]').forEach(b => (b.onclick = async () => { if (!(await CK.konfirmasi('Hapus draf?', 'Draf ini akan dihapus permanen.', 'Hapus', 'merah'))) return; try { await CK.api('kontenHapus', { entitas: ent, id: b.dataset.hapus, versi: +b.dataset.v }); d.konten[ent] = d.konten[ent].filter(x => !(x[ENT[ent].kunci] === b.dataset.hapus && +x.versi === +b.dataset.v)); CK.basikan('kontenSaya'); gambar(); } catch (err) { CK.toast(err.message, 'galat'); } }));
      };
      gambar();
    });
  }, { peran: STAF });

  // ---------- editor konten + pratinjau persis tampilan siswa ----------
  CK.rute('/g/konten/edit/:ent/:id', function (prm) {
    const ent = prm.ent; if (!ENT[ent]) return CK.go('#/g/konten');
    const isi = CK.layout((prm.id === 'baru' ? 'Buat ' : 'Ubah ') + ENT[ent].label, '#/g/konten', { aksi: '<a class="btn sek kecil" href="#/g/konten">' + ikon('kiri') + 'Kembali</a>' });
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    Promise.all([CK.api('kontenSaya', {}), CK.data ? CK.data : CK.muatBoot()]).then(([d]) => {
      if (!isi.isConnected) return;
      const k = ENT[ent].kunci;
      const versiList = (d.konten[ent] || []).filter(r => r[k] === prm.id).sort((a, b) => b.versi - a.versi);
      let r = versiList[0] || null;
      if (!r && prm.id !== 'baru') { // konten Tayang milik orang lain → ambil dari boot
        r = dariBoot(ent, prm.id);
      }
      r = r || {};
      const kunci = r.status === 'Menunggu Persetujuan';
      const topikOpsi = uniq(d.ref.topik.map(t => [t.id, t.judul]).concat((d.konten.Topik || []).map(t => [t.topik_id, t.judul + ' (draf)'])));
      const stimOpsi = uniq(d.ref.stimulus.map(s => [s.id, s.judul]).concat((d.konten.Stimulus || []).map(s => [s.stimulus_id, s.judul + ' (draf)'])));
      const bagOpsi = d.ref.bagian.map(b => [b.id, namaTopik(b.topik) + ' — ' + b.judul]);
      const sel = (nama, opsi, nilai, kosong) => '<select class="input" name="' + nama + '">' + (kosong ? '<option value="">' + kosong + '</option>' : '') + opsi.map(o => '<option value="' + e(o[0]) + '"' + (String(nilai) === String(o[0]) ? ' selected' : '') + '>' + e(o[1]) + '</option>').join('') + '</select>';
      const med = (label, html, bantu) => '<div class="medan"><label class="f">' + label + '</label>' + html + (bantu ? '<div class="bantu">' + bantu + '</div>' : '') + '</div>';
      let form = '';
      if (ent === 'Topik') form = med('Judul topik', '<input class="input" name="judul" value="' + e(r.judul || '') + '">') + '<div class="grid g2">' + med('Kategori', '<input class="input" name="kategori" value="' + e(r.kategori || '') + '" placeholder="mis. Teks Sastra">') + med('Jenjang saran', sel('jenjang_saran', [['7', 'Kelas 7'], ['8', 'Kelas 8'], ['9', 'Kelas 9']], r.jenjang_saran || '7')) + '</div>' + med('Urutan', '<input class="input" type="number" name="urutan" value="' + e(r.urutan || 10) + '">') + med('Ringkasan', '<textarea class="input" name="ringkasan" maxlength="400">' + e(r.ringkasan || '') + '</textarea>');
      if (ent === 'MateriBagian') form = med('Topik', sel('topik_id', topikOpsi, r.topik_id, 'Pilih topik')) + '<div class="grid g2">' + med('Judul bagian', '<input class="input" name="judul" value="' + e(r.judul || '') + '">') + med('Urutan', '<input class="input" type="number" name="urutan" value="' + e(r.urutan || 1) + '">') + '</div>' + med('Isi materi', '<textarea class="input" name="isi_md" style="min-height:220px">' + e(r.isi_md || '') + '</textarea>', 'Format: **tebal**, *miring*, baris diawali "- " untuk daftar, "1. " untuk bernomor, "### " untuk subjudul, "> " untuk kotak tips.') + med('ID gambar Google Drive (opsional)', '<input class="input" name="gambar_drive_id" value="' + e(r.gambar_drive_id || '') + '">', 'Unggah gambar ke folder Drive "Gambar", lalu tempel ID berkasnya.');
      if (ent === 'Stimulus') form = med('Topik', sel('topik_id', topikOpsi, r.topik_id, 'Pilih topik')) + '<div class="grid g2">' + med('Judul', '<input class="input" name="judul" value="' + e(r.judul || '') + '">') + med('Jenis teks', '<input class="input" name="jenis_teks" value="' + e(r.jenis_teks || '') + '" placeholder="mis. Eksposisi">') + '</div>' + med('Teks stimulus', '<textarea class="input" name="isi_md" style="min-height:240px">' + e(r.isi_md || '') + '</textarea>') + med('Sumber', '<input class="input" name="sumber" value="' + e(r.sumber || '') + '">');
      if (ent === 'Soal') {
        const opsi = r.opsi_json ? (typeof r.opsi_json === 'string' ? JSON.parse(r.opsi_json || '[]') : r.opsi_json) : [{ t: '' }, { t: '' }, { t: '' }, { t: '' }];
        form = med('Stimulus', sel('stimulus_id', stimOpsi, r.stimulus_id, 'Pilih stimulus')) + '<div class="grid g2">' + med('Aspek literasi', sel('aspek', [['T', 'T — Tekstual'], ['I', 'I — Inferensial'], ['E', 'E — Evaluasi & Apresiasi']], r.aspek || 'I')) + med('Bentuk', sel('bentuk', [['PG', 'Pilihan ganda'], ['PGK', 'Pilihan ganda kompleks']], r.bentuk || 'PG')) + '</div>' +
          med('Pertanyaan', '<textarea class="input" name="pertanyaan">' + e(r.pertanyaan || '') + '</textarea>') +
          '<div class="medan"><label class="f">Opsi jawaban (centang kunci)</label><div id="opsiEdit">' + opsi.map((o, i) => opsiBaris(i, o.t, String(r.kunci || '').split(',').indexOf(String.fromCharCode(65 + i)) > -1)).join('') + '</div><button type="button" class="btn teks kecil" id="tambahOpsi">' + ikon('plus') + 'Tambah opsi</button></div>' +
          med('Pembahasan', '<textarea class="input" name="pembahasan">' + e(r.pembahasan || '') + '</textarea>') + med('Bagian materi rujukan', sel('bagian_rujukan_id', bagOpsi, r.bagian_rujukan_id, '—'), 'Tautan "Ulangi materi" di halaman hasil siswa.');
      }
      isi.innerHTML = '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));align-items:start"><form class="kartu" id="fk">' + (r.status ? '<div class="baris" style="margin-bottom:12px">' + pilStatus(r.status) + '<span class="kecil">v' + r.versi + '</span></div>' : '') +
        (r.status === 'Perlu Revisi' && r.catatan_admin ? '<div class="daftar-item" style="background:var(--t-merah);margin-bottom:12px"><b>Catatan admin:</b> ' + e(r.catatan_admin) + '</div>' : '') +
        (r.status === 'Tayang' ? '<div class="daftar-item" style="margin-bottom:12px">Menyimpan akan membuat <b>versi baru</b> berstatus Draft. Versi Tayang tetap tampil sampai versi baru disetujui.</div>' : '') +
        '<fieldset ' + (kunci ? 'disabled' : '') + ' style="border:0">' + form + '</fieldset><p class="galat" id="gk"></p>' + (kunci ? '<p class="kecil">Sedang menunggu persetujuan admin — belum bisa diubah.</p>' : '<div class="baris" style="margin-top:14px"><button class="btn sek" type="submit" data-aksi="simpan">' + ikon('check') + 'Simpan draf</button><button class="btn" type="submit" data-aksi="ajukan">' + ikon('unggah') + 'Simpan &amp; ajukan</button></div>') + '</form>' +
        '<div class="kartu"><div class="kartu-kepala"><h3>Pratinjau tampilan siswa</h3><span class="pil abu">langsung</span></div><div class="pratinjau" id="prev"></div></div></div>';
      const f = CK.$('#fk');
      const data = () => {
        const o = {}; Array.from(f.elements).forEach(el => { if (el.name && !el.name.startsWith('opsi') && !el.name.startsWith('kunci')) o[el.name] = el.value; });
        if (ent === 'Soal') {
          o.opsi = CK.$$('#opsiEdit .opsi-edit').map(row => ({ t: row.querySelector('input[type=text]').value })).filter(x => x.t.trim());
          o.kunci = CK.$$('#opsiEdit .opsi-edit').filter(row => row.querySelector('input[type=text]').value.trim()).map((row, i) => (row.querySelector('input[type=checkbox]').checked ? String.fromCharCode(65 + i) : '')).filter(Boolean).join(',');
        }
        o[k] = prm.id === 'baru' ? '' : prm.id;
        return o;
      };
      const pratinjau = () => { CK.$('#prev').innerHTML = CK.pratinjauKonten(ent, data()); };
      f.addEventListener('input', pratinjau);
      const tb = CK.$('#tambahOpsi'); if (tb) tb.onclick = () => { const n = CK.$$('#opsiEdit .opsi-edit').length; if (n >= 6) return; CK.$('#opsiEdit').insertAdjacentHTML('beforeend', opsiBaris(n, '', false)); pratinjau(); };
      CK.$('#opsiEdit') && CK.$('#opsiEdit').addEventListener('click', ev => { const h = ev.target.closest('[data-hapus-opsi]'); if (h) { h.closest('.opsi-edit').remove(); CK.$$('#opsiEdit .opsi-edit .huruf').forEach((x, i) => (x.textContent = String.fromCharCode(65 + i))); pratinjau(); } });
      pratinjau();
      let aksi = 'simpan';
      CK.$$('#fk button[type=submit]').forEach(b => b.addEventListener('click', () => (aksi = b.dataset.aksi)));
      f.onsubmit = async ev => {
        ev.preventDefault();
        CK.$('#gk').textContent = '';
        const btn = f.querySelector('[data-aksi="' + aksi + '"]');
        try {
          await CK.sibuk(btn, async () => {
            const res = await CK.api('kontenSimpan', { entitas: ent, data: data() });
            if (aksi === 'ajukan') await CK.api('kontenAjukan', { entitas: ent, id: res.id, versi: res.versi });
            CK.basikan('kontenSaya');
            CK.toast(aksi === 'ajukan' ? 'Tersimpan & diajukan ke admin.' : res.pesan, 'sukses');
            CK.go('#/g/konten');
          }, 'Menyimpan…');
        } catch (err) { CK.$('#gk').textContent = err.message; }
      };
    }).catch(CK.tampilGalat);
  }, { peran: STAF });

  function uniq(a) { const s = {}; return a.filter(x => (s[x[0]] ? false : (s[x[0]] = 1))); }
  function opsiBaris(i, t, cek) { return '<div class="opsi-edit"><span class="huruf pil" style="justify-content:center">' + String.fromCharCode(65 + i) + '</span><input class="input" type="text" name="opsi' + i + '" value="' + e(t || '') + '" placeholder="Teks opsi"><label class="cek" title="Tandai sebagai kunci"><input type="checkbox" name="kunci' + i + '"' + (cek ? ' checked' : '') + '></label><button type="button" class="ikon-btn" data-hapus-opsi aria-label="Hapus opsi" style="color:var(--merah)">' + ikon('x') + '</button></div>'; }
  function dariBoot(ent, id) {
    const ix = CK.data.ix;
    if (ent === 'Topik' && ix.topik[id]) { const t = ix.topik[id]; return { topik_id: id, judul: t.judul, kategori: t.kategori, jenjang_saran: t.jenjang, urutan: t.urutan, ringkasan: t.ringkasan, status: 'Tayang' }; }
    if (ent === 'MateriBagian' && ix.bagian[id]) { const b = ix.bagian[id]; return { bagian_id: id, topik_id: b.topik, judul: b.judul, urutan: b.urutan, isi_md: b.isi, gambar_drive_id: b.gambar, status: 'Tayang' }; }
    if (ent === 'Stimulus' && ix.stimulus[id]) { const s = ix.stimulus[id]; return { stimulus_id: id, topik_id: s.topik, judul: s.judul, jenis_teks: s.jenis, isi_md: s.isi, sumber: s.sumber, status: 'Tayang' }; }
    if (ent === 'Soal' && ix.soal[id]) { const s = ix.soal[id]; return { soal_id: id, stimulus_id: s.stimulus, aspek: s.aspek, bentuk: s.bentuk, pertanyaan: s.tanya, opsi_json: s.opsi, status: 'Tayang', bagian_rujukan_id: s.rujukan }; }
    return null;
  }

  /** Pratinjau konten persis seperti tampilan siswa (dipakai editor guru & moderasi admin). */
  CK.pratinjauKonten = function (ent, r, ctx) {
    ctx = ctx || {};
    if (ent === 'Topik') return '<div class="kartu kartu-topik"><span class="pil">Saran kelas ' + e(r.jenjang_saran || '') + '</span><h3>' + e(r.judul || '(judul)') + '</h3><p class="redup">' + e(r.ringkasan || '') + '</p><div class="kecil">' + e(r.kategori || '') + '</div></div>';
    if (ent === 'MateriBagian') return '<article><span class="pil">' + e(namaTopik(r.topik_id)) + '</span><h2 style="margin:8px 0 10px">' + e(r.judul || '(judul bagian)') + '</h2><div class="md">' + CK.md(r.isi_md || '') + '</div>' + (r.gambar_drive_id ? '<img src="' + CK.gambarUrl(r.gambar_drive_id) + '" alt="" style="border-radius:12px;margin-top:10px">' : '') + (ctx.kontributor ? '<div class="kontributor">' + ikon('user') + 'Kontributor: ' + e(ctx.kontributor) + '</div>' : '') + '</article>';
    if (ent === 'Stimulus') return '<div class="stimulus"><span class="pil">Teks Stimulus</span><h2 style="margin:10px 0 4px">' + e(r.judul || '') + '</h2>' + (r.sumber ? '<p class="kecil" style="font-style:italic">Sumber: ' + e(r.sumber) + '</p>' : '') + '<div class="md">' + CK.md(r.isi_md || '') + '</div></div>';
    if (ent === 'Soal') {
      const opsi = Array.isArray(r.opsi) ? r.opsi : (typeof r.opsi_json === 'string' ? JSON.parse(r.opsi_json || '[]') : r.opsi_json || []);
      const kunci = String(r.kunci || '').split(',');
      const st = ctx.stimulus || (CK.data && CK.data.ix.stimulus[r.stimulus_id]);
      return (st ? '<details class="stimulus" style="margin-bottom:12px"><summary class="tebal" style="cursor:pointer">Stimulus: ' + e(st.judul || st.judul) + '</summary><div class="md" style="margin-top:8px">' + CK.md(st.isi || st.isi_md || '') + '</div></details>' : '') +
        '<div class="baris antara" style="margin-bottom:10px"><b>Soal</b><span class="pil ' + e(r.aspek) + '">' + e(CK.ASPEK[r.aspek] || r.aspek) + '</span></div><p style="font-size:16px;margin-bottom:12px">' + e(r.pertanyaan || '(pertanyaan)') + '</p>' +
        opsi.map((o, i) => { const kk = o.k || String.fromCharCode(65 + i); return '<div class="opsi ' + (kunci.indexOf(kk) > -1 ? 'benar' : '') + '" style="cursor:default"><span class="huruf">' + kk + '</span><span>' + e(o.t) + '</span></div>'; }).join('') +
        (r.pembahasan ? '<div style="margin-top:12px;background:var(--t-biru);padding:12px;border-radius:12px"><b>Pembahasan:</b> ' + e(r.pembahasan) + '</div>' : '') + '<p class="kecil" style="margin-top:8px">Opsi hijau = kunci (hanya terlihat oleh guru/admin; siswa melihatnya setelah mengumpulkan).</p>';
    }
    return '';
  };
})();
