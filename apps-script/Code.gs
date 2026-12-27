/**
 * BACKEND KUESIONER DISERTASI — Google Apps Script (bound ke Google Sheets)
 * "Identitas dan Partisipasi Politik di Indonesia"
 *
 * Pemasangan:
 *  1. Buat Google Sheets BARU khusus untuk penelitian ini.
 *  2. Ekstensi > Apps Script, tempel seluruh isi file ini.
 *  3. Jalankan setupSheets() SEKALI (beri izin saat diminta).
 *  4. Terapkan > Deployment baru > Jenis: Aplikasi web
 *       - Jalankan sebagai: Saya (akun pemilik Sheet)
 *       - Siapa yang memiliki akses: Siapa saja
 *  5. Salin URL berakhiran /exec ke js/config.js (APPS_SCRIPT_URL).
 *
 * Catatan keamanan: tidak ada kunci rahasia di kode ini maupun di website.
 * Akses Sheet hanya melalui akun pemilik; responden tidak perlu login.
 */

var SHEET_RESPONSES = 'responses';
var SHEET_CODEBOOK = 'codebook';
var INSTRUMENT_VERSION = 'disertasi-v1.0';
var MAX_BODY_CHARS = 8000;
var MIN_ELAPSED_MS = 10000;          // di bawah 10 detik dianggap bot
var MAX_ELAPSED_MS = 86400000;       // 24 jam

// Daftar suku — HARUS sama dengan js/instrument.js (kode 1–40; 41 = Lainnya; 42 = Tidak ingin menjawab).
var ETHNIC_LIST = [
  'Aceh', 'Alas', 'Ambon', 'Asmat', 'Bajo', 'Bali', 'Banjar', 'Batak Karo', 'Batak Mandailing',
  'Batak Pakpak', 'Batak Simalungun', 'Batak Toba', 'Betawi', 'Bima', 'Bugis', 'Buton', 'Dani',
  'Dayak', 'Gorontalo', 'Jawa', 'Kaili', 'Komering', 'Lampung', 'Madura', 'Makassar', 'Mandar',
  'Manggarai', 'Melayu', 'Minahasa', 'Minangkabau', 'Muna', 'Nias', 'Rejang', 'Sasak', 'Sumba',
  'Sunda', 'Tionghoa', 'Timor (Atoni)', 'Toraja', 'Tolaki'
];
var PROVINCE_COUNT = 38;

// 29 item konstruk + 1 baris ketelitian (ATT1). JANGAN diubah tanpa persetujuan peneliti.
var INDICATORS = [
  'RI1', 'RI2', 'RI3', 'RI4', 'RI5',
  'EI1', 'EI2', 'EI3', 'EI4', 'EI5',
  'RGI1', 'RGI2', 'RGI3', 'RGI4', 'RGI5',
  'PTR1', 'PTR2', 'PTR3', 'PTR4', 'PTR5', 'ATT1',
  'PT1', 'PT2', 'PT3', 'PT4', 'PT5',
  'PM1', 'PM2', 'PM3', 'PM4'
];

// Data penyaring dan demografi (opsional kecuali island). Kode sesuai codebook.
var DEMO_RULES = {
  island:           { type: 'code', max: 3 },     // A4: 1 Jawa, 2 Sumatra, 3 Kalimantan
  age:              { type: 'age' },               // G2
  gender:           { type: 'code', max: 3 },      // G1
  education:        { type: 'code', max: 5 },      // G3
  religion:         { type: 'code', max: 9 },      // G4
  ethnicity:        { type: 'code', max: 42 },     // G5
  ethnicity_other:  { type: 'text', max: 100 },    // G5 isian bila kode 41
  province_origin:  { type: 'code', max: PROVINCE_COUNT }, // G6
  province_now:     { type: 'code', max: PROVINCE_COUNT }, // G7
  settlement:       { type: 'code', max: 2 },      // G8
  closest_group:    { type: 'code', max: 3 }       // G9
};
var DEMO_ORDER = ['island', 'age', 'gender', 'education', 'religion', 'ethnicity', 'ethnicity_other',
  'province_origin', 'province_now', 'settlement', 'closest_group'];

// Urutan kolom di Sheet (dipakai untuk ekspor).
var HEADERS = ['response_id', 'timestamp', 'language']
  .concat(DEMO_ORDER)
  .concat(INDICATORS)
  .concat(['consent_agreed', 'instrument_version']);

/* ===================== ENDPOINT WEB APP ===================== */

