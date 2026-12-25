/* CENDEKIA — ekspor.js
 * Ekspor Excel (.xlsx) dan PDF yang dibuat LANGSUNG di peramban, tanpa pustaka eksternal
 * (tetap jalan offline, instan, tidak membebani server GAS).
 */
(function () {
  'use strict';
  const enc = new TextEncoder();

  // ---------------- ZIP (metode store) ----------------
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    const parts = [], central = [];
    let off = 0;
    files.forEach(f => {
      const nama = enc.encode(f.nama), data = typeof f.isi === 'string' ? enc.encode(f.isi) : f.isi, crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nama.length, true);
      parts.push(new Uint8Array(h.buffer), nama, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nama.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), nama);
      off += 30 + nama.length + data.length;
    });
    const cLen = central.reduce((s, x) => s + x.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cLen, true); end.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  // ---------------- XLSX ----------------
  const x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  function kol(i) { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  function sheetXml(lembar) {
    const rows = [lembar.judul ? [lembar.judul] : null, lembar.sub ? [lembar.sub] : null, lembar.judul ? [] : null, lembar.kolom].filter(r => r !== null).concat(lembar.baris);
    const hdr = rows.indexOf(lembar.kolom);
    const lebar = lembar.lebar || lembar.kolom.map((k, i) => Math.min(60, Math.max(8, String(k).length + 2, ...lembar.baris.slice(0, 300).map(b => String(b[i] === null || b[i] === undefined ? '' : b[i]).length + 2))));
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="' + (hdr + 1) + '" topLeftCell="A' + (hdr + 2) + '" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' +
      lebar.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols><sheetData>' +
      rows.map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, ci) => {
        const ref = kol(ci) + (ri + 1);
        const st = ri === hdr ? ' s="1"' : ri === 0 && lembar.judul ? ' s="2"' : lembar.bungkus ? ' s="3"' : '';
        if (v === null || v === undefined || v === '') return '';
        if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + st + '><v>' + v + '</v></c>';
        return '<c r="' + ref + '" t="inlineStr"' + st + '><is><t xml:space="preserve">' + x(v) + '</t></is></c>';
      }).join('') + '</row>').join('') + '</sheetData>' + (lembar.baris.length && !lembar.bungkus ? '<autoFilter ref="A' + (hdr + 1) + ':' + kol(lembar.kolom.length - 1) + (hdr + 1 + lembar.baris.length) + '"/>' : '') +
      (lembar.pilihan ? '<dataValidations count="' + lembar.pilihan.length + '">' + lembar.pilihan.map(p => '<dataValidation type="list" allowBlank="1" showErrorMessage="0" sqref="' + kol(p.kolom) + (hdr + 2) + ':' + kol(p.kolom) + '500"><formula1>"' + x(p.isi.join(',')) + '"</formula1></dataValidation>').join('') + '</dataValidations>' : '') + '</worksheet>';
  }
  function xlsx(namaFile, lembarList) {
    const nama = lembarList.map((l, i) => x(String(l.nama || 'Lembar' + (i + 1)).replace(/[\\/?*[\]:]/g, ' ').slice(0, 31)));
    const files = [
      { nama: '[Content_Types].xml', isi: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + lembarList.map((l, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + '</Types>' },
      { nama: '_rels/.rels', isi: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { nama: 'xl/workbook.xml', isi: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + nama.map((n, i) => '<sheet name="' + n + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>' },
      { nama: 'xl/_rels/workbook.xml.rels', isi: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + lembarList.map((l, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '<Relationship Id="rId' + (lembarList.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { nama: 'xl/styles.xml', isi: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1E4FD8"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="4"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf fontId="2" applyFont="1"/><xf numFmtId="49" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs></styleSheet>' }
    ].concat(lembarList.map((l, i) => ({ nama: 'xl/worksheets/sheet' + (i + 1) + '.xml', isi: sheetXml(l) })));
    unduh(zip(files), namaFile.replace(/\.xlsx$/, '') + '.xlsx');
  }

  // ---------------- PDF (Helvetica standar, tanpa embed font) ----------------
  const W_HELV = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
  const WIN = { '–': 0x96, '—': 0x97, '•': 0x95, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '…': 0x85, '€': 0x80 };
  function winAnsi(s) {
    let out = '';
    for (const ch of String(s)) {
      const c = ch.charCodeAt(0);
      if (WIN[ch]) out += String.fromCharCode(WIN[ch]);
      else if (c >= 32 && c < 127) out += ch;
      else if (c >= 160 && c <= 255) out += ch;
      else if (ch === '\n' || ch === '\t') out += ' ';
      else out += '?';
    }
    return out;
  }
  const lebarTeks = (s, ukuran, tebal) => { let w = 0; for (const ch of s) { const c = ch.charCodeAt(0); w += c >= 32 && c < 127 ? W_HELV[c - 32] : 556; } return w * ukuran / 1000 * (tebal ? 1.06 : 1); };
  const esc = s => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  function potong(s, maks, uk, tb) { s = winAnsi(s); if (lebarTeks(s, uk, tb) <= maks) return s; while (s.length > 1 && lebarTeks(s + '...', uk, tb) > maks) s = s.slice(0, -1); return s + '...'; }

  /** pdf({judul, sub, kolom, baris, angkaKolom:[idx], namaFile}) — tabel lanskap A4, multi-halaman. */
  function pdf(o) {
    const PW = 842, PH = 595, M = 32, uk = 8.5, tinggiBaris = 16;
    const kolom = o.kolom, baris = o.baris.map(r => r.map(v => (v === null || v === undefined ? '' : String(v))));
    const lebarAlami = kolom.map((k, i) => Math.min(220, Math.max(lebarTeks(winAnsi(k), uk, true) + 10, ...baris.slice(0, 200).map(r => lebarTeks(winAnsi(r[i] || ''), uk) + 10))));
    const total = lebarAlami.reduce((a, b) => a + b, 0);
    const skala = Math.min(1, (PW - 2 * M) / total);
    const lebar = lebarAlami.map(w => w * skala);
    const halaman = [];
    let ops = [], y = 0, no = 0;
    const kepala = () => {
      no++; ops = [];
      if (no === 1) {
        ops.push('0.118 0.31 0.847 rg ' + M + ' ' + (PH - M - 4) + ' 4 22 re f');
        ops.push('BT /F2 15 Tf 0.06 0.09 0.16 rg ' + (M + 10) + ' ' + (PH - M - 2 + 4) + ' Td (' + esc(winAnsi(o.judul || 'Laporan')) + ') Tj ET');
        ops.push('BT /F1 9 Tf 0.39 0.45 0.55 rg ' + (M + 10) + ' ' + (PH - M - 14) + ' Td (' + esc(winAnsi(o.sub || '')) + ') Tj ET');
        y = PH - M - 40;
      } else y = PH - M;
      // header tabel
      ops.push('0.118 0.31 0.847 rg ' + M + ' ' + (y - tinggiBaris) + ' ' + (PW - 2 * M) + ' ' + tinggiBaris + ' re f');
      let xx = M;
      kolom.forEach((k, i) => { ops.push('BT /F2 ' + uk + ' Tf 1 1 1 rg ' + (xx + 4).toFixed(1) + ' ' + (y - 11) + ' Td (' + esc(potong(k, lebar[i] - 8, uk, true)) + ') Tj ET'); xx += lebar[i]; });
      y -= tinggiBaris;
    };
    const kaki = () => { ops.push('BT /F1 8 Tf 0.5 0.55 0.6 rg ' + M + ' 18 Td (' + esc(winAnsi('CENDEKIA · dicetak ' + new Date().toLocaleString('id-ID'))) + ') Tj ET'); ops.push('BT /F1 8 Tf ' + (PW - M - 50) + ' 18 Td (Hal. ' + no + ') Tj ET'); halaman.push(ops.join('\n')); };
    kepala();
    baris.forEach((r, ri) => {
      if (y - tinggiBaris < M + 14) { kaki(); kepala(); }
      if (ri % 2) ops.push('0.957 0.969 0.996 rg ' + M + ' ' + (y - tinggiBaris) + ' ' + (PW - 2 * M) + ' ' + tinggiBaris + ' re f');
      let xx = M;
      r.forEach((v, i) => {
        const t = potong(v, lebar[i] - 8, uk);
        const kanan = (o.angkaKolom || []).indexOf(i) > -1;
        const tx = kanan ? xx + lebar[i] - 4 - lebarTeks(t, uk) : xx + 4;
        ops.push('BT /F1 ' + uk + ' Tf 0.06 0.09 0.16 rg ' + tx.toFixed(1) + ' ' + (y - 11) + ' Td (' + esc(t) + ') Tj ET');
        xx += lebar[i];
      });
      ops.push('0.886 0.91 0.94 RG 0.5 w ' + M + ' ' + (y - tinggiBaris) + ' m ' + (PW - M) + ' ' + (y - tinggiBaris) + ' l S');
      y -= tinggiBaris;
    });
    if (!baris.length) ops.push('BT /F1 10 Tf ' + (M + 4) + ' ' + (y - 14) + ' Td (Tidak ada data untuk filter ini.) Tj ET');
    kaki();
    // susun objek PDF
    const obj = [];
    obj[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    obj[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
    obj[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
    const kids = [];
    halaman.forEach((h, i) => {
      const pid = 5 + i * 2, cid = 6 + i * 2;
      kids.push(pid + ' 0 R');
      obj[pid] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + cid + ' 0 R >>';
      obj[cid] = '<< /Length ' + h.length + ' >>\nstream\n' + h + '\nendstream';
    });
    obj[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
    let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
    const xref = [];
    for (let i = 1; i < obj.length; i++) { xref[i] = out.length; out += i + ' 0 obj\n' + obj[i] + '\nendobj\n'; }
    const xs = out.length;
    out += 'xref\n0 ' + obj.length + '\n0000000000 65535 f \n' + xref.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
    out += 'trailer\n<< /Size ' + obj.length + ' /Root 1 0 R >>\nstartxref\n' + xs + '\n%%EOF';
    const bytes = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xFF;
    unduh(new Blob([bytes], { type: 'application/pdf' }), (o.namaFile || 'laporan').replace(/\.pdf$/, '') + '.pdf');
  }

  function unduh(blob, nama) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = nama;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  const aman = s => String(s || '').replace(/[^\w\-]+/g, '_').replace(/_+/g, '_');
  window.CK.ekspor = { xlsx, pdf, aman };
})();
