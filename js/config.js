/*
 * KONFIGURASI WEBSITE — hanya isi di file ini.
 * Jangan memasukkan kunci API, kata sandi, atau kredensial rahasia di sini.
 * URL Apps Script bersifat publik, tetapi perlindungan data dilakukan di sisi server.
 */
window.APP_CONFIG = {
  // Isi dengan URL Web App Google Apps Script BARU (berakhiran /exec) setelah deployment.
  // Selama kosong, website menolak pengiriman jawaban (aman untuk pengujian).
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycby2ccoWSMXJe0j69BhSvbLXbR7QpCKRT7WmEStucw6XwuhU3EsLPvUxMIWTaBm9tSR1/exec",

  INSTRUMENT_VERSION: "disertasi-v1.0",

  RESEARCHER_NAME: "Riky Welli Saputra",
  UNIVERSITY_ID: "Kazan (Volga Region) Federal University — Department of Social and Political Sciences",

  CONTACT_EMAIL: "rsaputra@kpfu.ru",

  // Isi HANYA setelah nomor persetujuan etik resmi tersedia. Kosongkan jika belum ada.
  ETHICS_APPROVAL: "",

  // Waktu minimum (detik) sebelum pengiriman diterima; membantu menahan bot.
  MIN_SECONDS: 10,

  ENGLISH_ENABLED: true,
  RUSSIAN_ENABLED: true
};