function doGet() {
  return jsonOut_({ ok: true, service: 'kuesioner-disertasi', version: INSTRUMENT_VERSION });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '';
    if (!raw || raw.length > MAX_BODY_CHARS) {
      return jsonOut_({ ok: false, error: 'validation' });
    }

    var body;
    try {
      body = JSON.parse(raw);
    } catch (parseErr) {
      return jsonOut_({ ok: false, error: 'validation' });
    }

    var v = validatePayload_(body);
    if (!v.ok) {
      Logger.log('Validasi gagal: ' + v.message);
      return jsonOut_({ ok: false, error: 'validation' });
    }

    lock.waitLock(20000);
    var sheet = getOrCreateSheet_(SHEET_RESPONSES);
    ensureHeaders_(sheet);

    // Pencegahan pengiriman ganda: response_id yang sudah ada tidak ditulis ulang.
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === body.response_id) {
          return jsonOut_({ ok: true, status: 'duplicate' });
        }
      }
    }

    sheet.appendRow(buildRow_(body.response_id, body.language, v.clean));
    return jsonOut_({ ok: true, status: 'saved' });
  } catch (err) {
    Logger.log('Error doPost: ' + err);
    return jsonOut_({ ok: false, error: 'server' });
  } finally {
    try { lock.releaseLock(); } catch (ignore) { /* lock belum diambil */ }
  }
}

/* ===================== VALIDASI ===================== */

function validatePayload_(b) {
  if (!b || typeof b !== 'object') return fail_('Payload bukan objek.');
  if (b.consent_agreed !== true) return fail_('Persetujuan belum diberikan.');
  if (b.screening_passed !== true) return fail_('Penyaring belum terpenuhi.');
  if (typeof b.honeypot === 'string' && b.honeypot.length > 0) return fail_('Honeypot terisi.');

  if (typeof b.response_id !== 'string' ||
      !/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(b.response_id)) {
    return fail_('response_id tidak valid.');
  }
  if (['id', 'en', 'ru'].indexOf(b.language) === -1) return fail_('Bahasa tidak valid.');

  var el = Number(b.elapsed_ms);
  if (!isFinite(el) || el < MIN_ELAPSED_MS || el > MAX_ELAPSED_MS) return fail_('Waktu pengisian tidak wajar.');

  var clean = { demo: {}, answers: {} };

  // Penyaring: pulau wajib valid (1–3).
  var scr = (b.screening && typeof b.screening === 'object') ? b.screening : {};
  var island = cleanValue_('island', scr.island);
  if (!island.ok || island.value === '') return fail_('Pulau tempat tinggal tidak valid.');

  var d = (b.demographics && typeof b.demographics === 'object') ? b.demographics : {};
  d.island = island.value;
  for (var k = 0; k < DEMO_ORDER.length; k++) {
    var key = DEMO_ORDER[k];
    var c = cleanValue_(key, d[key]);
    if (!c.ok) return fail_('Data tidak valid: ' + key);
    clean.demo[key] = c.value;
  }

  var a = (b.answers && typeof b.answers === 'object') ? b.answers : {};
  for (var i = 0; i < INDICATORS.length; i++) {
    var code = INDICATORS[i];
    var n = Number(a[code]);
    if (!isInteger_(n) || n < 1 || n > 5) return fail_('Jawaban ' + code + ' tidak valid.');
    clean.answers[code] = n;
  }

  return { ok: true, clean: clean };
}

function cleanValue_(key, v) {
  var rule = DEMO_RULES[key];
  if (v === '' || v === null || v === undefined) return { ok: true, value: '' };
  if (rule.type === 'text') {
    if (typeof v !== 'string') return { ok: false };
    // Hanya teks biasa; karakter kontrol dibuang.
    return { ok: true, value: v.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, rule.max) };
  }
  if (typeof v !== 'number' && typeof v !== 'string') return { ok: false };
  var n = Number(v);
  if (!isInteger_(n)) return { ok: false };
  if (rule.type === 'age') {
    return (n >= 18 && n <= 100) ? { ok: true, value: n } : { ok: false };
  }
  return (n >= 1 && n <= rule.max) ? { ok: true, value: n } : { ok: false };
}

function isInteger_(n) {
  return typeof n === 'number' && isFinite(n) && Math.floor(n) === n;
}

function fail_(message) {
  return { ok: false, message: message };
}

/* ===================== SHEET ===================== */

function buildRow_(responseId, language, clean) {
  var row = [responseId, new Date().toISOString(), language];
  DEMO_ORDER.forEach(function (k) { row.push(clean.demo[k]); });
  INDICATORS.forEach(function (k) { row.push(clean.answers[k]); });
  row.push(1, INSTRUMENT_VERSION);
  return row;
}

function getOrCreateSheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  return sh;
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

