/**
 * Oʻzbek (lotin) — asosiy til.
 * Matnlar dizayn-referensdan soʻzma-soʻz olingan:
 * design_handoff_aigram_homepage/aigram-homepage-reference.html
 *
 * Apostroflar: ʻ (U+02BB) — oʻ/gʻ, ʼ (U+02BC) — taʼlim/masʼul/AIʼni.
 * `mobile*` kalitlari — mobil artbordda qisqartirilgan variantlar.
 */
import { cabinetUz } from './cabinet.uz.ts'

export const uz = {
  cabinet: cabinetUz,

  meta: {
    title: 'AI Gram — Bitta xabar. Butun tizim ishga tushadi.',
    description:
      'AI Gram mijozni tushunadi, tekshirilgan javob beradi va har bir murojaatni CRMdagi boshqariladigan jarayonga aylantiradi.',
    htmlLang: 'uz',
  },

  header: {
    nav: [
      { id: 'mahsulot', label: 'Mahsulot', href: '#mahsulot' },
      { id: 'qanday', label: 'Qanday ishlaydi', href: '#qanday-ishlaydi' },
      { id: 'crm', label: 'CRM', href: '#crm' },
      { id: 'xavfsizlik', label: 'Xavfsizlik', href: '#xavfsizlik' },
      { id: 'imkoniyatlar', label: 'Imkoniyatlar', href: '#imkoniyatlar' },
    ],
    navLabel: 'Asosiy menyu',
    cta: 'Demoni koʻrish',
    login: 'Kirish',
    menuOpen: 'Menyuni ochish',
    menuClose: 'Menyuni yopish',
  },

  hero: {
    eyebrow: 'Oʻzbekiston biznesi uchun AI savdo infratuzilmasi',
    titleLines: ['Bitta xabar.', 'Butun tizim', 'ishga tushadi.'],
    support:
      'AI Gram mijozni tushunadi, tekshirilgan javob beradi va har bir murojaatni CRMdagi boshqariladigan jarayonga aylantiradi.',
    ctaPrimary: 'Ishlashini koʻrish',
    ctaSecondary: 'MVP bilan tanishish',
    message:
      'Assalomu alaykum! 42-razmer oq krossovka bormi? Toshkentga yetkazib bera olasizmi?',
    messageMeta: 'TELEGRAM · HOZIRGINA · KIRUVCHI XABAR',
    messageMetaMobile: 'TELEGRAM · HOZIRGINA',
    chips: ['til: oʻzbek', 'niyat: mahsulot + yetkazish', 'oq · 42 · Toshkent'],
    chipsMobile: ['til: oʻzbek', 'niyat: mahsulot', 'oq · 42 · Toshkent'],
    entryStrip: 'SIGNAL TIZIM BOʻYLAB HARAKATLANADI ↓',
  },

  problem: {
    eyebrow: 'Muammo',
    title: 'Mijoz yozadi. Javob esa kechikadi — yoki umuman kelmaydi.',
    lead: 'Telegram va Instagramdagi yozishmalar xodimlar oʻrtasida tarqalib ketadi: kim javob berdi, kim unutdi — hech kim aniq bilmaydi. Har bir javobsiz xabar — yoʻqotilgan mijoz.',
    lost: [
      { text: 'Assalomu alaykum, katalog bormi?', meta: 'IG · 3 SOAT JAVOBSIZ' },
      { text: 'Yetkazib berish qancha vaqt oladi?', meta: 'TG · BOSHQA XODIMGA OʻTDI' },
      { text: 'Buyurtmam qayerda qoldi?', meta: 'TG · UNUTILDI' },
      { text: 'Qaysi ranglar mavjud?', meta: 'IG · YOʻQOLIB QOLDI' },
    ],
    lostMobileMeta: ['IG · 3 SOAT JAVOBSIZ', 'TG · UNUTILDI'],
    bridge: 'AI GRAM',
    inbox: {
      title: 'Yagona Inbox',
      meta: 'TG + IG · 24/7',
      rows: [
        { name: 'Dilnoza R.', preview: '42-razmer oq krossovka…', status: 'AI JAVOB BERDI', tone: 'lime' },
        { name: 'Sardor A.', preview: 'Yetkazib berish haqida…', status: 'CRMGA YOZILDI', tone: 'ultramarine' },
        { name: 'Bekzod M.', preview: 'Murakkab savol…', status: 'MENEJERDA', tone: 'coral' },
        { name: 'Nilufar S.', preview: 'Vector, 42, Chilonzor…', status: 'BUYURTMA', tone: 'lime' },
      ],
    },
  },

  journey: {
    eyebrow: 'Qanday ishlaydi',
    title: 'Bitta xabarning yoʻli.',
    lead: 'Yuqoridagi xabar — oʻsha-oʻsha. Skroll davomida u tizimning har bir bosqichidan oʻtib, shaklini oʻzgartiradi.',
    leadMobile: 'Xuddi shu xabar tizimning har bir bosqichidan oʻtib, shaklini oʻzgartiradi.',
    note: 'SCROLL-DRIVEN SAHNA — JONLI SAHIFADA BOSQICHLAR SKROLL BILAN ALMASHINADI',
    step01: {
      title: 'Xabar qabul qilindi',
      message: 'Assalomu alaykum! 42-razmer oq krossovka bormi? Toshkentga yetkazib bera olasizmi?',
      messageMobile: '42-razmer oq krossovka bormi? Toshkentga…',
      meta: 'TELEGRAM · 24/7 QABUL',
    },
    step02: {
      title: 'Til aniqlandi: oʻzbekcha',
      titleMobile: 'Til aniqlandi',
      chips: ['til: oʻzbek (lotin)', 'ishonch: yuqori'],
      chipsMobile: ['til: oʻzbek (lotin)'],
    },
    step03: {
      title: 'Niyat aniqlandi',
      chips: ['niyat: mahsulot mavjudligi', 'qoʻshimcha: yetkazib berish'],
      chipsMobile: ['mahsulot mavjudligi', 'yetkazib berish'],
    },
    step04: {
      title: 'Parametrlar ajratildi',
      fields: [
        { label: 'mahsulot', value: 'krossovka' },
        { label: 'rang', value: 'oq' },
        { label: 'razmer', value: '42' },
        { label: 'shahar', value: 'Toshkent' },
      ],
      fieldsMobile: [
        { label: 'mahsulot', value: 'krossovka' },
        { label: 'rang · razmer', value: 'oq · 42' },
        { label: 'shahar', value: 'Toshkent' },
      ],
    },
    step05: {
      title: 'Katalog va bilimlar bazasi tekshirildi',
      titleMobile: 'Katalog tekshirildi',
      rows: [
        { name: 'Vector · 42 · oq', status: 'omborda' },
        { name: 'Piko · 42 · oq', status: 'omborda' },
      ],
      source: 'MANBA: KATALOG · BILIMLAR BAZASI — FAQAT TASDIQLANGAN MAʼLUMOT',
    },
    step06: {
      title: 'Javob guardrails orqali tasdiqlandi',
      titleMobile: 'Guardrails tasdiqladi',
      checks: ['Faktlar katalogga mos', 'Asossiz vaʼdalar yoʻq', 'Noaniq javob aniqlanmadi'],
      badge: 'TASDIQLANDI — YUBORISHGA TAYYOR',
    },
    step07: {
      title: 'CRMda yangi murojaat yaratildi',
      titleMobile: 'CRMda murojaat yaratildi',
      name: 'Dilnoza R.',
      channel: 'TELEGRAM',
      stageLabel: 'Bosqich',
      stageValue: 'Yangi soʻrov',
      ownerLabel: 'Masʼul',
      ownerValue: 'Aziz T.',
      interest: 'Qiziqish — Vector, 42, oq · Toshkent',
      summaryLabel: 'AI XULOSA · ',
      summary: 'Mijoz 42-razmer oq krossovka soʻradi, Toshkentga yetkazishga qiziqdi.',
      mobileLine: 'Yangi soʻrov · Aziz T. · Vector, 42, oq',
    },
    step08: {
      title: 'Keyingi harakat belgilandi',
      action: 'Manzil va toʻlovni aniqlashtirish',
      owner: 'masʼul: Aziz T.',
    },
  },

  conversation: {
    eyebrow: 'Jonli suhbat',
    title: 'Tabiiy oʻzbek tilida. Katalogga asoslanib.',
    lead: 'Suhbat AI Gram ish stolida boradi: chapda mijoz bilan yozishma, oʻngda esa xuddi shu suhbatdan avtomatik yigʻilayotgan murojaat kartasi.',
    desk: '· Ish stoli',
    tabs: ['Suhbat', 'Mijoz', 'Tarix'],
    sample: 'SAMPLE DATA — REPLACE BEFORE DELIVERY',
    sampleShort: 'SAMPLE DATA',
    messages: [
      {
        role: 'client',
        text: 'Assalomu alaykum! 42-razmer oq krossovka bormi? Toshkentga yetkazib bera olasizmi?',
        tags: [] as { text: string; tone: string }[],
      },
      {
        role: 'ai',
        text: 'Assalomu alaykum! Ha, katalogda 42-razmer oq krossovkadan 2 ta model bor: **Vector** va **Piko**. Toshkent boʻylab yetkazib beramiz. Qaysi biri qiziqtiradi?',
        tags: [
          { text: 'AI · AVTOMATIK', tone: 'ultramarine' },
          { text: '✓ KATALOG BOʻYICHA', tone: 'lime' },
        ],
      },
      { role: 'client', text: 'Vector modelini koʻrsam boʻladimi?', tags: [] },
      {
        role: 'ai',
        text: 'Albatta! Vector — 42-razmer, oq, hozir omborda mavjud. Rasm va tavsifini yubordim. Yetkazib berish uchun qaysi tumanda boʻlasiz?',
        tags: [{ text: 'AI · ANIQLASHTIRUVCHI SAVOL', tone: 'ultramarine' }],
      },
      { role: 'client', text: 'Chilonzor tumaniga.', tags: [] },
      {
        role: 'ai',
        text: 'Qabul qilindi! Buyurtmani rasmiylashtirish uchun ismingiz va telefon raqamingizni qoldirasizmi?',
        tags: [{ text: '→ BUYURTMA BOSQICHIGA OʻTMOQDA', tone: 'coral' }],
      },
    ],
    messagesMobile: [
      {
        role: 'client',
        text: '42-razmer oq krossovka bormi? Toshkentga yetkazib bera olasizmi?',
        tags: [] as { text: string; tone: string }[],
      },
      {
        role: 'ai',
        text: 'Assalomu alaykum! Ha, katalogda 2 ta model bor: **Vector** va **Piko**. Toshkent boʻylab yetkazamiz. Qaysi biri qiziqtiradi?',
        tags: [
          { text: 'AI', tone: 'ultramarine' },
          { text: '✓ KATALOG', tone: 'lime' },
        ],
      },
      { role: 'client', text: 'Chilonzor tumaniga.', tags: [] },
      {
        role: 'ai',
        text: 'Qabul qilindi! Ismingiz va telefon raqamingizni qoldirasizmi?',
        tags: [{ text: '→ BUYURTMA BOSQICHI', tone: 'coral' }],
      },
    ],
    card: {
      label: 'MUROJAAT KARTASI · AVTOMATIK',
      name: 'Dilnoza R.',
      fields: [
        { label: 'manba', value: 'Telegram', accent: false },
        { label: 'til', value: 'oʻzbek (lotin)', accent: false },
        { label: 'qiziqish', value: 'Vector · 42 · oq', accent: true },
        { label: 'manzil', value: 'Chilonzor tumani', accent: false },
      ],
      stageLabel: 'bosqich',
      stageValue: 'Buyurtma rasmiylashtirilmoqda',
      stageValueMobile: 'Buyurtma',
      summaryLabel: 'AI XULOSA · ',
      summary: 'Mijoz Vector modelini tanladi, Chilonzorga yetkazish kerak. Aloqa maʼlumotlari soʻralmoqda.',
      summaryMobile: 'Model tanlandi, manzil aniq. Kontakt soʻralmoqda.',
      nextLabel: 'Keyingi qadam',
      nextValue: 'Kontaktni olish',
      mobileLine: 'Vector · 42 · oq · Chilonzor',
      mobileLine2: 'Masʼul: Aziz T. · Keyingi qadam: kontakt olish',
      cta: 'Menejerga uzatish',
    },
  },

  crm: {
    eyebrow: 'CRM',
    title: 'Har bir murojaat — boshqariladigan jarayon.',
    lead: 'AI Gram alohida CRM talab qilmaydi — u ichida. Suhbat, karta, bosqich, masʼul, vazifa va analitika bitta oynada.',
    sample: 'SAMPLE DATA — REPLACE BEFORE DELIVERY',
    sampleShort: 'SAMPLE DATA',
    search: 'Qidirish: mijoz, telefon, mahsulot…',
    filters: ['Barchasi', 'Telegram', 'Instagram', 'Menejerda'],
    avatar: 'AT',
    nav: ['Inbox', 'Voronka', 'Mijozlar', 'Vazifalar', 'Analitika', 'Sozlamalar'],
    navMobile: ['Inbox', 'Voronka', 'Analitika'],
    leads: [
      { name: 'Dilnoza R.', time: 'hozirgina', timeMobile: 'hozirgina', preview: 'Chilonzor tumaniga.', status: 'AI FAOL · BUYURTMA', tone: 'lime' },
      { name: 'Bekzod M.', time: '4 daqiqa', timeMobile: '4 daq', preview: 'Korporativ buyurtma boʻyicha…', status: 'MENEJERDA · QOʻLDA', tone: 'coral' },
      { name: 'Nilufar S.', time: '12 daqiqa', timeMobile: '12 daq', preview: 'Yetkazib berish muddati…', status: 'AI JAVOB BERDI', tone: 'lime' },
      { name: 'Sardor A.', time: '28 daqiqa', timeMobile: '28 daq', preview: 'Instagram: rang variantlari…', status: 'CRMGA YOZILDI', tone: 'ultramarine' },
    ],
    detail: {
      name: 'Dilnoza R.',
      tags: ['yangi mijoz', 'krossovka', 'toshkent'],
      channel: 'TELEGRAM',
      thread: [
        { role: 'client', text: '— 42-razmer oq krossovka bormi?' },
        { role: 'ai', text: '— Ha, 2 ta model bor: Vector va Piko…' },
        { role: 'client', text: '— Vector modelini koʻrsam boʻladimi?' },
        { role: 'ai', text: '— Albatta! Vector omborda mavjud…' },
      ],
      threadMeta: 'TOʻLIQ TARIX — 6 XABAR',
      summaryLabel: 'AI XULOSA · ',
      summary: 'Qiziqish yuqori: model tanlandi, manzil aniq. Kontakt olingach buyurtmani tasdiqlash kerak.',
      summaryMobile: 'Qiziqish yuqori, buyurtmani tasdiqlash kerak.',
      stopAi: 'AIʼni toʻxtatish',
      takeOver: 'Suhbatni qoʻlga olish',
      takeOverMobile: 'Qoʻlga olish',
      cardLabelMobile: 'KARTA · DILNOZA R.',
    },
    panel: {
      label: 'KARTA MAʼLUMOTLARI',
      fields: [
        { label: 'qiziqish', value: 'Vector · 42 · oq', tone: 'ink' },
        { label: 'bosqich', value: 'Buyurtma', tone: 'coral' },
        { label: 'masʼul', value: 'Aziz T.', tone: 'muted' },
        { label: 'vazifa', value: 'Kontakt olish · bugun', tone: 'muted' },
      ],
      ownerMobile: 'Aziz T. · vazifa: kontakt olish',
      funnelLabel: 'VORONKA',
      funnel: [
        { label: 'Yangi soʻrov', labelMobile: 'Yangi', width: 110, widthMobile: 64, tone: 'cyan' },
        { label: 'Aloqada', labelMobile: 'Aloqada', width: 84, widthMobile: 48, tone: 'ultramarine' },
        { label: 'Buyurtma', labelMobile: 'Buyurtma', width: 56, widthMobile: 36, tone: 'coral' },
        { label: 'Yakunlandi', labelMobile: 'Yakunlandi', width: 34, widthMobile: 22, tone: 'lime' },
      ],
      analyticsLabel: 'ANALITIKA · 7 KUN',
      analyticsNote: 'QIYMATLAR SHARTLI — SAMPLE',
    },
  },

  safety: {
    eyebrow: 'Xavfsizlik va boshqaruv',
    title: 'AI kuchli. Boshqaruv — sizda.',
    lead: 'AI Gram faqat tasdiqlangan manbalardan javob beradi, ishonchi past boʻlsa — oʻzi menejerni chaqiradi. Har bir harakat tarixda qoladi.',
    levelsLabel: 'AI AVTONOMLIK DARAJALARI',
    levelsLabelMobile: 'AVTONOMLIK DARAJALARI',
    levels: [
      {
        title: 'L0 · Kuzatuvchi',
        description: 'AI faqat javob taklif qiladi, yubormaydi',
        mobile: 'L0 · Kuzatuvchi — faqat taklif qiladi',
        active: false,
      },
      {
        title: 'L1 · Yordamchi',
        description: 'Oddiy savollarga oʻzi javob beradi, murakkabini soʻraydi',
        mobile: 'L1 · Yordamchi — oddiy savollarga oʻzi javob beradi',
        active: true,
      },
      {
        title: 'L2 · Avtopilot',
        description: 'Butun jarayonni mustaqil olib boradi',
        mobile: 'L2 · Avtopilot — mustaqil olib boradi',
        active: false,
      },
    ],
    takeOver: 'Istalgan paytda suhbatni qoʻlga oling',
    takeOverMobile: 'Istalgan paytda qoʻlga oling',
    stopAi: 'AIʼni toʻxtatish',
    chainLabel: 'JAVOB TEKSHIRUV ZANJIRI',
    chainLabelMobile: 'TEKSHIRUV ZANJIRI',
    chain: [
      { text: 'Mijoz savoli qabul qilindi', tone: 'cyan' },
      { text: 'Ruxsat etilgan manbalar:', tone: 'ultramarine' },
      { text: 'Guardrails: faktlar, vaʼdalar va mavzu doirasi tekshiriladi', tone: 'lime' },
      { text: 'Ishonch past boʻlsa — javob toʻxtatiladi, menejerga bildirishnoma boradi', tone: 'coral' },
      { text: 'Menejer suhbatni davom ettiradi — AI kontekstni topshiradi', tone: 'ivory' },
    ],
    sources: { allowedA: 'katalog ✓', allowedB: 'bilimlar bazasi ✓', denied: 'ochiq internet' },
    sourcesLabelMobile: 'Manbalar:',
    guardrailsMobile: 'Guardrails faktlar va vaʼdalarni tekshiradi',
    confidenceMobilePrefix: 'Ishonch past → ',
    confidenceMobile: 'menejerga bildirishnoma',
    log: [
      { time: '12:04', text: 'AI javob yubordi — katalog asosida', tone: 'ultramarine' },
      { time: '12:04', text: 'Guardrails: tasdiqlandi', tone: 'lime' },
      { time: '12:09', text: 'Menejer suhbatni qoʻlga oldi', tone: 'coral' },
      { time: '12:09', text: 'AI toʻxtatildi — qoʻlda rejim', tone: 'ghost' },
    ],
    logMobile: ['12:04 AI javob yubordi · tasdiqlandi', '12:09 Menejer suhbatni qoʻlga oldi'],
  },

  languages: {
    eyebrow: 'Til intellekti',
    title: 'Mijoz qanday yozsa — shunday tushunadi.',
    lead: 'Oʻzbek lotin, rus, ingliz, aralash til va ogʻzaki imlo — AI Gram uchun bularning hammasi bitta til: mijozning tili.',
    rows: [
      {
        message: '«Assalomu alaykum, **krasofka** bormi?»',
        chips: [
          { text: 'til: oʻzbek · ogʻzaki imlo', tone: 'cyan' },
          { text: 'krasofka → krossovka', tone: 'lime' },
          { text: 'niyat: mahsulot', tone: 'ultramarine' },
        ],
        chipsMobile: [
          { text: 'oʻzbek · ogʻzaki imlo', tone: 'cyan' },
          { text: '→ krossovka', tone: 'lime' },
        ],
      },
      {
        message: '«Здравствуйте! Есть белые кроссовки 42 размера?»',
        chips: [
          { text: 'til: rus', tone: 'cyan' },
          { text: 'parametr: oq · 42', tone: 'ultramarine' },
          { text: 'javob: rus tilida', tone: 'neutral' },
        ],
        chipsMobile: [
          { text: 'rus', tone: 'cyan' },
          { text: 'oq · 42', tone: 'ultramarine' },
        ],
      },
      {
        message: '«Salom, **dostavka** Chilonzorga qancha vaqt?»',
        chips: [
          { text: 'til: aralash (uz + ru)', tone: 'cyan' },
          { text: 'niyat: yetkazib berish', tone: 'ultramarine' },
          { text: 'manzil: Chilonzor', tone: 'ultramarine' },
        ],
        chipsMobile: [
          { text: 'aralash (uz + ru)', tone: 'cyan' },
          { text: 'yetkazib berish', tone: 'ultramarine' },
        ],
      },
      {
        message: '«Hi! Do you deliver to Tashkent?»',
        chips: [
          { text: 'til: ingliz', tone: 'cyan' },
          { text: 'niyat: yetkazib berish', tone: 'ultramarine' },
          { text: 'javob: ingliz tilida', tone: 'neutral' },
        ],
        chipsMobile: [
          { text: 'ingliz', tone: 'cyan' },
          { text: 'yetkazib berish', tone: 'ultramarine' },
        ],
      },
    ],
    mobileRowCount: 3,
  },

  scenarios: {
    eyebrow: 'Sohalar',
    title: 'Har bir biznes oʻz tilida gaplashadi.',
    retail: {
      label: 'CHAKANA SAVDO',
      title: 'Katalog boʻyicha maslahat va buyurtma',
      description:
        'Mahsulot mavjudligi, razmer va rang tanlash, yetkazib berish — buyurtmagacha AI olib boradi.',
      clientMessage: 'Shu kurtkaning L razmeri bormi?',
      aiMessage: 'Ha, L mavjud — 2 rangda. Qaysi rang qiziqtiradi?',
      aiMessageMobile: 'Ha, L mavjud — 2 rangda.',
      aiTag: 'AI',
    },
    service: {
      label: 'XIZMAT KOʻRSATISH',
      title: 'Yozilish va vaqtni band qilish',
      quote: '«Ertaga 15:00 ga yozilsam boʻladimi?»',
      result: '→ VAQT BAND QILINDI · CRMDA VAZIFA',
      resultMobile: '→ VAQT BAND QILINDI',
    },
    education: {
      label: 'TAʼLIM',
      title: 'Kurslar boʻyicha maslahat',
      quote: '«IT kursi qachon boshlanadi? Darslar qaysi kunlari?»',
      quoteMobile: '«IT kursi qachon boshlanadi?»',
      result: '→ GURUHGA YOZILDI · OTA-ONAGA XABAR',
      resultMobile: '→ GURUHGA YOZILDI',
    },
    tourism: {
      label: 'TURIZM',
      title: 'Turlar va bandlov soʻrovlari',
      quote: '«Samarqandga 2 kishilik tur bormi, shanba kuni?»',
      quoteMobile: '«Samarqandga 2 kishilik tur bormi?»',
      chips: ['2 kishi', 'shanba', 'Samarqand'],
      resultMobile: '→ PARAMETRLAR AJRATILDI',
    },
    b2b: {
      label: 'ISHLAB CHIQARISH · B2B',
      title: 'Ulgurji va korporativ soʻrovlar',
      quote: '«Ulgurji buyurtma boʻyicha taklif olsam boʻladimi?»',
      result: '→ MASʼUL MENEJERGA BIRIKTIRILDI',
      resultMobile: '→ MENEJERGA BIRIKTIRILDI',
    },
  },

  roadmap: {
    eyebrow: 'MVP va rivojlanish',
    title: 'MVP bugun ishlaydi. Reja — ochiq.',
    mvpLabel: 'HOZIR MVPDA ISHLAYDI',
    mvpItems: [
      'Telegram va Instagramʼda AI-agent',
      'Oʻzbek, rus, ingliz va aralash tilni tushunish',
      'Katalog va bilimlar bazasidan tekshirilgan javob',
      'Mijozni maslahatdan buyurtmagacha yetaklash',
      'CRM: karta, tarix, AI xulosa, bosqich, masʼul',
      'Murakkab suhbatni menejerga uzatish',
      'Avtomatik follow-up xabarlar',
      'Murojaatlar va AI samaradorligi analitikasi',
    ],
    mvpItemsMobile:
      'Telegram va Instagramʼda AI-agent · Oʻzbek, rus, ingliz va aralash til · Katalogdan tekshirilgan javob · Buyurtmagacha yetaklash · CRM va AI xulosa · Menejerga uzatish · Follow-up · Analitika',
    testingLabel: 'SINOVDA',
    plannedLabel: 'REJADA',
    placeholderItems: ['Band 1', 'Band 2', 'Band 3'],
    placeholder: '[TASDIQLANG — PLACEHOLDER]',
    disclaimer:
      'SINOV VA REJA BANDLARI JAMOA TOMONIDAN TASDIQLANGACH TOʻLDIRILADI — NASHRDAN OLDIN ALMASHTIRING.',
    mobileRoadmapLabel: 'SINOVDA / REJADA',
    mobileRoadmapText: 'Bandlar jamoa tasdiqlagach toʻldiriladi — ',
  },

  uzbekistan: {
    eyebrow: 'Sanoat va tadbirkorlikdagi sunʼiy intellekt',
    titleLines: ['Oʻzbekiston uchun qurilgan.', 'Oʻzbek tilida oʻylaydi.'],
    paragraphs: [
      'AI Gram — mahalliy kichik va oʻrta biznes uchun yaratilgan AI infratuzilma: mijozlar bilan muloqotni avtomatlashtiradi, mahalliy tillarda ishlaydi, har bir murojaatni strukturalangan savdo jarayoniga aylantiradi.',
      'Bitta doʻkondan tortib butun soha miqyosigacha kengayadigan bu yondashuv — milliy AI ekotizimining amaliy poydevoriga qoʻshilgan hissa.',
    ],
    paragraphMobile:
      'AI Gram — mahalliy kichik va oʻrta biznes uchun AI infratuzilma: muloqotni avtomatlashtiradi, mahalliy tillarda ishlaydi, har bir murojaatni strukturalangan savdo jarayoniga aylantiradi.',
    theses: [
      { text: 'Mahalliy tillar', tone: 'cyan' },
      { text: 'MSB avtomatlashtiruvi', tone: 'ultramarine' },
      { text: 'Strukturalangan savdo', tone: 'lime' },
      { text: 'Sohalararo masshtab', tone: 'coral' },
    ],
    girih: 'GIRIH GEOMETRIYASI → MAʼLUMOT MARSHRUTI',
  },

  final: {
    message: '42-razmer oq krossovka bormi?',
    messageMeta: 'KIRUVCHI XABAR',
    brand: 'AI GRAM',
    card: {
      name: 'Dilnoza R.',
      badge: 'TEKSHIRILDI ✓',
      line1: 'Vector · 42 · oq · Chilonzor',
      stageLabel: 'Bosqich: ',
      stageValue: 'Buyurtma',
      ownerLabel: ' · Masʼul: ',
      ownerValue: 'Aziz T.',
    },
    titleLines: [
      'Xabarni shunchaki javobsiz qoldirmang.',
      'Uni boshqariladigan jarayonga aylantiring.',
    ],
    cta: 'AI Gram ishlashini koʻrish',
  },

  footer: {
    tagline: 'Oʻzbekiston biznesi uchun AI savdo infratuzilmasi.',
    columns: [
      {
        label: 'MAHSULOT',
        links: [
          { label: 'Qanday ishlaydi', href: '#qanday-ishlaydi' },
          { label: 'CRM', href: '#crm' },
          { label: 'Xavfsizlik', href: '#xavfsizlik' },
          { label: 'Imkoniyatlar', href: '#imkoniyatlar' },
        ],
      },
      {
        label: 'SOHALAR',
        links: [
          { label: 'Chakana savdo', href: '#imkoniyatlar' },
          { label: 'Xizmat koʻrsatish', href: '#imkoniyatlar' },
          { label: 'Taʼlim', href: '#imkoniyatlar' },
          { label: 'Turizm · B2B', href: '#imkoniyatlar' },
        ],
      },
    ],
    contactLabel: 'ALOQA',
    phone: '[telefon — tasdiqlang]',
    email: '[email — tasdiqlang]',
    contactsMobile: '[telefon — tasdiqlang] · [email — tasdiqlang]',
    city: 'Toshkent, Oʻzbekiston',
    copyright: '© 2026 AI Gram',
    copyrightMobile: '© 2026 AI Gram · Toshkent, Oʻzbekiston',
    privacy: 'Maxfiylik siyosati',
  },
}
