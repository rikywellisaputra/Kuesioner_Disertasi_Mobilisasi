/*
 * INSTRUMEN PENELITIAN DISERTASI — "Identitas dan Partisipasi Politik di Indonesia".
 * Sumber: "Matriks Item dan Sumber Kuesioner" (versi final, disetujui peneliti).
 * Kode variabel, makna butir, dan skala TIDAK boleh diubah tanpa persetujuan peneliti.
 *
 * Terjemahan EN dan RU adalah DRAFT: wajib diterjemahkan balik dan dinilai ahli
 * sebelum disebarkan (lihat ketentuan di matriks).
 */
(function () {
  var PROVINCES = [
    "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Jambi", "Sumatera Selatan",
    "Bengkulu", "Lampung", "Kepulauan Bangka Belitung", "Kepulauan Riau", "DKI Jakarta",
    "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur", "Banten", "Bali",
    "Nusa Tenggara Barat", "Nusa Tenggara Timur", "Kalimantan Barat", "Kalimantan Tengah",
    "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara", "Sulawesi Utara",
    "Sulawesi Tengah", "Sulawesi Selatan", "Sulawesi Tenggara", "Gorontalo", "Sulawesi Barat",
    "Maluku", "Maluku Utara", "Papua Barat", "Papua", "Papua Barat Daya", "Papua Tengah",
    "Papua Pegunungan", "Papua Selatan"
  ];

  // Daftar suku (nama dipertahankan dalam bahasa Indonesia di semua versi bahasa).
  // Kode 41 = Lainnya (muncul kolom isian singkat), 42 = Tidak ingin menjawab.
  // PERLU DIVERIFIKASI terhadap daftar resmi (mis. BPS) sebelum dipakai.
  var SUKU = [
    "Aceh", "Alas", "Ambon", "Asmat", "Bajo", "Bali", "Banjar", "Batak Karo", "Batak Mandailing",
    "Batak Pakpak", "Batak Simalungun", "Batak Toba", "Betawi", "Bima", "Bugis", "Buton", "Dani",
    "Dayak", "Gorontalo", "Jawa", "Kaili", "Komering", "Lampung", "Madura", "Makassar", "Mandar",
    "Manggarai", "Melayu", "Minahasa", "Minangkabau", "Muna", "Nias", "Rejang", "Sasak", "Sumba",
    "Sunda", "Tionghoa", "Timor (Atoni)", "Toraja", "Tolaki"
  ];

  function opt(code, id, en, ru) { return { code: code, id: id, en: en || id, ru: ru || en || id }; }

  window.INSTRUMENT = {
    version: "disertasi-v1.0",

    // Syarat responden (Bagian A). Opsi dengan end:true mengakhiri survei.
    screening: [
      {
        key: "A1",
        label: { id: "Apakah Anda warga negara Indonesia?", en: "Are you an Indonesian citizen?", ru: "Вы гражданин Индонезии?" },
        options: [
          { value: "yes", id: "Ya", en: "Yes", ru: "Да" },
          { value: "no", id: "Tidak (survei selesai)", en: "No (survey ends)", ru: "Нет (опрос завершается)", end: true }
        ]
      },
      {
        key: "A2",
        label: { id: "Apakah Anda berusia 18 tahun atau lebih?", en: "Are you 18 years of age or older?", ru: "Вам 18 лет или больше?" },
        options: [
          { value: "yes", id: "Ya", en: "Yes", ru: "Да" },
          { value: "no", id: "Tidak (survei selesai)", en: "No (survey ends)", ru: "Нет (опрос завершается)", end: true }
        ]
      },
      {
        key: "A3",
        label: {
          id: "Apakah Anda pernah memilih dalam pemilu (presiden, legislatif, atau kepala daerah)?",
          en: "Have you ever voted in an election (president, legislative, or regional head)?",
          ru: "Голосовали ли вы когда-либо на выборах (президента, законодательных органов или главы региона)?"
        },
        options: [
          { value: "yes", id: "Ya", en: "Yes", ru: "Да" },
          { value: "no", id: "Tidak (survei selesai)", en: "No (survey ends)", ru: "Нет (опрос завершается)", end: true }
        ]
      },
      {
        key: "A4",
        label: { id: "Di pulau mana Anda tinggal sekarang?", en: "On which island do you currently live?", ru: "На каком острове вы живёте сейчас?" },
        options: [
          { value: "1", id: "Jawa", en: "Java", ru: "Ява" },
          { value: "2", id: "Sumatra", en: "Sumatra", ru: "Суматра" },
          { value: "3", id: "Kalimantan", en: "Kalimantan", ru: "Калимантан" },
          { value: "4", id: "Lainnya (survei selesai)", en: "Other (survey ends)", ru: "Другое (опрос завершается)", end: true }
        ]
      }
    ],

    sections: [
      {
        key: "RI", scale: "agree", letter: "B",
        title: { id: "Agama Anda", en: "Your religion", ru: "Ваша религия" },
        short: { id: "Agama", en: "Religion", ru: "Религия" },
        intro: null,
        items: [
          { code: "RI1", id: "Saya sering memikirkan bahwa saya adalah penganut agama saya.", en: "I often think about the fact that I am a follower of my religion.", ru: "Я часто думаю о том, что я последователь своей религии." },
          { code: "RI2", id: "Menjadi penganut agama saya adalah bagian penting dari jati diri saya.", en: "Being a follower of my religion is an important part of my identity.", ru: "Быть последователем своей религии — важная часть моей идентичности." },
          { code: "RI3", id: "Agama saya penting bagi cara saya memandang diri sendiri.", en: "My religion is important to how I see myself.", ru: "Моя религия важна для того, как я вижу себя." },
          { code: "RI4", id: "Saya merasa memiliki ikatan dengan orang-orang yang seagama dengan saya.", en: "I feel bonded with people who share my religion.", ru: "Я чувствую связь с людьми, которые исповедуют ту же религию, что и я." },
          { code: "RI5", id: "Apa yang terjadi pada umat agama saya di Indonesia ikut memengaruhi hidup saya.", en: "What happens to people of my religion in Indonesia also affects my life.", ru: "То, что происходит с верующими моей религии в Индонезии, влияет и на мою жизнь." }
        ]
      },
      {
        key: "EI", scale: "agree", letter: "C",
        title: { id: "Suku Anda", en: "Your ethnic group", ru: "Ваша этническая группа" },
        short: { id: "Suku", en: "Ethnicity", ru: "Этничность" },
        intro: null,
        items: [
          { code: "EI1", id: "Saya sering memikirkan bahwa saya adalah anggota suku saya.", en: "I often think about the fact that I am a member of my ethnic group.", ru: "Я часто думаю о том, что принадлежу к своей этнической группе." },
          { code: "EI2", id: "Menjadi anggota suku saya adalah bagian penting dari jati diri saya.", en: "Being a member of my ethnic group is an important part of my identity.", ru: "Быть членом своей этнической группы — важная часть моей идентичности." },
          { code: "EI3", id: "Suku saya penting bagi cara saya memandang diri sendiri.", en: "My ethnic group is important to how I see myself.", ru: "Моя этническая группа важна для того, как я вижу себя." },
          { code: "EI4", id: "Saya merasa memiliki ikatan dengan orang-orang yang sesuku dengan saya.", en: "I feel bonded with people from my ethnic group.", ru: "Я чувствую связь с людьми из моей этнической группы." },
          { code: "EI5", id: "Apa yang terjadi pada suku saya di Indonesia ikut memengaruhi hidup saya.", en: "What happens to my ethnic group in Indonesia also affects my life.", ru: "То, что происходит с моей этнической группой в Индонезии, влияет и на мою жизнь." }
        ]
      },
      {
        key: "RGI", scale: "agree", letter: "D",
        title: { id: "Daerah asal Anda", en: "Your home region", ru: "Ваш регион происхождения" },
        short: { id: "Daerah asal", en: "Home region", ru: "Регион происхождения" },
        intro: {
          id: "Daerah asal adalah provinsi atau wilayah yang Anda anggap sebagai tempat asal, walaupun Anda sekarang tinggal di tempat lain.",
          en: "Your home region is the province or area you consider your place of origin, even if you now live somewhere else.",
          ru: "Регион происхождения — это провинция или территория, которую вы считаете своей родиной, даже если сейчас живёте в другом месте."
        },
        items: [
          { code: "RGI1", id: "Saya sering memikirkan bahwa saya berasal dari daerah asal saya.", en: "I often think about the fact that I come from my home region.", ru: "Я часто думаю о том, что я родом из своего региона происхождения." },
          { code: "RGI2", id: "Berasal dari daerah saya adalah bagian penting dari jati diri saya.", en: "Coming from my home region is an important part of my identity.", ru: "Происхождение из моего региона — важная часть моей идентичности." },
          { code: "RGI3", id: "Daerah asal saya penting bagi cara saya memandang diri sendiri.", en: "My home region is important to how I see myself.", ru: "Мой регион происхождения важен для того, как я вижу себя." },
          { code: "RGI4", id: "Saya merasa memiliki ikatan dengan orang-orang yang sedaerah dengan saya.", en: "I feel bonded with people from my home region.", ru: "Я чувствую связь с людьми из моего региона происхождения." },
          { code: "RGI5", id: "Apa yang terjadi pada daerah asal saya ikut memengaruhi hidup saya.", en: "What happens in my home region also affects my life.", ru: "То, что происходит в моём регионе происхождения, влияет и на мою жизнь." }
        ]
      },
      {
        key: "PTR", scale: "agree", letter: "E",
        title: { id: "Lembaga politik", en: "Political institutions", ru: "Политические институты" },
        short: { id: "Lembaga politik", en: "Political institutions", ru: "Политические институты" },
        intro: null,
        items: [
          { code: "PTR1", id: "Saya percaya pada pengadilan di Indonesia.", en: "I trust the courts in Indonesia.", ru: "Я доверяю судам в Индонезии." },
          { code: "PTR2", id: "Saya percaya pada pemerintah pusat.", en: "I trust the central government.", ru: "Я доверяю центральному правительству." },
          { code: "PTR3", id: "Saya percaya pada partai politik di Indonesia.", en: "I trust political parties in Indonesia.", ru: "Я доверяю политическим партиям в Индонезии." },
          { code: "PTR4", id: "Saya percaya pada Dewan Perwakilan Rakyat (DPR).", en: "I trust the House of Representatives (DPR).", ru: "Я доверяю Палате представителей (ДПР)." },
          { code: "PTR5", id: "Saya percaya pada penyelenggaraan pemilu di Indonesia.", en: "I trust the way elections are run in Indonesia.", ru: "Я доверяю организации выборов в Индонезии." },
          // Baris ketelitian: perangkat prosedural, bukan item konstruk. Jawaban yang benar: 2 (Tidak setuju).
          { code: "ATT1", procedural: true, id: "Untuk memastikan ketelitian, pilih “Tidak setuju” pada baris ini.", en: "To make sure you are reading carefully, please choose “Disagree” for this row.", ru: "Чтобы убедиться, что вы внимательно читаете, выберите «Не согласен» для этой строки." }
        ]
      },
      {
        key: "PT", scale: "agree", letter: "F1",
        title: { id: "Hubungan dengan kelompok lain", en: "Relations with other groups", ru: "Отношения с другими группами" },
        short: { id: "Kelompok lain", en: "Other groups", ru: "Другие группы" },
        intro: {
          id: "“Kelompok saya” berarti kelompok yang menjadi bagian dari diri Anda: umat agama Anda, suku Anda, atau masyarakat daerah asal Anda. “Kelompok lain” berarti kelompok agama, suku, atau daerah yang berbeda.",
          en: "“My group” means a group that is part of who you are: your religious community, your ethnic group, or the people of your home region. “Other groups” means religious, ethnic, or regional groups that are different from yours.",
          ru: "«Моя группа» — это группа, которая является частью вас: ваша религиозная община, ваша этническая группа или жители вашего региона происхождения. «Другие группы» — это религиозные, этнические или региональные группы, отличные от вашей."
        },
        items: [
          { code: "PT1", id: "Saya khawatir peluang kerja bagi kelompok saya berkurang karena kehadiran kelompok lain.", en: "I worry that job opportunities for my group will decrease because of the presence of other groups.", ru: "Я опасаюсь, что возможности трудоустройства для моей группы сократятся из-за присутствия других групп." },
          { code: "PT2", id: "Saya khawatir keamanan di lingkungan saya menurun karena kehadiran kelompok lain.", en: "I worry that safety in my neighbourhood will decline because of the presence of other groups.", ru: "Я опасаюсь, что безопасность в моём районе ухудшится из-за присутствия других групп." },
          { code: "PT3", id: "Perpindahan kelompok lain ke daerah tempat tinggal saya mengancam kelompok saya.", en: "The movement of other groups into my area of residence threatens my group.", ru: "Переселение других групп в мой район проживания угрожает моей группе." },
          { code: "PT4", id: "Kebiasaan kelompok lain mengancam cara hidup kelompok saya.", en: "The customs of other groups threaten the way of life of my group.", ru: "Обычаи других групп угрожают образу жизни моей группы." },
          { code: "PT5", id: "Saya khawatir adat atau tradisi kelompok saya hilang karena kehadiran kelompok lain.", en: "I worry that my group's customs or traditions will be lost because of the presence of other groups.", ru: "Я опасаюсь, что обычаи или традиции моей группы исчезнут из-за присутствия других групп." }
        ]
      },
      {
        key: "PM", scale: "agree", letter: "F2",
        title: { id: "Kesediaan bertindak", en: "Willingness to act", ru: "Готовность к действиям" },
        short: { id: "Kesediaan bertindak", en: "Willingness to act", ru: "Готовность к действиям" },
        intro: null,
        items: [
          { code: "PM1", id: "Saya bersedia bergabung dengan organisasi yang memperjuangkan hak politik dan hukum kelompok saya.", en: "I am willing to join an organization that fights for the political and legal rights of my group.", ru: "Я готов(а) вступить в организацию, которая отстаивает политические и правовые права моей группы." },
          { code: "PM2", id: "Saya bersedia menyumbangkan uang kepada organisasi yang memperjuangkan hak politik dan hukum kelompok saya.", en: "I am willing to donate money to an organization that fights for the political and legal rights of my group.", ru: "Я готов(а) пожертвовать деньги организации, которая отстаивает политические и правовые права моей группы." },
          { code: "PM3", id: "Saya bersedia menjadi relawan (misalnya menyebarkan selebaran atau mengajak anggota baru) untuk organisasi yang memperjuangkan hak politik dan hukum kelompok saya.", en: "I am willing to volunteer (for example, distributing leaflets or recruiting new members) for an organization that fights for the political and legal rights of my group.", ru: "Я готов(а) стать волонтёром (например, раздавать листовки или привлекать новых членов) в организации, которая отстаивает политические и правовые права моей группы." },
          { code: "PM4", id: "Saya bersedia menempuh perjalanan satu jam untuk ikut pertemuan umum, protes, atau unjuk rasa damai yang mendukung kelompok saya.", en: "I am willing to travel for one hour to join a public meeting, protest, or peaceful demonstration that supports my group.", ru: "Я готов(а) ехать один час, чтобы участвовать в публичной встрече, протесте или мирной демонстрации в поддержку моей группы." }
        ]
      }
    ],

    // Data demografis (Bagian G). Semua opsional. Kode numerik sesuai codebook.
    demographics: [
      {
        key: "gender", type: "radio", label: { id: "Jenis kelamin", en: "Gender", ru: "Пол" },
        options: [
          opt(1, "Laki-laki", "Male", "Мужской"),
          opt(2, "Perempuan", "Female", "Женский"),
          opt(3, "Tidak ingin menjawab", "Prefer not to answer", "Не хочу отвечать")
        ]
      },
      { key: "age", type: "number", label: { id: "Usia", en: "Age", ru: "Возраст" } },
      {
        key: "education", type: "radio", label: { id: "Pendidikan terakhir", en: "Highest education", ru: "Последнее полученное образование" },
        options: [
          opt(1, "SMP atau di bawahnya", "Junior high school or below", "Неполное среднее или ниже"),
          opt(2, "SMA/sederajat", "Senior high school or equivalent", "Среднее (SMA или эквивалент)"),
          opt(3, "Diploma", "Diploma", "Диплом (Diploma)"),
          opt(4, "S1", "Bachelor (S1)", "Бакалавр (S1)"),
          opt(5, "S2/S3", "Master or doctorate (S2/S3)", "Магистр или доктор (S2/S3)")
        ]
      },
      {
        key: "religion", type: "radio", label: { id: "Agama atau kepercayaan", en: "Religion or belief", ru: "Религия или вероисповедание" },
        options: [
          opt(1, "Islam", "Islam", "Ислам"),
          opt(2, "Kristen Protestan", "Protestant Christianity", "Протестантское христианство"),
          opt(3, "Katolik", "Catholicism", "Католицизм"),
          opt(4, "Hindu", "Hinduism", "Индуизм"),
          opt(5, "Buddha", "Buddhism", "Буддизм"),
          opt(6, "Khonghucu", "Confucianism", "Конфуцианство"),
          opt(7, "Penghayat kepercayaan", "Indigenous belief (penghayat kepercayaan)", "Традиционная вера (penghayat kepercayaan)"),
          opt(8, "Lainnya", "Other", "Другое"),
          opt(9, "Tidak ingin menjawab", "Prefer not to answer", "Не хочу отвечать")
        ]
      },
      {
        // Kode 41 = Lainnya (memunculkan kolom isian singkat), 42 = Tidak ingin menjawab.
        key: "ethnicity", type: "select", otherCode: 41, otherKey: "ethnicity_other",
        label: { id: "Suku", en: "Ethnic group", ru: "Этническая группа" },
        options: SUKU.map(function (name, i) { return opt(i + 1, name, name, name); })
          .concat([
            opt(41, "Lainnya", "Other", "Другое"),
            opt(42, "Tidak ingin menjawab", "Prefer not to answer", "Не хочу отвечать")
          ])
      },
      {
        key: "province_origin", type: "select", label: { id: "Provinsi asal", en: "Province of origin", ru: "Провинция происхождения" },
        options: PROVINCES.map(function (p, i) { return opt(i + 1, p, p, p); })
      },
      {
        key: "province_now", type: "select", label: { id: "Provinsi tempat tinggal sekarang", en: "Current province of residence", ru: "Провинция текущего проживания" },
        options: PROVINCES.map(function (p, i) { return opt(i + 1, p, p, p); })
      },
      {
        key: "settlement", type: "radio", label: { id: "Tempat tinggal", en: "Type of residence", ru: "Тип населённого пункта" },
        options: [
          opt(1, "Kota", "City", "Город"),
          opt(2, "Desa", "Village", "Деревня")
        ]
      },
      {
        key: "closest_group", type: "radio",
        label: {
          id: "Dari ketiga kelompok berikut, mana yang paling dekat dengan Anda? Pilih satu.",
          en: "Which of the following three groups is closest to you? Choose one.",
          ru: "Какая из следующих трёх групп вам ближе всего? Выберите одну."
        },
        options: [
          opt(1, "Kelompok agama saya", "My religious group", "Моя религиозная группа"),
          opt(2, "Suku saya", "My ethnic group", "Моя этническая группа"),
          opt(3, "Masyarakat daerah asal saya", "The people of my home region", "Жители моего региона происхождения")
        ]
      }
    ]
  };
})();