// Jalankan SEKALI secara manual dari editor Apps Script.
function setupSheets() {
  var rs = getOrCreateSheet_(SHEET_RESPONSES);
  ensureHeaders_(rs);

  var cb = getOrCreateSheet_(SHEET_CODEBOOK);
  cb.clear();
  var rows = [['variable', 'label_id', 'label_en', 'values', 'note']];
  rows.push(['response_id', 'ID unik sesi (UUID)', 'Unique session ID (UUID)', 'teks', 'kunci audit']);
  rows.push(['timestamp', 'Waktu diterima server', 'Server receipt time', 'ISO 8601 (UTC)', '']);
  rows.push(['language', 'Bahasa yang digunakan', 'Language used', 'id = Indonesia; en = English; ru = Russian', '']);
  rows.push(['island', 'Pulau tempat tinggal (A4)', 'Island of residence (A4)', '1 = Jawa; 2 = Sumatra; 3 = Kalimantan', 'penyaring; wajib']);
  rows.push(['age', 'Usia (G2)', 'Age (G2)', 'angka bulat 18–100', 'opsional']);
  rows.push(['gender', 'Jenis kelamin (G1)', 'Gender (G1)', '1 = Laki-laki; 2 = Perempuan; 3 = Tidak ingin menjawab', 'opsional']);
  rows.push(['education', 'Pendidikan terakhir (G3)', 'Highest education (G3)', '1 = SMP atau di bawahnya; 2 = SMA/sederajat; 3 = Diploma; 4 = S1; 5 = S2/S3', 'opsional']);
  rows.push(['religion', 'Agama atau kepercayaan (G4)', 'Religion or belief (G4)', '1 Islam; 2 Kristen Protestan; 3 Katolik; 4 Hindu; 5 Buddha; 6 Khonghucu; 7 Penghayat kepercayaan; 8 Lainnya; 9 Tidak ingin menjawab', 'opsional']);
  rows.push(['ethnicity', 'Suku (G5)', 'Ethnic group (G5)', ETHNIC_LIST.map(function (s, i) { return (i + 1) + ' ' + s; }).join('; ') + '; 41 Lainnya; 42 Tidak ingin menjawab', 'opsional; verifikasi daftar dengan sumber resmi']);
  rows.push(['ethnicity_other', 'Suku lainnya (isian, bila kode 41)', 'Other ethnic group (free text, if code 41)', 'teks, maks. 100 karakter', 'opsional']);
  rows.push(['province_origin', 'Provinsi asal (G6)', 'Province of origin (G6)', '1–38 sesuai daftar provinsi di instrumen', 'opsional']);
  rows.push(['province_now', 'Provinsi tempat tinggal sekarang (G7)', 'Current province of residence (G7)', '1–38 sesuai daftar provinsi di instrumen', 'opsional']);
  rows.push(['settlement', 'Tempat tinggal (G8)', 'Type of residence (G8)', '1 = Kota; 2 = Desa', 'opsional']);
  rows.push(['closest_group', 'Kelompok terdekat (G9)', 'Closest group (G9)', '1 = Kelompok agama saya; 2 = Suku saya; 3 = Masyarakat daerah asal saya', 'opsional']);
  INDICATORS.forEach(function (code) {
    var scaleText = 'skala persetujuan 1–5: 1 = Sangat Tidak Setuju … 5 = Sangat Setuju';
    var note = code === 'ATT1' ? 'baris ketelitian: jawaban benar = 2; gagal = dikeluarkan dari analisis' : 'wajib';
    rows.push([code, 'Lihat instrumen (matriks item)', 'See instrument (item matrix)', scaleText, note]);
  });
  rows.push(['consent_agreed', 'Persetujuan diberikan', 'Consent given', '1 = ya', '']);
  rows.push(['instrument_version', 'Versi instrumen', 'Instrument version', 'teks', '']);

  cb.getRange(1, 1, rows.length, 5).setValues(rows);
  cb.getRange(1, 1, 1, 5).setFontWeight('bold');
  cb.setFrozenRows(1);
  Logger.log('Sheet responses dan codebook siap.');
}

/* ===================== EKSPOR ===================== */

// Membuat berkas CSV (UTF-8, header baris pertama) di Google Drive.
function exportCsvForSmartPLS() {
  var sheet = getOrCreateSheet_(SHEET_RESPONSES);
  ensureHeaders_(sheet);
  var values = sheet.getDataRange().getValues();
  var csv = values.map(function (row) {
    return row.map(csvCell_).join(',');
  }).join('\n');
  var name = 'responses_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd_HHmm') + '.csv';
  var file = DriveApp.createFile(name, csv, MimeType.CSV);
  return file.getUrl();
}

function csvCell_(v) {
  if (v === null || v === undefined) return '';
  if (v instanceof Date) v = Utilities.formatDate(v, 'UTC', "yyyy-MM-dd'T'HH:mm:ss'Z'");
  var s = String(v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

/* ===================== MENU DI SHEET ===================== */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Penelitian')
    .addItem('Ekspor CSV untuk SmartPLS', 'menuExport_')
    .addItem('Siapkan sheet (sekali saja)', 'setupSheets')
    .addToUi();
}

function menuExport_() {
  var url = exportCsvForSmartPLS();
  SpreadsheetApp.getUi().alert('File CSV dibuat di Google Drive Anda:\n' + url);
}

/* ===================== UTIL ===================== */

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
