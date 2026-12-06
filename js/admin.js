/* CENDEKIA — admin.js : dasbor admin, moderasi, saran, master data, paket asesmen, pengaturan, akun. */
(function () {
  'use strict';
  const { e, ikon, S } = CK;
  const ADM = 'ADMIN';
  const namaTopik = id => (CK.data && CK.data.ix.topik[id] ? CK.data.ix.topik[id].judul : id || '—');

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
      isi.innerHTML = '<div class="stack"><section class="banner"><p>Panel Admin</p><h1>' + e(CK.profil().nama) + '</h1><p>' + s.siswa + ' siswa aktif · ' + s.rombel + ' rombel · ' + s.guru + ' akun guru/admin</p><div class="baris" style="margin-top:14px"><a class="btn putih" href="#/a/moderasi">' + ikon('shield') + 'Moderasi (' + s.antrean + ')</a><a class="btn putih" href="#/a/saran">' + ikon('inbox') + 'Saran baru (' + s.saranBaru + ')</a></div></section>' +
        '<div class="grid g4">' + kpi('shield', 'oranye', String(s.antrean), 'Antrean moderasi', '#/a/moderasi') + kpi('inbox', 'merah', String(s.saranBaru), 'Saran baru', '#/a/saran') + kpi('clip', 'hijau', String(s.hasilMinggu), 'Hasil resmi 7 hari', '#/g/laporan') + kpi('piala', 'biru', CK.pct(s.rataMinggu), 'Rata-rata skor 7 hari', '#/g/laporan') + '</div>' +
        '<div class="dua-kolom"><div class="kartu"><div class="kartu-kepala"><h3>Rekap per Rombel</h3><span class="kecil">ketuk untuk laporan</span></div><div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Rombel</th><th class="angka">Jenjang</th><th class="angka">Hasil resmi</th><th class="angka">Rata-rata</th></tr></thead><tbody>' +
        d.perRombel.map(r => '<tr data-rb="' + e(r.id) + '" style="cursor:pointer"><td class="utama-sel">' + e(r.nama) + '</td><td data-l="Jenjang" class="angka">' + e(r.jenjang) + '</td><td data-l="Hasil" class="angka">' + r.hasil + '</td><td data-l="Rata-rata" class="angka"><b>' + CK.pct(r.rata) + '</b></td></tr>').join('') + '</tbody></table></div></div>' +
        '<div class="kartu"><div class="kartu-kepala"><h3>Saran Terbaru</h3><a class="kecil tebal" href="#/a/saran">Semua</a></div>' + (d.saranTerbaru.length ? d.saranTerbaru.map(x => '<div class="daftar-item"><div style="flex:1;min-width:0"><div class="baris"><span class="pil ' + (x.status === 'Baru' ? 'merah' : 'abu') + '">' + e(x.status) + '</span><span class="kecil">' + e(x.kategori) + ' · ' + e(x.rombel || '—') + '</span></div><p style="margin-top:6px">' + e(x.isi.slice(0, 120)) + '</p></div></div>').join('') : '<p class="kosong">Belum ada saran.</p>') + '</div></div></div>';
      CK.$$('tr[data-rb]').forEach(tr => (tr.onclick = () => { S.set('rombelPilih', tr.dataset.rb); CK.go('#/g/laporan'); }));
    });
  }, { peran: ADM });

  // ======================= MODERASI =======================
  CK.rute('/a/moderasi', function () {
    const isi = CK.layout('Moderasi Konten', '#/a/moderasi');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    const muat = () => CK.api('moderasiAntrean', {}).then(d => gambar(d)).catch(CK.tampilGalat);
    const ctxStim = (d, id) => { const s = d.ref.stimulusMenunggu[id] || d.ref.stimulus.find(x => x.id === id); return s ? { judul: s.judul, isi: s.isi || s.isi_md } : null; };
    function gambar(d) {
      if (!isi.isConnected) return;
      CK.setLencana('moderasi', d.antrean.length);
      isi.innerHTML = '<div class="stack"><div class="baris antara"><span class="pil oranye">' + d.antrean.length + ' menunggu persetujuan</span><button class="btn sek kecil" id="segar">' + ikon('segar') + 'Muat ulang</button></div>' +
        (d.antrean.length ? d.antrean.map((a, i) => '<section class="kartu" data-i="' + i + '"><div class="baris antara" style="margin-bottom:12px"><div class="baris"><span class="pil">' + e(CK.ENT[a.entitas].label) + '</span><span class="kecil">' + e(a.id) + ' · v' + a.versi + '</span>' + (a.versi > 1 ? '<span class="pil ungu">Versi baru</span>' : '') + '</div><span class="kecil">oleh <b>' + e(a.kontributor) + '</b> · ' + CK.tglJam(a.diajukan) + '</span></div>' +
          '<div class="pratinjau">' + CK.pratinjauKonten(a.entitas, a.data, { stimulus: a.entitas === 'Soal' ? ctxStim(d, a.data.stimulus_id) : null, kontributor: a.kontributor }) + '</div>' +
          '<div class="baris" style="margin-top:14px"><button class="btn hijau" data-setuju="' + i + '">' + ikon('check') + 'Setujui &amp; Tayangkan</button><button class="btn merah" data-revisi="' + i + '">' + ikon('edit') + 'Perlu Revisi</button></div></section>').join('') : '<div class="kartu kosong">' + ikon('checkc') + '<p>Antrean kosong. Semua ajuan sudah ditinjau.</p></div>') +
        '<div class="kartu"><h3 style="margin-bottom:10px">Riwayat Moderasi Terakhir</h3>' + (d.riwayat.length ? '<div class="tabel-wrap"><table class="tabel tumpuk"><thead><tr><th>Waktu</th><th>Konten</th><th>Aksi</th><th>Oleh</th><th>Catatan</th></tr></thead><tbody>' + d.riwayat.map(r => '<tr><td class="utama-sel">' + CK.tglJam(r.waktu) + '</td><td data-l="Konten">' + e(r.entitas) + ' ' + e(r.id) + ' v' + e(r.versi) + '</td><td data-l="Aksi"><span class="pil ' + (r.aksi === 'SETUJUI' ? 'hijau' : r.aksi === 'REVISI' ? 'merah' : 'abu') + '">' + e(r.aksi) + '</span></td><td data-l="Oleh">' + e(r.oleh) + '</td><td data-l="Catatan">' + e(r.catatan || '') + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="kosong">Belum ada riwayat.</p>') + '</div></div>';
      CK.$('#segar').onclick = muat;
      const putus = async (i, aksi, catatan) => {
        const a = d.antrean[i];
        const kartu = CK.$('section[data-i="' + i + '"]');
        kartu.style.opacity = '.45'; kartu.style.pointerEvents = 'none'; // optimistik
        try {
          await CK.api('moderasiPutus', { entitas: a.entitas, id: a.id, versi: a.versi, aksi, catatan });
          d.antrean.splice(i, 1);
          CK.toast(aksi === 'SETUJUI' ? 'Konten ditayangkan.' : 'Dikembalikan ke guru untuk revisi.', 'sukses');
          gambar(d);
          if (aksi === 'SETUJUI') CK.muatBoot();
        } catch (err) { kartu.style.opacity = ''; kartu.style.pointerEvents = ''; CK.toast(err.message, 'galat'); }
      };
      CK.$$('[data-setuju]').forEach(b => (b.onclick = () => putus(+b.dataset.setuju, 'SETUJUI', '')));
      CK.$$('[data-revisi]').forEach(b => (b.onclick = () => {
        const m = CK.modal('Catatan revisi', '<form id="fr"><label class="f">Apa yang perlu diperbaiki? (wajib)</label><textarea class="input" name="c" maxlength="1000" placeholder="mis. Opsi C dan D terlalu mirip; tambahkan rujukan bagian materi."></textarea><p class="galat" id="gr"></p><button class="btn merah penuh" type="submit">Kirim ke guru</button></form>');
        m.el.querySelector('#fr').onsubmit = ev => { ev.preventDefault(); const c = ev.target.c.value.trim(); if (c.length < 5) return (m.el.querySelector('#gr').textContent = 'Catatan minimal 5 karakter.'); m.tutup(); putus(+b.dataset.revisi, 'REVISI', c); };
      }));
    }
    (CK.data ? Promise.resolve() : CK.muatBoot()).then(muat);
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

  // ======================= PAKET ASESMEN =======================
  CK.rute('/a/paket', function () {
    const isi = CK.layout('Paket Asesmen', '#/a/paket', { aksi: '<button class="btn kecil" id="paketBaru">' + ikon('plus') + '<span>Paket</span></button>' });
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    let P = null, B = null, rombel = [];
    const muat = () => Promise.all([CK.api('paketDaftar', {}), CK.api('bankSoal', {}), CK.api('guruDasbor', {}), CK.data ? null : CK.muatBoot()]).then(([p, b, g]) => { P = p.paket; B = b; rombel = g.rombel; gambar(); }).catch(CK.tampilGalat);
    function gambar() {
      if (!isi.isConnected) return;
      const now = Date.now();
      isi.innerHTML = '<div class="stack">' + (P.length ? P.slice().sort((a, b) => (a.jenis > b.jenis ? -1 : 1)).map(p => {
        const st = p.status !== 'Aktif' ? ['Nonaktif', 'abu'] : p.jenis === 'CONTOH' ? ['Aktif', 'hijau'] : p.buka && new Date(p.buka) > now ? ['Segera', 'oranye'] : p.tutup && new Date(p.tutup) < now ? ['Tutup', 'abu'] : ['Buka', 'hijau'];
        return '<section class="kartu"><div class="baris antara" style="align-items:flex-start"><div><div class="baris"><span class="pil ' + (p.jenis === 'RESMI' ? '' : 'hijau') + '">' + (p.jenis === 'RESMI' ? 'Asesmen Resmi' : 'Soal Contoh / Latihan') + '</span><span class="pil ' + st[1] + '">' + st[0] + '</span></div><h3 style="margin-top:8px">' + e(p.judul) + '</h3><p class="kecil">' + e(namaTopik(p.topik_id)) + ' · ' + p.soal_ids.length + ' soal' + (p.durasi_menit ? ' · ' + p.durasi_menit + ' menit' : '') + (p.jenis === 'RESMI' ? ' · maks ' + p.maks_percobaan + 'x · ' + (p.acak ? 'acak' : 'urut') : '') + ' · ' + p.hasil + ' hasil</p>' +
          (p.jenis === 'RESMI' ? '<p class="kecil">Rombel: ' + (p.rombel_target.join(', ') || '—') + '</p><p class="kecil">' + (p.buka ? 'Buka ' + CK.tglJam(p.buka) : 'Buka sekarang') + ' · ' + (p.tutup ? 'Tutup ' + CK.tglJam(p.tutup) : 'tanpa batas') + '</p>' : '') + '</div><div class="baris"><button class="btn sek kecil" data-ed="' + e(p.paket_id) + '">' + ikon('edit') + 'Ubah</button><button class="btn teks kecil" style="color:var(--merah)" data-hp="' + e(p.paket_id) + '">' + ikon('sampah') + '</button></div></div></section>';
      }).join('') : '<div class="kartu kosong">' + ikon('clip') + '<p>Belum ada paket.</p></div>') + '</div>';
      CK.$$('[data-ed]').forEach(b => (b.onclick = () => editor(P.find(p => p.paket_id === b.dataset.ed))));
      CK.$$('[data-hp]').forEach(b => (b.onclick = async () => {
        const p = P.find(x => x.paket_id === b.dataset.hp);
        if (!(await CK.konfirmasi('Hapus paket?', p.hasil ? 'Paket ini sudah punya hasil, jadi hanya akan dinonaktifkan.' : 'Paket akan dihapus.', 'Lanjutkan', 'merah'))) return;
        try { const r = await CK.api('paketHapus', { paket_id: p.paket_id }); CK.toast(r.pesan, 'sukses'); muat(); CK.muatBoot(); } catch (err) { CK.toast(err.message, 'galat'); }
      }));
      const pb = CK.$('#paketBaru'); if (pb) pb.onclick = () => editor(null);
    }
    const lokal = iso => { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return ''; const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); };
    function editor(p) {
      p = p || { paket_id: '', judul: '', topik_id: B.topik[0] ? B.topik[0].id : '', jenis: 'RESMI', soal_ids: [], durasi_menit: 30, acak: true, rombel_target: [], buka: '', tutup: '', maks_percobaan: Number(CK.cfg('maks_percobaan_default')) || 1, status: 'Aktif' };
      const pilihSoal = new Set(p.soal_ids), pilihRb = new Set(p.rombel_target);
      const soalStim = {}; B.soal.forEach(s => (soalStim[s.stimulus] = soalStim[s.stimulus] || []).push(s));
      const m = CK.modal(p.paket_id ? 'Ubah paket' : 'Paket baru', '<form id="fp"><div class="grid g2"><div><label class="f">Judul</label><input class="input" name="judul" value="' + e(p.judul) + '"></div><div><label class="f">Jenis</label><select class="input" name="jenis"><option value="RESMI"' + (p.jenis === 'RESMI' ? ' selected' : '') + '>Asesmen Resmi</option><option value="CONTOH"' + (p.jenis === 'CONTOH' ? ' selected' : '') + '>Soal Contoh / Latihan</option></select></div>' +
        '<div><label class="f">Topik</label><select class="input" name="topik">' + B.topik.map(t => '<option value="' + e(t.id) + '"' + (t.id === p.topik_id ? ' selected' : '') + '>' + e(t.judul) + '</option>').join('') + '</select></div><div><label class="f">Status</label><select class="input" name="status"><option' + (p.status === 'Aktif' ? ' selected' : '') + '>Aktif</option><option' + (p.status !== 'Aktif' ? ' selected' : '') + '>Nonaktif</option></select></div></div>' +
        '<div id="khususResmi"><div class="grid g2" style="margin-top:12px"><div><label class="f">Buka</label><input class="input" type="datetime-local" name="buka" value="' + lokal(p.buka) + '"></div><div><label class="f">Tutup</label><input class="input" type="datetime-local" name="tutup" value="' + lokal(p.tutup) + '"></div><div><label class="f">Durasi (menit, 0 = tanpa batas)</label><input class="input" type="number" min="0" name="durasi" value="' + e(p.durasi_menit) + '"></div><div><label class="f">Maksimal percobaan</label><input class="input" type="number" min="1" max="10" name="maks" value="' + e(p.maks_percobaan) + '"></div></div><label class="cek"><input type="checkbox" name="acak"' + (p.acak ? ' checked' : '') + '> Acak urutan soal</label>' +
        '<label class="f" style="margin-top:8px">Rombel sasaran</label><div class="chips" style="flex-wrap:wrap" id="rbChips">' + rombel.map(r => '<button type="button" class="chip' + (pilihRb.has(r.id) ? ' on' : '') + '" data-rb="' + e(r.id) + '">' + e(r.nama) + '</button>').join('') + '</div><div class="baris kecil" style="margin-top:6px">Pilih cepat: ' + ['7', '8', '9'].map(j => '<button type="button" class="btn teks kecil" data-jj="' + j + '">semua kelas ' + j + '</button>').join('') + '</div></div>' +
        '<label class="f" style="margin-top:14px">Soal Tayang (<span id="nSoal">' + pilihSoal.size + '</span> dipilih)</label><div class="pindai-pilih" id="bank">' + B.stimulus.map(st => (soalStim[st.id] || []).length ? '<div style="padding:8px 0;border-bottom:1px solid var(--garis)" data-topik="' + e(st.topik) + '"><div class="baris antara"><b>' + e(st.judul) + '</b><button type="button" class="btn teks kecil" data-semua="' + e(st.id) + '">pilih semua</button></div>' + soalStim[st.id].map(s => '<label class="cek"><input type="checkbox" value="' + e(s.id) + '"' + (pilihSoal.has(s.id) ? ' checked' : '') + '><span class="pil ' + s.aspek + '">' + s.aspek + '</span><span class="kecil">' + e(s.tanya.slice(0, 110)) + '</span></label>').join('') + '</div>' : '').join('') + '</div>' +
        '<p class="galat" id="g"></p><button class="btn penuh" type="submit" style="margin-top:8px">Simpan paket</button></form>', { lebar: true, tanpaFokus: true });
      const f = m.el.querySelector('#fp');
      const sinkJenis = () => { m.el.querySelector('#khususResmi').style.display = f.jenis.value === 'RESMI' ? '' : 'none'; };
      const sinkTopik = () => m.el.querySelectorAll('#bank [data-topik]').forEach(d => (d.style.display = !f.topik.value || d.dataset.topik === f.topik.value ? '' : 'none'));
      f.jenis.onchange = sinkJenis; f.topik.onchange = sinkTopik; sinkJenis(); sinkTopik();
      m.el.querySelector('#rbChips').onclick = ev => { const c = ev.target.closest('[data-rb]'); if (!c) return; const id = c.dataset.rb; if (pilihRb.has(id)) pilihRb.delete(id); else pilihRb.add(id); c.classList.toggle('on'); };
      m.el.querySelectorAll('[data-jj]').forEach(b => (b.onclick = () => { const jr = rombel.filter(r => r.jenjang === b.dataset.jj); const semua = jr.every(r => pilihRb.has(r.id)); jr.forEach(r => (semua ? pilihRb.delete(r.id) : pilihRb.add(r.id))); m.el.querySelectorAll('[data-rb]').forEach(c => c.classList.toggle('on', pilihRb.has(c.dataset.rb))); }));
      const bank = m.el.querySelector('#bank');
      bank.onchange = ev => { const i = ev.target; if (i.type !== 'checkbox') return; if (i.checked) pilihSoal.add(i.value); else pilihSoal.delete(i.value); m.el.querySelector('#nSoal').textContent = pilihSoal.size; };
      bank.onclick = ev => { const b = ev.target.closest('[data-semua]'); if (!b) return; b.parentElement.parentElement.querySelectorAll('input[type=checkbox]').forEach(i => { i.checked = true; pilihSoal.add(i.value); }); m.el.querySelector('#nSoal').textContent = pilihSoal.size; };
      f.onsubmit = async ev => {
        ev.preventDefault();
        // pertahankan urutan bank soal
        const urut = B.soal.map(s => s.id).filter(id => pilihSoal.has(id));
        const data = { paket_id: p.paket_id, judul: f.judul.value, jenis: f.jenis.value, topik_id: f.topik.value, status: f.status.value, soal_ids: urut, durasi_menit: f.jenis.value === 'RESMI' ? +f.durasi.value : 0, maks_percobaan: f.jenis.value === 'RESMI' ? +f.maks.value : 99, acak: f.jenis.value === 'RESMI' && f.acak.checked, rombel_target: f.jenis.value === 'RESMI' ? Array.from(pilihRb) : [], buka: f.buka.value ? new Date(f.buka.value).toISOString() : '', tutup: f.tutup.value ? new Date(f.tutup.value).toISOString() : '' };
        try { await CK.sibuk(f.querySelector('button[type=submit]'), () => CK.api('paketSimpan', { data })); m.tutup(); CK.toast('Paket disimpan.', 'sukses'); muat(); CK.muatBoot(); } catch (err) { m.el.querySelector('#g').textContent = err.message; }
      };
    }
    muat();
  }, { peran: ADM });

  // ======================= PENGATURAN =======================
  CK.rute('/a/pengaturan', function () {
    const isi = CK.layout('Pengaturan', '#/a/pengaturan');
    isi.innerHTML = '<div class="kerangka" style="height:300px"></div>';
    CK.api('masterData', {}).then(d => {
      if (!isi.isConnected) return;
      const c = d.pengaturan;
      const med = (k, label, tipe, bantu) => '<div class="medan"><label class="f">' + label + '</label>' + (tipe === 'area' ? '<textarea class="input" name="' + k + '">' + e(c[k]) + '</textarea>' : '<input class="input" type="' + (tipe || 'text') + '" name="' + k + '" value="' + e(c[k]) + '">') + (bantu ? '<div class="bantu">' + bantu + '</div>' : '') + '</div>';
      isi.innerHTML = '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));align-items:start"><form class="kartu" id="fc"><h3 style="margin-bottom:12px">Pelacak Waktu Aktif &amp; Asesmen</h3>' + med('idle_detik', 'Batas diam (detik)', 'number', 'Penghitung waktu aktif berhenti bila tidak ada interaksi selama ini (15–600).') + med('heartbeat_detik', 'Interval kirim (detik)', 'number', 'Ringkasan waktu aktif dikirim tiap interval ini (30–600). Lebih besar = lebih hemat kuota server.') + med('maks_percobaan_default', 'Maksimal percobaan bawaan', 'number') +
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
