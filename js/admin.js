/* CENDEKIA — admin.js : dasbor admin, moderasi, saran, master data, paket simulasi, pengaturan, akun. */
(function () {
  'use strict';
  const { e, ikon, S } = CK;
  const ADM = 'ADMIN';

  function kpi(ik, w, angka, ket, href) { return '<a class="kartu" style="color:inherit" href="' + (href || '#/a/dasbor') + '"><div class="kpi"><div class="ikon-kotak ' + w + '">' + ikon(ik) + '</div><div><div class="kecil">' + e(ket) + '</div><div class="angka">' + e(angka) + '</div></div></div></a>'; }

  // ======================= DASBOR ADMIN =======================
  CK.rute('/a/dasbor', function () {
    const isi = CK.layout('Dasbor Admin', '#/a/dasbor');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    if (!CK.data) CK.muatBoot().catch(() => {});
    CK.swr('adminDasbor', 'adminDasbor', {}, 60e3, d => {
      if (!isi.isConnected) return;
      const s = d.stat;
      CK.setLencana('moderasi', s.antrean); CK.setLencana('saran', s.saranBaru);
      isi.innerHTML = '<div class="stack"><section class="banner"><p>Panel Admin</p><h1>' + e(CK.profil().nama) + '</h1><p>' + s.siswa + ' siswa aktif · ' + s.rombel + ' rombel · ' + s.guru + ' akun guru/admin</p><div class="baris" style="margin-top:14px"><a class="btn putih" href="#/a/moderasi">' + ikon('shield') + 'Tinjau ajuan (' + s.antrean + ')</a><a class="btn putih" href="#/a/saran">' + ikon('inbox') + 'Saran baru (' + s.saranBaru + ')</a></div></section>' +
        '<div class="grid g4">' + kpi('shield', 'oranye', String(s.antrean), 'Ajuan menunggu', '#/a/moderasi') + kpi('inbox', 'merah', String(s.saranBaru), 'Saran baru', '#/a/saran') + kpi('clip', 'hijau', String(s.hasilMinggu), 'Hasil resmi 7 hari', '#/g/laporan') + kpi('piala', 'biru', CK.pct(s.rataMinggu), 'Rata-rata skor 7 hari', '#/g/laporan') + '</div>' +
        '<div class="dua-kolom"><div class="kartu"><div class="kartu-kepala"><h3>Rekap per Rombel</h3><span class="kecil">ketuk untuk laporan</span></div><div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Rombel</th><th class="angka">Jenjang</th><th class="angka">Hasil resmi</th><th class="angka">Rata-rata</th></tr></thead><tbody>' +
        d.perRombel.map(r => '<tr data-rb="' + e(r.id) + '" style="cursor:pointer"><td class="utama-sel">' + e(r.nama) + '</td><td data-l="Jenjang" class="angka">' + e(r.jenjang) + '</td><td data-l="Hasil" class="angka">' + r.hasil + '</td><td data-l="Rata-rata" class="angka"><b>' + CK.pct(r.rata) + '</b></td></tr>').join('') + '</tbody></table></div></div>' +
        '<div class="kartu"><div class="kartu-kepala"><h3>Saran Terbaru</h3><a class="kecil tebal" href="#/a/saran">Semua</a></div>' + (d.saranTerbaru.length ? d.saranTerbaru.map(x => '<div class="daftar-item"><div style="flex:1;min-width:0"><div class="baris"><span class="pil ' + (x.status === 'Baru' ? 'merah' : 'abu') + '">' + e(x.status) + '</span><span class="kecil">' + e(x.kategori) + ' · ' + e(x.rombel || '—') + '</span></div><p style="margin-top:6px">' + e(x.isi.slice(0, 120)) + '</p></div></div>').join('') : '<p class="kosong">Belum ada saran.</p>') + '</div></div></div>';
      CK.$$('tr[data-rb]').forEach(tr => (tr.onclick = () => { S.set('rombelPilih', tr.dataset.rb); CK.go('#/g/laporan'); }));
    });
  }, { peran: ADM });

  // ======================= PENINJAUAN AJUAN =======================
  CK.rute('/a/moderasi', function () {
    const isi = CK.layout('Tinjau Ajuan', '#/a/moderasi');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    const muat = () => CK.api('moderasiAntrean', {}).then(d => gambar(d)).catch(CK.tampilGalat);
    function gambar(d) {
      if (!isi.isConnected) return;
      CK.setLencana('moderasi', d.antrean.length);
      // Soal dikumpulkan per teks. Teks yang ikut diajukan disetujui bersama soalnya.
      const grup = [], per = {}, soal = d.antrean.filter(a => a.entitas === 'Soal');
      soal.forEach(a => { const id = a.data.stimulus_id; if (!per[id]) grup.push(per[id] = { ent: 'Soal', id, items: [] }); per[id].items.push(a); });
      d.antrean.filter(a => a.entitas !== 'Soal' && !(a.entitas === 'Stimulus' && per[a.id])).forEach(a => grup.push({ ent: a.entitas, id: a.id, items: [a] }));
      const RIW = { SETUJUI: ['Disetujui', 'hijau'], TAYANGKAN: ['Ditayangkan', 'hijau'], REVISI: ['Perlu revisi', 'merah'], AJUKAN: ['Diajukan', 'oranye'], ARSIPKAN: ['Diarsipkan', 'abu'] };
      isi.innerHTML = '<div class="stack"><div class="baris antara"><b>' + (d.antrean.length ? soal.length + ' soal dan ' + (d.antrean.length - soal.length) + ' teks atau materi menunggu' : 'Tidak ada ajuan yang menunggu') + '</b><button type="button" class="btn sek kecil" id="segar">' + ikon('segar') + 'Muat ulang</button></div>' +
        grup.map((g, i) => {
          const a = g.items[0], t = d.stimulus[g.id], jd = g.ent === 'Soal' ? (t ? t.judul : 'Teks ' + g.id) : a.data.judul;
          return '<section class="kartu" data-g="' + i + '"><div class="baris antara" style="margin-bottom:12px"><div><p class="kecil">' + (g.ent === 'Soal' ? g.items.length + ' soal' : CK.ENT[g.ent].label) + ' dari ' + e(a.kontributor) + ', ' + CK.tglJam(a.diajukan) + (a.versi > 1 ? ' · perubahan dari versi yang sudah ada' : '') + '</p><h2 style="font-size:19px">' + e(jd) + '</h2></div>' +
            (g.items.length > 1 ? '<button type="button" class="btn hijau" data-semua="' + i + '">' + ikon('check') + 'Setujui semua (' + g.items.length + ')</button>' : '') + '</div>' +
            (g.ent === 'Soal' ? (t ? '<details class="stimulus" style="margin-bottom:8px"><summary class="tebal" style="cursor:pointer">Baca teksnya</summary><div class="md" style="margin-top:8px">' + CK.md(t.isi) + '</div></details>' : '') + g.items.map((x, n) => '<div style="border-top:1px solid var(--garis);padding:14px 0"><h3 style="margin-bottom:4px">Soal ' + (n + 1) + '</h3>' + CK.pratinjauKonten('Soal', x.data) + saran('Soal', x.data) + tombol(i, n) + '</div>').join('')
              : g.ent === 'Stimulus' ? CK.pratinjauKonten('Stimulus', a.data) + saran('Stimulus', a.data) + tombol(i, 0)
                : '<details data-materi="' + i + '"><summary class="btn sek">Baca seluruh isi materi</summary><div class="isi-materi" style="margin-top:12px"></div></details>' + tombol(i, 0)) + '</section>';
        }).join('') +
        '<details class="kartu"><summary class="tebal" style="cursor:pointer;min-height:24px">Riwayat 30 tindakan terakhir</summary>' + (d.riwayat.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Waktu</th><th>Konten</th><th>Tindakan</th><th>Oleh</th><th>Catatan</th></tr></thead><tbody>' + d.riwayat.map(r => { const p = RIW[r.aksi] || [r.aksi, 'abu']; return '<tr><td class="utama-sel">' + CK.tglJam(r.waktu) + '</td><td data-l="Konten">' + e((CK.ENT[r.entitas] || { label: r.entitas }).label) + ' ' + e(r.id) + '</td><td data-l="Tindakan"><span class="pil ' + p[1] + '">' + e(p[0]) + '</span></td><td data-l="Oleh">' + e(r.oleh) + '</td><td data-l="Catatan">' + e(r.catatan || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada riwayat.</p>') + '</details></div>';
      CK.$('#segar').onclick = ev => CK.sibuk(ev.currentTarget, muat);
      const ambil = b => { const g = grup[+b.dataset.gi]; return { ent: g.ent, items: [g.items[+b.dataset.n]] }; };
      const putus = async (g, items, aksi, catatan) => {
        const kartu = CK.$('[data-g="' + grup.indexOf(g) + '"]');
        kartu.style.opacity = '.45'; kartu.style.pointerEvents = 'none';
        try {
          const r = await CK.api('moderasiPutus', { entitas: g.ent, aksi, catatan, items: items.map(x => ({ id: x.id, versi: x.versi })) });
          CK.toast(r.pesan, 'sukses'); CK.basikan('kontenSaya'); CK.basikan('adminDasbor');
          if (aksi === 'SETUJUI' && g.ent === 'Materi') CK.muatBoot();
          await muat();
        } catch (err) { kartu.style.opacity = ''; kartu.style.pointerEvents = ''; CK.toast(err.message, 'galat'); }
      };
      CK.$$('[data-semua]').forEach(b => (b.onclick = () => { const g = grup[+b.dataset.semua]; putus(g, g.items, 'SETUJUI', ''); }));
      CK.$$('[data-setuju]').forEach(b => (b.onclick = () => putus(grup[+b.dataset.gi], ambil(b).items, 'SETUJUI', '')));
      CK.$$('[data-revisi]').forEach(b => (b.onclick = () => {
        const m = CK.modal('Minta revisi', '<form id="fr"><label class="f" for="catRev">Apa yang perlu diperbaiki?</label><textarea class="input" id="catRev" name="c" maxlength="1000" placeholder="mis. Pilihan C dan D terlalu mirip."></textarea><p class="galat" id="gr" role="alert"></p><button class="btn merah penuh" type="submit">Kirim ke guru</button></form>');
        m.el.querySelector('#fr').onsubmit = ev => { ev.preventDefault(); const c = ev.target.c.value.trim(); if (c.length < 5) return (m.el.querySelector('#gr').textContent = 'Tulis catatan minimal 5 huruf.'); m.tutup(); putus(grup[+b.dataset.gi], ambil(b).items, 'REVISI', c); };
      }));
      CK.$$('[data-materi]').forEach(x => x.addEventListener('toggle', () => { const w = x.querySelector('.isi-materi'); if (x.open && !w.innerHTML) CK.pratinjauMateri(w, CK.materiDariBaris(grup[+x.dataset.materi].items[0].data)); }));
    }
    const tombol = (g, n) => '<div class="baris" style="margin-top:14px"><button type="button" class="btn hijau" data-setuju data-gi="' + g + '" data-n="' + n + '">' + ikon('check') + 'Setujui</button><button type="button" class="btn sek" data-revisi data-gi="' + g + '" data-n="' + n + '">' + ikon('edit') + 'Minta revisi</button></div>';
    const saran = (ent, r) => { const x = Object.assign({}, r); if (ent === 'Soal') x.opsi = CK.soalSeragam(r).opsi; const s = CK.berkas.saran(ent, x); return s.length ? '<div class="catat-kuning kecil" style="margin-top:12px"><b>Perlu dicek menurut kaidah TKA:</b><ul style="padding-left:18px">' + s.map(y => '<li>' + e(y) + '</li>').join('') + '</ul></div>' : ''; };
    muat();
  }, { peran: ADM });

  // ======================= SARAN (ADMIN) =======================
  CK.rute('/a/saran', function () {
    const isi = CK.layout('Kotak Saran', '#/a/saran');
    isi.innerHTML = '<div class="kerangka" style="height:240px"></div>';
    let st = 'Baru', kat = '';
    CK.swr('saranDaftar', 'saranDaftar', {}, 30e3, d => {
      if (!isi.isConnected) return;
      const gambar = () => {
        CK.setLencana('saran', d.saran.filter(s => s.status === 'Baru').length);
        const list = d.saran.filter(s => (!st || s.status === st) && (!kat || s.kategori === kat));
        isi.innerHTML = '<div class="stack"><div class="baris antara"><div class="tabs" id="tabS" style="flex:1">' + ['Baru', 'Dibaca', 'Ditindaklanjuti', ''].map(x => '<button data-s="' + x + '" class="' + (x === st ? 'on' : '') + '">' + (x || 'Semua') + ' (' + d.saran.filter(s => !x || s.status === x).length + ')</button>').join('') + '</div><select class="input" id="kat" style="width:auto"><option value="">Semua kategori</option>' + ['Materi', 'Soal', 'Tampilan', 'Lainnya'].map(k => '<option' + (k === kat ? ' selected' : '') + '>' + k + '</option>').join('') + '</select></div>' +
          (list.length ? list.map(s => CK.kartuSaran(s).replace(/<\/div>$/, '') + '<div class="baris" style="margin-top:12px">' + (s.status !== 'Dibaca' ? '<button class="btn sek kecil" data-st="Dibaca" data-id="' + e(s.id) + '">' + ikon('mata') + 'Tandai dibaca</button>' : '') + (s.status !== 'Ditindaklanjuti' ? '<button class="btn hijau kecil" data-st="Ditindaklanjuti" data-id="' + e(s.id) + '">' + ikon('check') + 'Ditindaklanjuti</button>' : '') + '<button class="btn teks kecil" data-tanggap="' + e(s.id) + '">' + ikon('msg') + 'Tanggapi</button></div></div>').join('') : '<div class="kartu kosong">' + ikon('inbox') + '<p>Tidak ada saran di kategori ini.</p></div>') + '</div>';
        CK.$('#tabS').onclick = ev => { const b = ev.target.closest('button'); if (b) { st = b.dataset.s; gambar(); } };
        CK.$('#kat').onchange = ev => { kat = ev.target.value; gambar(); };
        CK.$$('[data-st]').forEach(b => (b.onclick = () => ubah(b.dataset.id, { status: b.dataset.st })));
        CK.$$('[data-tanggap]').forEach(b => (b.onclick = () => {
          const s = d.saran.find(x => x.id === b.dataset.tanggap);
          const m = CK.modal('Tanggapan admin', '<p class="redup" style="margin-bottom:10px">' + e(s.isi) + '</p><form id="ft"><textarea class="input" name="t" maxlength="1000">' + e(s.tanggapan || '') + '</textarea><button class="btn penuh" style="margin-top:12px" type="submit">Simpan &amp; tandai ditindaklanjuti</button></form>');
          m.el.querySelector('#ft').onsubmit = ev => { ev.preventDefault(); m.tutup(); ubah(s.id, { status: 'Ditindaklanjuti', tanggapan: ev.target.t.value.trim() }); };
        }));
      };
      async function ubah(id, patch) {
        const s = d.saran.find(x => x.id === id); const lama = Object.assign({}, s);
        Object.assign(s, patch); gambar(); // optimistik
        try { await CK.api('saranTindak', Object.assign({ id }, patch)); CK.basikan('saranDaftar'); CK.basikan('adminDasbor'); }
        catch (err) { Object.assign(s, lama); gambar(); CK.toast(err.message, 'galat'); }
      }
      gambar();
    });
  }, { peran: ADM });

  // ======================= MASTER DATA =======================
  CK.rute('/a/master', function () {
    const isi = CK.layout('Master Data', '#/a/master');
    let tab = S.get('tabMaster', 'siswa');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    let D = null;
    const muat = paksa => { if (paksa) CK.basikan('masterData'); return CK.swr('masterData', 'masterData', {}, paksa ? 0 : 60e3, d => { D = d; gambar(); }); };
    const rbNama = id => { const r = D.rombel.find(x => x.rombel_id === id); return r ? r.nama : id; };
    let fRb = '', q = '';
    function gambar() {
      if (!isi.isConnected || !D) return;
      isi.innerHTML = '<div class="stack"><div class="tabs" id="tabM"><button data-t="siswa">Siswa (' + D.siswa.length + ')</button><button data-t="guru">Guru &amp; Penugasan (' + D.pengguna.length + ')</button><button data-t="rombel">Rombel (' + D.rombel.length + ')</button></div><div id="mIsi"></div></div>';
      CK.$$('#tabM button').forEach(b => { b.classList.toggle('on', b.dataset.t === tab); b.onclick = () => { tab = b.dataset.t; S.set('tabMaster', tab); gambar(); }; });
      ({ siswa: tabSiswa, guru: tabGuru, rombel: tabRombel })[tab]();
    }
    function tabSiswa() {
      const list = D.siswa.filter(s => (!fRb || s.rombel_id === fRb) && (!q || (s.nama + s.siswa_id).toLowerCase().indexOf(q) > -1)).sort((a, b) => a.rombel_id.localeCompare(b.rombel_id, 'id', { numeric: true }) || a.nama.localeCompare(b.nama));
      CK.$('#mIsi').innerHTML = '<div class="kartu"><div class="baris" style="margin-bottom:12px"><select class="input" id="fRb" style="width:auto"><option value="">Semua rombel</option>' + D.rombel.map(r => '<option value="' + e(r.rombel_id) + '"' + (r.rombel_id === fRb ? ' selected' : '') + '>' + e(r.nama) + '</option>').join('') + '</select><div class="cari">' + ikon('search') + '<input class="input" id="q" placeholder="Cari nama / NISN" value="' + e(q) + '"></div></div>' +
        '<div class="baris" style="margin-bottom:12px"><button class="btn kecil" id="impor">' + ikon('unggah') + 'Impor CSV</button><button class="btn sek kecil" id="tambah">' + ikon('plus') + 'Tambah siswa</button>' + (fRb ? '<button class="btn sek kecil" id="resetRb">' + ikon('kunci') + 'Reset PIN rombel ini</button>' : '') + '<button class="btn sek kecil" id="xls">' + ikon('unduh') + 'Excel</button></div>' +
        '<p class="kecil" style="margin-bottom:8px">' + list.length + ' siswa ditampilkan</p><div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Nama</th><th>NISN</th><th>Rombel</th><th>Status</th><th></th></tr></thead><tbody>' +
        list.slice(0, 400).map(s => '<tr><td class="utama-sel">' + e(s.nama) + '</td><td data-l="NISN">' + e(s.siswa_id) + '</td><td data-l="Rombel">' + e(rbNama(s.rombel_id)) + '</td><td data-l="Status">' + (s.aktif ? '<span class="pil hijau">Aktif</span>' : '<span class="pil abu">Nonaktif</span>') + '</td><td data-l=""><button class="btn teks kecil" data-edit="' + e(s.siswa_id) + '">' + ikon('edit') + 'Ubah</button><button class="btn teks kecil" data-reset="' + e(s.siswa_id) + '">' + ikon('kunci') + 'Reset PIN</button></td></tr>').join('') + '</tbody></table></div>' + (list.length > 400 ? '<p class="kecil">Menampilkan 400 pertama. Gunakan filter rombel atau pencarian.</p>' : '') + '</div>';
      CK.$('#fRb').onchange = ev => { fRb = ev.target.value; tabSiswa(); };
      CK.$('#q').oninput = ev => { q = ev.target.value.trim().toLowerCase(); const pos = ev.target.selectionStart; tabSiswa(); const n = CK.$('#q'); n.focus(); n.setSelectionRange(pos, pos); };
      CK.$('#impor').onclick = bukaImpor;
      CK.$('#tambah').onclick = () => editSiswa({ siswa_id: '', nama: '', rombel_id: fRb, aktif: true });
      CK.$('#xls').onclick = () => CK.ekspor.xlsx('Data_Siswa' + (fRb ? '_' + fRb : ''), [{ nama: 'Siswa', kolom: ['NISN', 'Nama', 'Rombel', 'Aktif'], baris: list.map(s => [s.siswa_id, s.nama, s.rombel_id, s.aktif ? 'Ya' : 'Tidak']) }]);
      const rr = CK.$('#resetRb'); if (rr) rr.onclick = async () => {
        const ids = D.siswa.filter(s => s.rombel_id === fRb && s.aktif).map(s => s.siswa_id);
        if (!(await CK.konfirmasi('Reset PIN ' + rbNama(fRb) + '?', 'PIN baru dibuat untuk ' + ids.length + ' siswa. PIN lama tidak berlaku dan siswa yang sedang masuk akan keluar.', 'Reset PIN', 'merah'))) return;
        const semua = [];
        for (let i = 0; i < ids.length; i += 60) semua.push(...(await CK.api('resetPin', { siswa_ids: ids.slice(i, i + 60) })).pinBaru);
        tampilPin(semua, 'PIN baru ' + rbNama(fRb));
      };
      CK.$$('[data-edit]').forEach(b => (b.onclick = () => editSiswa(D.siswa.find(s => s.siswa_id === b.dataset.edit))));
      CK.$$('[data-reset]').forEach(b => (b.onclick = async () => {
        const s = D.siswa.find(x => x.siswa_id === b.dataset.reset);
        if (!(await CK.konfirmasi('Reset PIN?', 'PIN baru untuk ' + s.nama + '. PIN lama tidak berlaku lagi.', 'Reset', 'merah'))) return;
        try { const r = await CK.api('resetPin', { siswa_id: s.siswa_id }); tampilPin(r.pinBaru, 'PIN baru'); } catch (err) { CK.toast(err.message, 'galat'); }
      }));
    }
    function editSiswa(s) {
      const baru = !s.siswa_id;
      const m = CK.modal(baru ? 'Tambah siswa' : 'Ubah siswa', '<form id="fs"><div class="medan"><label class="f">NISN (10 digit)</label><input class="input" name="nisn" inputmode="numeric" maxlength="10" value="' + e(s.siswa_id) + '"' + (baru ? '' : ' readonly') + '></div><div class="medan"><label class="f">Nama</label><input class="input" name="nama" value="' + e(s.nama) + '"></div><div class="medan"><label class="f">Rombel</label><select class="input" name="rb">' + D.rombel.map(r => '<option value="' + e(r.rombel_id) + '"' + (r.rombel_id === s.rombel_id ? ' selected' : '') + '>' + e(r.nama) + '</option>').join('') + '</select></div>' + (baru ? '' : '<label class="cek"><input type="checkbox" name="aktif"' + (s.aktif ? ' checked' : '') + '> Aktif</label>') + '<p class="galat" id="g"></p><button class="btn penuh" type="submit">Simpan</button></form>');
      m.el.querySelector('#fs').onsubmit = async ev => {
        ev.preventDefault(); const f = ev.target;
        try {
          const r = await CK.sibuk(f.querySelector('button'), () => CK.api('siswaSimpan', { data: { siswa_id: f.nisn.value, nama: f.nama.value, rombel_id: f.rb.value, aktif: baru ? true : f.aktif.checked } }));
          m.tutup(); if (r.galat && r.galat.length) return CK.toast(r.galat[0], 'galat');
          if (r.pinBaru && r.pinBaru.length) tampilPin(r.pinBaru, 'Siswa baru'); else CK.toast('Tersimpan.', 'sukses');
          muat(true);
        } catch (err) { m.el.querySelector('#g').textContent = err.message; }
      };
    }
    function bukaImpor() {
      const m = CK.modal('Impor siswa dari CSV', '<p class="redup kecil">Kolom: <b>nisn, nama, rombel</b> (baris judul boleh ada). NISN yang kehilangan angka 0 di depan karena Excel (8–9 digit) otomatis dilengkapi. Pemisah koma atau titik koma. Siswa yang sudah ada diperbarui nama/rombelnya, PIN-nya tidak diubah. Siswa baru mendapat PIN acak yang ditampilkan SEKALI.</p>' +
        '<div class="medan" style="margin-top:12px"><input type="file" accept=".csv,text/csv,text/plain" id="file" class="input"></div><div class="medan"><label class="f">atau tempel isi CSV</label><textarea class="input" id="teks" placeholder="nisn,nama,rombel&#10;0012345678,Ani Lestari,7A"></textarea></div><div id="pindai"></div><p class="galat" id="gi"></p><div class="baris"><button class="btn sek" id="cek">' + ikon('search') + 'Pindai</button><button class="btn" id="go" disabled>' + ikon('unggah') + 'Impor</button></div>', { lebar: true });
      let rows = [];
      m.el.querySelector('#file').onchange = ev => { const fl = ev.target.files[0]; if (!fl) return; const rd = new FileReader(); rd.onload = () => (m.el.querySelector('#teks').value = rd.result); rd.readAsText(fl); };
      m.el.querySelector('#cek').onclick = () => {
        rows = urai(m.el.querySelector('#teks').value);
        const rbAda = new Set(D.rombel.map(r => r.rombel_id));
        const ada = new Set(D.siswa.map(s => s.siswa_id));
        const salah = rows.map((r, i) => (r.nisn.length !== 10 ? 'Baris ' + (i + 1) + ': NISN harus 10 digit' : !rbAda.has(r.rombel_id) ? 'Baris ' + (i + 1) + ': rombel "' + r.rombel_id + '" tidak dikenal' : r.nama.length < 2 ? 'Baris ' + (i + 1) + ': nama kosong' : '')).filter(Boolean);
        const valid = rows.filter(r => r.nisn.length === 10 && rbAda.has(r.rombel_id) && r.nama.length >= 2);
        const baru = valid.filter(r => !ada.has(r.nisn)).length;
        m.el.querySelector('#pindai').innerHTML = '<div class="kartu" style="background:var(--t-biru);margin-bottom:12px"><b>Hasil pindai:</b> ' + rows.length + ' baris · ' + baru + ' siswa baru · ' + (valid.length - baru) + ' diperbarui · ' + salah.length + ' bermasalah' + (salah.length ? '<ul style="margin-top:6px;padding-left:18px" class="kecil">' + salah.slice(0, 8).map(x => '<li>' + e(x) + '</li>').join('') + '</ul>' : '') + '</div>';
        m.el.querySelector('#go').disabled = !rows.length;
      };
      m.el.querySelector('#go').onclick = ev => CK.sibuk(ev.currentTarget, async () => {
        const pin = [], galat = []; let tambah = 0, ubah = 0;
        for (let i = 0; i < rows.length; i += 150) {
          ev.currentTarget.innerHTML = 'Mengimpor ' + Math.min(i + 150, rows.length) + '/' + rows.length + '…';
          const r = await CK.api('siswaImpor', { rows: rows.slice(i, i + 150) });
          pin.push(...r.pinBaru); galat.push(...r.galat.map(g => g.replace(/Baris (\d+)/, (_, n) => 'Baris ' + (+n + i)))); tambah += r.tambah; ubah += r.ubah;
        }
        m.tutup();
        CK.toast(tambah + ' siswa baru, ' + ubah + ' diperbarui' + (galat.length ? ', ' + galat.length + ' dilewati' : ''), galat.length ? 'galat' : 'sukses');
        if (pin.length) tampilPin(pin, 'PIN siswa baru');
        muat(true);
      }, 'Mengimpor…');
    }
    function urai(teks) {
      const baris = String(teks || '').replace(/\r/g, '').split('\n').map(l => l.trim()).filter(Boolean);
      if (!baris.length) return [];
      const pem = (baris[0].match(/;/g) || []).length > (baris[0].match(/,/g) || []).length ? ';' : ',';
      const pecah = l => { const out = []; let cur = '', kutip = false; for (const ch of l) { if (ch === '"') kutip = !kutip; else if (ch === pem && !kutip) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map(x => x.trim()); };
      let rows = baris.map(pecah);
      let iN = 0, iNm = 1, iR = 2;
      const h = rows[0].map(x => x.toLowerCase());
      if (h.some(x => /nisn|nama|rombel|kelas/.test(x))) { iN = h.findIndex(x => /nisn/.test(x)); iNm = h.findIndex(x => /nama/.test(x)); iR = h.findIndex(x => /rombel|kelas/.test(x)); rows = rows.slice(1); }
      return rows.map(r => ({ nisn: (n => (n.length >= 8 && n.length < 10 ? n.padStart(10, '0') : n))(String(r[iN] || '').replace(/\D/g, '')), nama: String(r[iNm] || '').trim(), rombel_id: String(r[iR] || '').toUpperCase().replace(/\s+|KELAS/g, '') })).filter(r => r.nisn.replace(/0/g, '') || r.nama);
    }
    function tampilPin(list, judul) {
      const m = CK.modal(judul + ' (' + list.length + ')', '<div class="kartu" style="background:var(--t-oranye);margin-bottom:12px"><b>Penting:</b> PIN hanya ditampilkan sekali. Unduh atau cetak sekarang, lalu bagikan lewat wali kelas.</div><div class="baris" style="margin-bottom:12px"><button class="btn" id="pdfPin">' + ikon('cetak') + 'Unduh PDF</button><button class="btn sek" id="xlsPin">' + ikon('unduh') + 'Excel</button></div><div class="tabel-wrap" style="max-height:50vh;overflow:auto"><table class="tabel"><thead><tr><th>NISN</th><th>Nama</th><th>Rombel</th><th>PIN</th></tr></thead><tbody>' + list.map(p => '<tr><td>' + e(p.nisn) + '</td><td>' + e(p.nama) + '</td><td>' + e(p.rombel) + '</td><td><b style="font-family:monospace;font-size:15px">' + e(p.pin) + '</b></td></tr>').join('') + '</tbody></table></div>', { lebar: true });
      const kol = ['NISN', 'Nama', 'Rombel', 'PIN'], data = list.map(p => [p.nisn, p.nama, p.rombel, p.pin]);
      m.el.querySelector('#pdfPin').onclick = () => CK.ekspor.pdf({ judul: 'Kartu PIN Siswa — CENDEKIA', sub: 'Rahasia. Bagikan ke masing-masing siswa. Masuk di menu Masuk Resmi dengan NISN + PIN.', kolom: kol, baris: data, namaFile: 'PIN_Siswa_' + Date.now() });
      m.el.querySelector('#xlsPin').onclick = () => CK.ekspor.xlsx('PIN_Siswa_' + Date.now(), [{ nama: 'PIN', kolom: kol, baris: data }]);
    }
    function tabGuru() {
      const tugas = uid => D.penugasan.filter(p => p.user_id === uid).map(p => p.rombel_id);
      CK.$('#mIsi').innerHTML = '<div class="kartu"><div class="baris" style="margin-bottom:12px"><button class="btn kecil" id="tambahG">' + ikon('plus') + 'Tambah akun guru/admin</button></div><div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Rombel diampu</th><th>Status</th><th></th></tr></thead><tbody>' +
        D.pengguna.map(u => '<tr><td class="utama-sel">' + e(u.nama) + '</td><td data-l="Email">' + e(u.email) + '</td><td data-l="Peran">' + u.peran.split(',').map(p => '<span class="pil ' + (p === 'ADMIN' ? 'ungu' : '') + '">' + e(p) + '</span>').join(' ') + '</td><td data-l="Rombel">' + (tugas(u.user_id).map(e).join(', ') || '<span class="redup">—</span>') + '</td><td data-l="Status">' + (u.aktif ? '<span class="pil hijau">Aktif</span>' : '<span class="pil abu">Nonaktif</span>') + '</td><td data-l=""><button class="btn teks kecil" data-tugas="' + e(u.user_id) + '">' + ikon('users') + 'Penugasan</button><button class="btn teks kecil" data-ubah="' + e(u.user_id) + '">' + ikon('edit') + 'Ubah</button><button class="btn teks kecil" data-rs="' + e(u.user_id) + '">' + ikon('kunci') + 'Reset sandi</button></td></tr>').join('') + '</tbody></table></div></div>';
      CK.$('#tambahG').onclick = () => editGuru({ user_id: '', nama: '', email: '', peran: 'GURU', aktif: true });
      CK.$$('[data-ubah]').forEach(b => (b.onclick = () => editGuru(D.pengguna.find(u => u.user_id === b.dataset.ubah))));
      CK.$$('[data-rs]').forEach(b => (b.onclick = async () => {
        const u = D.pengguna.find(x => x.user_id === b.dataset.rs);
        if (!(await CK.konfirmasi('Reset sandi?', 'Sandi baru akan dibuat untuk ' + u.email + '.', 'Reset', 'merah'))) return;
        try { const r = await CK.api('resetSandi', { user_id: u.user_id }); tampilSandi(r.akun); } catch (err) { CK.toast(err.message, 'galat'); }
      }));
      CK.$$('[data-tugas]').forEach(b => (b.onclick = () => {
        const u = D.pengguna.find(x => x.user_id === b.dataset.tugas);
        const pilih = new Set(tugas(u.user_id));
        const grup = { 7: [], 8: [], 9: [] }; D.rombel.forEach(r => (grup[r.jenjang] = grup[r.jenjang] || []).push(r));
        const m = CK.modal('Penugasan ' + u.nama, '<p class="redup kecil" style="margin-bottom:10px">Guru hanya melihat laporan & saran dari rombel yang dicentang (tahun ajaran aktif).</p><form id="ft">' + Object.keys(grup).map(j => '<div style="margin-bottom:10px"><b>Kelas ' + j + '</b><div class="chips" style="flex-wrap:wrap;margin-top:6px">' + grup[j].map(r => '<label class="chip' + (pilih.has(r.rombel_id) ? ' on' : '') + '" style="display:inline-flex;align-items:center"><input type="checkbox" value="' + e(r.rombel_id) + '" class="sr"' + (pilih.has(r.rombel_id) ? ' checked' : '') + '>' + e(r.nama) + '</label>').join('') + '</div></div>').join('') + '<button class="btn penuh" type="submit">Simpan penugasan</button></form>', { tanpaFokus: true });
        m.el.querySelectorAll('label.chip input').forEach(i => (i.onchange = () => i.parentElement.classList.toggle('on', i.checked)));
        m.el.querySelector('#ft').onsubmit = async ev => {
          ev.preventDefault();
          const ids = Array.from(ev.target.querySelectorAll('input:checked')).map(i => i.value);
          try { await CK.sibuk(ev.target.querySelector('button'), () => CK.api('penugasanSimpan', { user_id: u.user_id, rombel_ids: ids })); m.tutup(); CK.toast('Penugasan disimpan.', 'sukses'); muat(true); } catch (err) { CK.toast(err.message, 'galat'); }
        };
      }));
    }
    function editGuru(u) {
      const baru = !u.user_id;
      const peran = u.peran.split(',');
      const m = CK.modal(baru ? 'Tambah akun' : 'Ubah akun', '<form id="fg"><div class="medan"><label class="f">Nama</label><input class="input" name="nama" value="' + e(u.nama) + '"></div><div class="medan"><label class="f">Email</label><input class="input" type="email" name="email" value="' + e(u.email) + '"></div><div class="medan"><label class="f">Peran</label><label class="cek"><input type="checkbox" name="guru"' + (peran.indexOf('GURU') > -1 ? ' checked' : '') + '> Guru mapel</label><label class="cek"><input type="checkbox" name="admin"' + (peran.indexOf('ADMIN') > -1 ? ' checked' : '') + '> Admin</label></div>' + (baru ? '' : '<label class="cek"><input type="checkbox" name="aktif"' + (u.aktif ? ' checked' : '') + '> Aktif</label>') + '<p class="galat" id="g"></p><button class="btn penuh" type="submit">Simpan</button></form>');
      m.el.querySelector('#fg').onsubmit = async ev => {
        ev.preventDefault(); const f = ev.target;
        const pr = [f.guru.checked ? 'GURU' : '', f.admin.checked ? 'ADMIN' : ''].filter(Boolean).join(',') || 'GURU';
        try {
          const r = await CK.sibuk(f.querySelector('button'), () => CK.api('penggunaSimpan', { data: { user_id: u.user_id, nama: f.nama.value, email: f.email.value, peran: pr, aktif: baru ? true : f.aktif.checked } }));
          m.tutup(); if (r.akun) tampilSandi(r.akun); else CK.toast(r.pesan, 'sukses'); muat(true);
        } catch (err) { m.el.querySelector('#g').textContent = err.message; }
      };
    }
    function tampilSandi(a) { CK.modal('Sandi akun', '<div class="kartu" style="background:var(--t-oranye)"><b>Catat sekarang — hanya tampil sekali.</b></div><p style="margin-top:12px">Email: <b>' + e(a.email) + '</b></p><p>Sandi: <b style="font-family:monospace;font-size:18px">' + e(a.sandi) + '</b></p><p class="kecil" style="margin-top:8px">Minta pengguna mengganti sandi setelah masuk (menu avatar → Ganti sandi).</p>'); }
    function tabRombel() {
      CK.$('#mIsi').innerHTML = '<div class="kartu"><div class="baris" style="margin-bottom:12px"><button class="btn kecil" id="tambahR">' + ikon('plus') + 'Tambah rombel</button></div><div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>ID</th><th>Nama</th><th class="angka">Jenjang</th><th>Tahun ajaran</th><th class="angka">Siswa</th><th>Status</th><th></th></tr></thead><tbody>' +
        D.rombel.slice().sort((a, b) => a.rombel_id.localeCompare(b.rombel_id, 'id', { numeric: true })).map(r => '<tr><td class="utama-sel">' + e(r.rombel_id) + '</td><td data-l="Nama">' + e(r.nama) + '</td><td data-l="Jenjang" class="angka">' + e(r.jenjang) + '</td><td data-l="Tahun ajaran">' + e(r.tahun_ajaran) + '</td><td data-l="Siswa" class="angka">' + D.siswa.filter(s => s.rombel_id === r.rombel_id && s.aktif).length + '</td><td data-l="Status">' + (r.aktif ? '<span class="pil hijau">Aktif</span>' : '<span class="pil abu">Nonaktif</span>') + '</td><td data-l=""><button class="btn teks kecil" data-r="' + e(r.rombel_id) + '">' + ikon('edit') + 'Ubah</button></td></tr>').join('') + '</tbody></table></div></div>';
      const ed = r => {
        const baru = !r;
        r = r || { rombel_id: '', nama: '', jenjang: '7', tahun_ajaran: D.pengaturan.tahun_ajaran, aktif: true };
        const m = CK.modal(baru ? 'Tambah rombel' : 'Ubah rombel', '<form id="fr"><div class="grid g2"><div><label class="f">ID (mis. 7A)</label><input class="input" name="id" value="' + e(r.rombel_id) + '"' + (baru ? '' : ' readonly') + '></div><div><label class="f">Jenjang</label><select class="input" name="j">' + ['7', '8', '9'].map(j => '<option' + (j === r.jenjang ? ' selected' : '') + '>' + j + '</option>').join('') + '</select></div></div><div class="medan" style="margin-top:12px"><label class="f">Nama</label><input class="input" name="nama" value="' + e(r.nama) + '"></div><div class="medan"><label class="f">Tahun ajaran</label><input class="input" name="ta" value="' + e(r.tahun_ajaran) + '"></div><label class="cek"><input type="checkbox" name="aktif"' + (r.aktif ? ' checked' : '') + '> Aktif</label><p class="galat" id="g"></p><button class="btn penuh" type="submit">Simpan</button></form>');
        m.el.querySelector('#fr').onsubmit = async ev => {
          ev.preventDefault(); const f = ev.target;
          try { await CK.sibuk(f.querySelector('button'), () => CK.api('rombelSimpan', { data: { rombel_id: f.id.value, jenjang: f.j.value, nama: f.nama.value, tahun_ajaran: f.ta.value, aktif: f.aktif.checked } })); m.tutup(); CK.toast('Rombel disimpan.', 'sukses'); muat(true); CK.muatBoot(); } catch (err) { m.el.querySelector('#g').textContent = err.message; }
        };
      };
      CK.$('#tambahR').onclick = () => ed(null);
      CK.$$('[data-r]').forEach(b => (b.onclick = () => ed(D.rombel.find(r => r.rombel_id === b.dataset.r))));
    }
    muat(false);
  }, { peran: ADM });

  // ======================= PAKET SIMULASI =======================
  const PENUH = 30;
  CK.rute('/a/paket', function () {
    const isi = CK.layout('Paket Simulasi', '#/a/paket', { aksi: '<a class="btn kecil" href="#/a/paket/baru">' + ikon('plus') + '<span>Paket baru</span></a>' });
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    const muat = () => CK.api('paketDaftar', {}).then(d => gambar(d.paket)).catch(CK.tampilGalat);
    function gambar(P) {
      if (!isi.isConnected) return;
      const now = Date.now();
      isi.innerHTML = '<div class="stack">' + (P.length ? P.slice().reverse().map(p => {
        const st = p.status !== 'Aktif' ? [p.status === 'Draf' ? 'Draf' : 'Nonaktif', 'abu'] : p.buka && new Date(p.buka) > now ? ['Belum dibuka', 'oranye'] : p.tutup && new Date(p.tutup) < now ? ['Sudah ditutup', 'abu'] : ['Dibuka', 'hijau'];
        return '<section class="kartu"><div class="baris antara" style="align-items:flex-start"><div><span class="pil ' + st[1] + '">' + st[0] + '</span><h2 style="font-size:19px;margin-top:8px">' + e(p.judul) + '</h2><p class="kecil">' + p.siap + ' dari ' + PENUH + ' soal · ' + (p.durasi_menit ? p.durasi_menit + ' menit' : 'tanpa batas waktu') + ' · maksimal ' + p.maks_percobaan + ' kali · dikerjakan ' + p.hasil + ' kali</p><p class="kecil">Rombel: ' + (e(p.rombel_target.join(', ')) || 'belum dipilih') + '</p><p class="kecil">' + (p.buka ? 'Buka ' + CK.tglJam(p.buka) : 'Buka sejak diaktifkan') + ' · ' + (p.tutup ? 'tutup ' + CK.tglJam(p.tutup) : 'tanpa batas tutup') + '</p>' +
          (p.status === 'Aktif' && p.siap < PENUH ? '<p class="catat-merah" style="margin-top:8px">Ada soal yang tidak lagi tayang. Buka paket ini dan ganti soalnya.</p>' : '') + '</div><div class="baris"><a class="btn sek kecil" href="#/a/paket/' + e(p.paket_id) + '">' + ikon('edit') + 'Ubah</a>' + (p.siap ? '<a class="btn sek kecil" href="#/kerjakan/' + e(p.paket_id) + '">' + ikon('mata') + 'Uji coba</a>' : '') + '<button type="button" class="btn teks kecil" style="color:var(--merah)" data-hp="' + e(p.paket_id) + '">' + ikon('sampah') + 'Hapus</button></div></div></section>';
      }).join('') : '<div class="kartu kosong">' + ikon('clip') + '<p>Belum ada paket. Pilih 30 soal dari bank soal untuk membuat paket pertama.</p><a class="btn" style="margin-top:12px" href="#/a/paket/baru">Buat paket</a></div>') + '</div>';
      CK.$$('[data-hp]').forEach(b => (b.onclick = async () => {
        const p = P.find(x => x.paket_id === b.dataset.hp);
        if (!(await CK.konfirmasi('Hapus paket?', p.hasil ? 'Paket ini sudah dikerjakan siswa, jadi hanya dinonaktifkan. Nilainya tetap tersimpan.' : 'Paket dihapus. Soalnya tetap ada di bank soal.', p.hasil ? 'Nonaktifkan' : 'Hapus', 'merah'))) return;
        try { const r = await CK.api('paketHapus', { paket_id: p.paket_id }); CK.toast(r.pesan, 'sukses'); muat(); } catch (err) { CK.toast(err.message, 'galat'); }
      }));
    }
    muat();
  }, { peran: ADM });

  const lokal = iso => { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return ''; const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); };
  CK.rute('/a/paket/:id', function (prm) {
    const isi = CK.layout(prm.id === 'baru' ? 'Paket Baru' : 'Ubah Paket', '#/a/paket', { aksi: '<a class="btn sek kecil" href="#/a/paket">' + ikon('kiri') + 'Kembali</a>' });
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    Promise.all([CK.api('paketDaftar', {}), CK.api('bankSoal', {}), CK.data || CK.muatBoot()]).then(([pd, B]) => {
      if (!isi.isConnected) return;
      const p = prm.id === 'baru' ? { paket_id: '', judul: '', soal_ids: [], durasi_menit: 75, acak: true, rombel_target: [], buka: '', tutup: '', maks_percobaan: +CK.cfg('maks_percobaan_default') || 1, status: 'Draf', hasil: 0 } : pd.paket.find(x => x.paket_id === prm.id);
      if (!p) { isi.innerHTML = '<div class="kartu kosong">Paket tidak ditemukan.</div>'; return; }
      const bank = B.soal.map(CK.soalSeragam), stim = Object.fromEntries(B.stimulus.map(s => [s.id, s])), ada = new Set(bank.map(s => s.id)), rombel = CK.data.rombel, kunci = p.hasil > 0;
      const pilih = new Set(p.soal_ids.filter(id => ada.has(id))), rb = new Set(p.rombel_target), hilang = p.soal_ids.length - pilih.size;
      const dipakai = {}; pd.paket.forEach(x => { if (x.paket_id !== p.paket_id) x.soal_ids.forEach(id => (dipakai[id] = x.judul)); });
      const per = {}; bank.forEach(s => (per[s.stimulus] = per[s.stimulus] || []).push(s));
      let q = '', fa = '', fb = '', hanya = false;
      const jenjang = Array.from(new Set(rombel.map(r => r.jenjang)));
      isi.innerHTML = '<form class="stack" id="fp"><section class="kartu"><div class="grid g2"><div><label class="f" for="pJ">Judul paket</label><input class="input" id="pJ" name="judul" maxlength="120" value="' + e(p.judul) + '" placeholder="mis. Simulasi TKA 1"></div><div class="grid g2"><div><label class="f" for="pD">Waktu (menit)</label><input class="input" id="pD" type="number" min="0" name="durasi" value="' + e(p.durasi_menit) + '"></div><div><label class="f" for="pM">Maksimal mengerjakan</label><input class="input" id="pM" type="number" min="1" max="10" name="maks" value="' + e(p.maks_percobaan) + '"></div></div><div><label class="f" for="pB">Dibuka (kosongkan bila langsung)</label><input class="input" id="pB" type="datetime-local" name="buka" value="' + lokal(p.buka) + '"></div><div><label class="f" for="pT">Ditutup (boleh kosong)</label><input class="input" id="pT" type="datetime-local" name="tutup" value="' + lokal(p.tutup) + '"></div></div>' +
        '<p class="f" style="margin-top:14px">Rombel yang mengerjakan</p><div class="chips" style="flex-wrap:wrap" id="rbC">' + rombel.map(r => '<button type="button" class="chip" data-rb="' + e(r.id) + '">' + e(r.nama) + '</button>').join('') + '</div><div class="baris" style="margin-top:6px">' + jenjang.map(j => '<button type="button" class="btn teks kecil" data-jj="' + e(j) + '">Semua kelas ' + e(j) + '</button>').join('') + '</div><label class="cek" style="margin-top:8px"><input type="checkbox" name="acak"' + (p.acak ? ' checked' : '') + '> Acak urutan untuk setiap siswa. Soal dari teks yang sama tetap berurutan.</label></section>' +
        '<section class="kartu"><h2 style="font-size:19px">Pilih 30 soal</h2>' + (kunci ? '<p class="catat-kuning" style="margin:10px 0">Paket ini sudah dikerjakan siswa, jadi soalnya tidak bisa diganti. Jadwal dan rombel masih bisa diubah.</p>' : '') + (hilang ? '<p class="catat-merah" style="margin:10px 0">' + hilang + ' soal dilepas dari pilihan karena tidak lagi tayang.</p>' : '') +
        (bank.length ? '<div class="saring" style="margin:12px 0"><div><label class="f" for="pQ">Cari</label><input class="input" id="pQ" placeholder="Judul teks atau pertanyaan"></div><div><label class="f" for="pA">Kemampuan</label><select class="input" id="pA"><option value="">Semua</option>' + ['T', 'I', 'E'].map(a => '<option value="' + a + '">' + e(CK.ASPEK[a]) + '</option>').join('') + '</select></div><div><label class="f" for="pBt">Bentuk</label><select class="input" id="pBt"><option value="">Semua</option>' + Object.keys(CK.BENTUK).map(b => '<option value="' + b + '">' + e(CK.BENTUK[b]) + '</option>').join('') + '</select></div></div><label class="cek"><input type="checkbox" id="pH"> Tampilkan yang sudah dipilih saja</label><div id="bank"></div>' : '<p class="kosong">Bank soal masih kosong. <a href="#/g/konten">Impor atau tulis soal dulu</a>.</p>') + '</section>' +
        '<div class="bar-lengket kartu"><div class="baris antara"><div class="baris"><span class="hitung" id="nS" role="status"></span><div class="komposisi" id="komp"></div></div><div class="baris"><button type="submit" class="btn sek" value="' + (p.status === 'Aktif' ? 'Nonaktif' : 'Draf') + '">' + (p.status === 'Aktif' ? 'Nonaktifkan' : 'Simpan draf') + '</button><button type="submit" class="btn" value="Aktif" id="aktif">' + (p.status === 'Aktif' ? 'Simpan perubahan' : 'Aktifkan paket') + '</button></div></div><p class="galat" id="gp" role="alert"></p></div></form>';
      const f = CK.$('#fp');
      const hitung = () => {
        const l = bank.filter(s => pilih.has(s.id)), j = fn => l.filter(fn).length;
        CK.$('#nS').textContent = pilih.size + '/' + PENUH; CK.$('#nS').classList.toggle('pas', pilih.size === PENUH);
        CK.$('#komp').innerHTML = ['T', 'I', 'E'].map(a => '<span>' + e(CK.ASPEK[a]) + ' <b>' + j(s => s.aspek === a) + '</b></span>').concat([['PG', 'PG'], ['PGK', 'PG kompleks'], ['KATEGORI', 'Kategori']].map(b => '<span>' + b[1] + ' <b>' + j(s => s.bentuk === b[0]) + '</b></span>'), '<span>Teks <b>' + new Set(l.map(s => s.stimulus)).size + '</b></span>').join('');
        CK.$('#aktif').disabled = pilih.size !== PENUH;
      };
      const chip = () => CK.$$('#rbC [data-rb]').forEach(c => { const on = rb.has(c.dataset.rb); c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); });
      function gambarBank() {
        const w = CK.$('#bank'); if (!w) return;
        const k = q.toLowerCase();
        const html = Object.keys(per).map(id => {
          const t = stim[id] || { judul: id, isi: '' }, l = per[id].filter(s => (!fa || s.aspek === fa) && (!fb || s.bentuk === fb) && (!hanya || pilih.has(s.id)) && (!k || (t.judul + ' ' + s.tanya).toLowerCase().indexOf(k) > -1));
          if (!l.length) return '';
          return '<div style="border-top:1px solid var(--garis);padding:14px 0"><div class="baris antara"><div><h3>' + e(t.judul) + '</h3><p class="kecil">' + per[id].filter(s => pilih.has(s.id)).length + ' dari ' + per[id].length + ' soal dipilih</p></div>' + (kunci ? '' : '<button type="button" class="btn sek kecil" data-grup="' + e(id) + '">' + (l.every(s => pilih.has(s.id)) ? 'Lepas semua' : 'Pilih semua') + '</button>') + '</div>' + l.map(s => '<div class="baris" style="align-items:flex-start;flex-wrap:nowrap;margin-top:8px"><label style="padding:8px 4px;cursor:pointer"><input type="checkbox" data-s="' + e(s.id) + '"' + (pilih.has(s.id) ? ' checked' : '') + (kunci ? ' disabled' : '') + '><span class="sr">Pilih: ' + e(s.tanya) + '</span></label><details style="flex:1;min-width:0"><summary style="cursor:pointer;padding:8px 0"><span class="pil ' + s.aspek + '">' + e(CK.ASPEK[s.aspek]) + '</span> <span class="kecil">' + e(CK.BENTUK[s.bentuk]) + (dipakai[s.id] ? ' · sudah ada di ' + e(dipakai[s.id]) : '') + '</span><br>' + e(s.tanya) + '</summary><div data-lihat="' + e(s.id) + '"></div></details></div>').join('') + '</div>';
        }).join('');
        w.innerHTML = html || '<p class="kosong">Tidak ada soal yang cocok.</p>';
        w.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { const x = d.querySelector('[data-lihat]'); if (d.open && !x.innerHTML) { const s = bank.find(y => y.id === x.dataset.lihat); x.innerHTML = CK.pratinjauKonten('Soal', { stimulus_id: s.stimulus, subkompetensi: s.sk, bentuk: s.bentuk, pertanyaan: s.tanya, opsi: s.opsi, kategori: JSON.stringify(s.kategori), kunci: s.kunci, pembahasan: s.bahas }, { stimulus: stim[s.stimulus] }); } }));
      }
      const tambah = id => { if (pilih.size >= PENUH) { CK.toast('Sudah 30 soal. Lepas satu soal dulu untuk menggantinya.', 'galat'); return false; } pilih.add(id); return true; };
      if (bank.length) {
        CK.$('#pQ').oninput = ev => { q = ev.target.value.trim(); gambarBank(); }; CK.$('#pA').onchange = ev => { fa = ev.target.value; gambarBank(); }; CK.$('#pBt').onchange = ev => { fb = ev.target.value; gambarBank(); }; CK.$('#pH').onchange = ev => { hanya = ev.target.checked; gambarBank(); };
        CK.$('#bank').addEventListener('change', ev => { const id = ev.target.dataset.s; if (!id) return; if (!ev.target.checked) pilih.delete(id); else if (!tambah(id)) ev.target.checked = false; hitung(); });
        CK.$('#bank').addEventListener('click', ev => { const b = ev.target.closest('[data-grup]'); if (!b) return; const l = Array.from(b.closest('div[style]').parentElement.querySelectorAll('[data-s]')).map(x => x.dataset.s).filter(id => per[b.dataset.grup].some(s => s.id === id)); if (l.every(id => pilih.has(id))) l.forEach(id => pilih.delete(id)); else l.every(id => pilih.has(id) || tambah(id)); hitung(); gambarBank(); const nb = CK.$('[data-grup="' + b.dataset.grup + '"]'); if (nb) nb.focus({ preventScroll: true }); });
      }
      CK.$('#rbC').onclick = ev => { const c = ev.target.closest('[data-rb]'); if (!c) return; rb.has(c.dataset.rb) ? rb.delete(c.dataset.rb) : rb.add(c.dataset.rb); chip(); };
      CK.$$('[data-jj]').forEach(b => (b.onclick = () => { const l = rombel.filter(r => String(r.jenjang) === b.dataset.jj), semua = l.every(r => rb.has(r.id)); l.forEach(r => (semua ? rb.delete(r.id) : rb.add(r.id))); chip(); }));
      chip(); hitung(); gambarBank();
      f.onsubmit = async ev => {
        ev.preventDefault(); CK.$('#gp').textContent = '';
        const btn = ev.submitter || CK.$('#aktif');
        // Soal disimpan berurutan per teks. Paket yang sudah dikerjakan mempertahankan urutan aslinya.
        const soal = kunci ? p.soal_ids : [].concat(...Object.values(per)).map(s => s.id).filter(id => pilih.has(id));
        const iso = v => (v ? new Date(v).toISOString() : '');
        const data = { paket_id: p.paket_id, judul: f.judul.value, status: btn.value, soal_ids: soal, durasi_menit: +f.durasi.value, maks_percobaan: +f.maks.value, acak: f.acak.checked, rombel_target: Array.from(rb), buka: iso(f.buka.value), tutup: iso(f.tutup.value) };
        try { await CK.sibuk(btn, async () => { const r = await CK.api('paketSimpan', { data }); CK.toast(r.pesan, 'sukses'); CK.go('#/a/paket'); }, 'Menyimpan…'); } catch (err) { CK.$('#gp').textContent = err.message; }
      };
    }).catch(CK.tampilGalat);
  }, { peran: ADM });

  // ======================= PENGATURAN =======================
  CK.rute('/a/pengaturan', function () {
    const isi = CK.layout('Pengaturan', '#/a/pengaturan');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    CK.api('masterData', {}).then(d => {
      if (!isi.isConnected) return;
      const c = d.pengaturan;
      const med = (k, label, tipe, bantu) => '<div class="medan"><label class="f">' + label + '</label>' + (tipe === 'area' ? '<textarea class="input" name="' + k + '">' + e(c[k]) + '</textarea>' : '<input class="input" type="' + (tipe || 'text') + '" name="' + k + '" value="' + e(c[k]) + '">') + (bantu ? '<div class="bantu">' + bantu + '</div>' : '') + '</div>';
      isi.innerHTML = '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));align-items:start"><form class="kartu" id="fc"><h3 style="margin-bottom:12px">Waktu aktif dan simulasi</h3>' + med('idle_detik', 'Batas diam (detik)', 'number', 'Penghitung waktu aktif berhenti bila tidak ada interaksi selama ini (15–600).') + med('heartbeat_detik', 'Interval kirim (detik)', 'number', 'Ringkasan waktu aktif dikirim tiap interval ini (30–600). Lebih besar = lebih hemat kuota server.') + med('maks_percobaan_default', 'Maksimal percobaan bawaan', 'number') +
        '<h3 style="margin:18px 0 12px">Sekolah</h3>' + med('nama_sekolah', 'Nama sekolah') + med('tahun_ajaran', 'Tahun ajaran aktif', 'text', 'Penugasan guru mengikuti tahun ajaran ini.') + med('pengumuman', 'Pengumuman beranda siswa', 'area', 'Satu pengumuman per baris.') + '<button class="btn penuh" type="submit">' + ikon('check') + 'Simpan pengaturan</button></form>' +
        '<div class="stack"><div class="kartu"><h3>Keamanan</h3><p class="kecil" style="margin-top:6px">Kunci sesi HMAC, ID spreadsheet, dan folder Drive tersimpan di <b>Script Properties</b> server, tidak di kode maupun di peramban. Token sesi berlaku 3 jam (siswa) dan 8 jam (guru/admin).</p></div>' +
        '<div class="kartu"><h3>Perangkat ini</h3><p class="kecil" style="margin:6px 0 12px">Versi aplikasi ' + CK.VERSI + '. Bila tampilan terasa usang, bersihkan cache lokal.</p><button class="btn sek" id="bersih">' + ikon('segar') + 'Bersihkan cache perangkat</button></div></div></div>';
      CK.$('#fc').onsubmit = async ev => {
        ev.preventDefault(); const f = ev.target; const data = {};
        ['idle_detik', 'heartbeat_detik', 'maks_percobaan_default', 'nama_sekolah', 'tahun_ajaran', 'pengumuman'].forEach(k => (data[k] = f[k].value));
        try { await CK.sibuk(f.querySelector('button'), () => CK.api('pengaturanSimpan', { data })); CK.toast('Pengaturan disimpan.', 'sukses'); CK.muatBoot(); CK.basikan('masterData'); } catch (err) { CK.toast(err.message, 'galat'); }
      };
      CK.$('#bersih').onclick = () => { S.hapusAwalan('swr:'); S.del('boot'); CK.toast('Cache dibersihkan.', 'sukses'); setTimeout(() => location.reload(), 600); };
    }).catch(CK.tampilGalat);
  }, { peran: ADM });

  // ======================= MENU AKUN (klik avatar) =======================
  document.addEventListener('click', ev => {
    if (!ev.target.closest('.topbar .avatar')) return;
    const p = CK.profil(); if (!p) return;
    const staf = p.peran === 'GURU' || p.peran === 'ADMIN';
    const m = CK.modal('Akun', '<div class="baris" style="flex-wrap:nowrap"><div class="avatar" style="width:52px;height:52px;font-size:18px">' + e(CK.inisial(p.nama)) + '</div><div><b>' + e(p.nama) + '</b><div class="kecil">' + e(p.email || (p.peran === 'TAMU' ? 'Tamu · ' + (p.rombelNama || '') : 'NISN ' + p.id)) + '</div><div class="kecil">' + e(p.peran) + '</div></div></div>' +
      (staf ? '<form id="fsd" style="margin-top:16px"><h3 style="margin-bottom:8px">Ganti sandi</h3><input class="input" type="password" name="lama" placeholder="Sandi lama" autocomplete="current-password"><input class="input" type="password" name="baru" placeholder="Sandi baru (min. 8 karakter)" style="margin-top:8px" autocomplete="new-password"><p class="galat" id="gs"></p><button class="btn sek penuh" type="submit">Simpan sandi baru</button></form>' : '') +
      '<a class="btn merah penuh" href="#keluar" style="margin-top:16px">' + ikon('logout') + 'Keluar</a>', { tanpaFokus: true });
    m.el.querySelector('a[href="#keluar"]').addEventListener('click', () => m.tutup());
    const f = m.el.querySelector('#fsd');
    if (f) f.onsubmit = async e2 => { e2.preventDefault(); try { await CK.sibuk(f.querySelector('button'), () => CK.api('gantiSandi', { lama: f.lama.value, baru: f.baru.value })); m.tutup(); CK.toast('Sandi diganti.', 'sukses'); } catch (err) { m.el.querySelector('#gs').textContent = err.message; } };
  });
})();
