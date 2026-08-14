import type { Dictionary } from './dictionary'

/**
 * DRAFT TRANSLATION — awaiting client approval.
 * Handoff (раздел «Языки») говорит, что RU-копирайтинг предоставит заказчик.
 * Ниже — рабочий перевод с узбекского оригинала: смысл и тон сохранены,
 * маркеры SAMPLE DATA и PLACEHOLDER оставлены на месте.
 * Заменить на утверждённый копирайтинг перед публикацией.
 */
import { cabinetRu } from './cabinet.ru.ts'

export const ru: Dictionary = {
  cabinet: cabinetRu,

  meta: {
    title: 'AI Gram — Одно сообщение. Вся система в работе.',
    description:
      'AI Gram понимает клиента, отвечает проверенными данными и превращает каждое обращение в управляемый процесс в CRM.',
    htmlLang: 'ru',
  },

  header: {
    nav: [
      { id: 'mahsulot', label: 'Продукт', href: '#mahsulot' },
      { id: 'qanday', label: 'Как работает', href: '#qanday-ishlaydi' },
      { id: 'crm', label: 'CRM', href: '#crm' },
      { id: 'xavfsizlik', label: 'Безопасность', href: '#xavfsizlik' },
      { id: 'imkoniyatlar', label: 'Возможности', href: '#imkoniyatlar' },
    ],
    navLabel: 'Главное меню',
    cta: 'Смотреть демо',
    login: 'Войти',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
  },

  hero: {
    eyebrow: 'AI-инфраструктура продаж для бизнеса Узбекистана',
    // Перенос строк подобран под 94px: по-русски заголовок занимает 4 строки.
    titleLines: ['Одно', 'сообщение.', 'Вся система', 'в работе.'],
    support:
      'AI Gram понимает клиента, отвечает проверенными данными и превращает каждое обращение в управляемый процесс в CRM.',
    ctaPrimary: 'Посмотреть, как работает',
    ctaSecondary: 'Познакомиться с MVP',
    message:
      'Здравствуйте! Есть белые кроссовки 42 размера? Доставите в Ташкент?',
    messageMeta: 'TELEGRAM · ТОЛЬКО ЧТО · ВХОДЯЩЕЕ СООБЩЕНИЕ',
    messageMetaMobile: 'TELEGRAM · ТОЛЬКО ЧТО',
    chips: ['язык: русский', 'намерение: товар + доставка', 'белые · 42 · Ташкент'],
    chipsMobile: ['язык: русский', 'намерение: товар', 'белые · 42 · Ташкент'],
    entryStrip: 'СИГНАЛ ИДЁТ ЧЕРЕЗ СИСТЕМУ ↓',
  },

  problem: {
    eyebrow: 'Проблема',
    title: 'Клиент пишет. А ответ опаздывает — или не приходит вовсе.',
    lead: 'Переписки в Telegram и Instagram расходятся между сотрудниками: кто ответил, кто забыл — точно не знает никто. Каждое сообщение без ответа — потерянный клиент.',
    lost: [
      { text: 'Здравствуйте, каталог есть?', meta: 'IG · 3 ЧАСА БЕЗ ОТВЕТА' },
      { text: 'Сколько времени занимает доставка?', meta: 'TG · УШЛО ДРУГОМУ СОТРУДНИКУ' },
      { text: 'Где мой заказ?', meta: 'TG · ЗАБЫЛИ' },
      { text: 'Какие цвета есть?', meta: 'IG · ПОТЕРЯЛОСЬ' },
    ],
    lostMobileMeta: ['IG · 3 ЧАСА БЕЗ ОТВЕТА', 'TG · ЗАБЫЛИ'],
    bridge: 'AI GRAM',
    inbox: {
      title: 'Единый Inbox',
      meta: 'TG + IG · 24/7',
      rows: [
        { name: 'Дилноза Р.', preview: 'Белые кроссовки 42…', status: 'AI ОТВЕТИЛ', tone: 'lime' },
        { name: 'Сардор А.', preview: 'Вопрос о доставке…', status: 'ЗАПИСАНО В CRM', tone: 'ultramarine' },
        { name: 'Бекзод М.', preview: 'Сложный вопрос…', status: 'У МЕНЕДЖЕРА', tone: 'coral' },
        { name: 'Нилуфар С.', preview: 'Vector, 42, Чиланзар…', status: 'ЗАКАЗ', tone: 'lime' },
      ],
    },
  },

  journey: {
    eyebrow: 'Как работает',
    title: 'Путь одного сообщения.',
    lead: 'Сообщение выше — то же самое. По мере скролла оно проходит каждый этап системы и меняет форму.',
    leadMobile: 'То же сообщение проходит каждый этап системы и меняет форму.',
    note: 'SCROLL-DRIVEN СЦЕНА — НА ЖИВОЙ СТРАНИЦЕ ЭТАПЫ СМЕНЯЮТСЯ СКРОЛЛОМ',
    step01: {
      title: 'Сообщение принято',
      message: 'Здравствуйте! Есть белые кроссовки 42 размера? Доставите в Ташкент?',
      messageMobile: 'Есть белые кроссовки 42 размера? В Ташкент…',
      meta: 'TELEGRAM · ПРИЁМ 24/7',
    },
    step02: {
      title: 'Язык определён: русский',
      titleMobile: 'Язык определён',
      chips: ['язык: русский', 'уверенность: высокая'],
      chipsMobile: ['язык: русский'],
    },
    step03: {
      title: 'Намерение определено',
      chips: ['намерение: наличие товара', 'дополнительно: доставка'],
      chipsMobile: ['наличие товара', 'доставка'],
    },
    step04: {
      title: 'Параметры выделены',
      fields: [
        { label: 'товар', value: 'кроссовки' },
        { label: 'цвет', value: 'белый' },
        { label: 'размер', value: '42' },
        { label: 'город', value: 'Ташкент' },
      ],
      fieldsMobile: [
        { label: 'товар', value: 'кроссовки' },
        { label: 'цвет · размер', value: 'белый · 42' },
        { label: 'город', value: 'Ташкент' },
      ],
    },
    step05: {
      title: 'Каталог и база знаний проверены',
      titleMobile: 'Каталог проверен',
      rows: [
        { name: 'Vector · 42 · белый', status: 'на складе' },
        { name: 'Piko · 42 · белый', status: 'на складе' },
      ],
      source: 'ИСТОЧНИК: КАТАЛОГ · БАЗА ЗНАНИЙ — ТОЛЬКО ПОДТВЕРЖДЁННЫЕ ДАННЫЕ',
    },
    step06: {
      title: 'Ответ подтверждён guardrails',
      titleMobile: 'Guardrails подтвердили',
      checks: ['Факты соответствуют каталогу', 'Необоснованных обещаний нет', 'Неточностей не выявлено'],
      badge: 'ПОДТВЕРЖДЕНО — ГОТОВО К ОТПРАВКЕ',
    },
    step07: {
      title: 'В CRM создано новое обращение',
      titleMobile: 'В CRM создано обращение',
      name: 'Дилноза Р.',
      channel: 'TELEGRAM',
      stageLabel: 'Этап',
      stageValue: 'Новый запрос',
      ownerLabel: 'Ответственный',
      ownerValue: 'Азиз Т.',
      interest: 'Интерес — Vector, 42, белый · Ташкент',
      summaryLabel: 'AI ВЫВОД · ',
      summary: 'Клиент спросил белые кроссовки 42 размера, интересуется доставкой в Ташкент.',
      mobileLine: 'Новый запрос · Азиз Т. · Vector, 42, белый',
    },
    step08: {
      title: 'Следующее действие определено',
      action: 'Уточнить адрес и оплату',
      owner: 'ответственный: Азиз Т.',
    },
  },

  conversation: {
    eyebrow: 'Живой диалог',
    title: 'На естественном языке. С опорой на каталог.',
    lead: 'Диалог идёт в рабочем столе AI Gram: слева переписка с клиентом, справа — карточка обращения, которая собирается из этого же диалога автоматически.',
    desk: '· Рабочий стол',
    tabs: ['Диалог', 'Клиент', 'История'],
    sample: 'SAMPLE DATA — REPLACE BEFORE DELIVERY',
    sampleShort: 'SAMPLE DATA',
    messages: [
      {
        role: 'client',
        text: 'Здравствуйте! Есть белые кроссовки 42 размера? Доставите в Ташкент?',
        tags: [],
      },
      {
        role: 'ai',
        text: 'Здравствуйте! Да, в каталоге есть 2 модели белых кроссовок 42 размера: **Vector** и **Piko**. По Ташкенту доставляем. Какая интересует?',
        tags: [
          { text: 'AI · АВТОМАТИЧЕСКИ', tone: 'ultramarine' },
          { text: '✓ ПО КАТАЛОГУ', tone: 'lime' },
        ],
      },
      { role: 'client', text: 'Можно посмотреть модель Vector?', tags: [] },
      {
        role: 'ai',
        text: 'Конечно! Vector — 42 размер, белый, сейчас есть на складе. Фото и описание отправил. В каком районе вы находитесь для доставки?',
        tags: [{ text: 'AI · УТОЧНЯЮЩИЙ ВОПРОС', tone: 'ultramarine' }],
      },
      { role: 'client', text: 'Чиланзарский район.', tags: [] },
      {
        role: 'ai',
        text: 'Принято! Для оформления заказа оставите имя и номер телефона?',
        tags: [{ text: '→ ПЕРЕХОД НА ЭТАП ЗАКАЗА', tone: 'coral' }],
      },
    ],
    messagesMobile: [
      {
        role: 'client',
        text: 'Есть белые кроссовки 42 размера? Доставите в Ташкент?',
        tags: [],
      },
      {
        role: 'ai',
        text: 'Здравствуйте! Да, в каталоге 2 модели: **Vector** и **Piko**. По Ташкенту доставляем. Какая интересует?',
        tags: [
          { text: 'AI', tone: 'ultramarine' },
          { text: '✓ КАТАЛОГ', tone: 'lime' },
        ],
      },
      { role: 'client', text: 'Чиланзарский район.', tags: [] },
      {
        role: 'ai',
        text: 'Принято! Оставите имя и номер телефона?',
        tags: [{ text: '→ ЭТАП ЗАКАЗА', tone: 'coral' }],
      },
    ],
    card: {
      label: 'КАРТОЧКА ОБРАЩЕНИЯ · АВТОМАТИЧЕСКИ',
      name: 'Дилноза Р.',
      fields: [
        { label: 'источник', value: 'Telegram', accent: false },
        { label: 'язык', value: 'русский', accent: false },
        { label: 'интерес', value: 'Vector · 42 · белый', accent: true },
        { label: 'адрес', value: 'Чиланзарский район', accent: false },
      ],
      stageLabel: 'этап',
      stageValue: 'Оформляется заказ',
      stageValueMobile: 'Заказ',
      summaryLabel: 'AI ВЫВОД · ',
      summary: 'Клиент выбрал модель Vector, нужна доставка в Чиланзар. Запрашиваются контактные данные.',
      summaryMobile: 'Модель выбрана, адрес известен. Запрашивается контакт.',
      nextLabel: 'Следующий шаг',
      nextValue: 'Получить контакт',
      mobileLine: 'Vector · 42 · белый · Чиланзар',
      mobileLine2: 'Ответственный: Азиз Т. · Следующий шаг: получить контакт',
      cta: 'Передать менеджеру',
    },
  },

  crm: {
    eyebrow: 'CRM',
    title: 'Каждое обращение — управляемый процесс.',
    lead: 'AI Gram не требует отдельной CRM — она внутри. Диалог, карточка, этап, ответственный, задача и аналитика в одном окне.',
    sample: 'SAMPLE DATA — REPLACE BEFORE DELIVERY',
    sampleShort: 'SAMPLE DATA',
    search: 'Поиск: клиент, телефон, товар…',
    filters: ['Все', 'Telegram', 'Instagram', 'У менеджера'],
    avatar: 'АТ',
    nav: ['Inbox', 'Воронка', 'Клиенты', 'Задачи', 'Аналитика', 'Настройки'],
    navMobile: ['Inbox', 'Воронка', 'Аналитика'],
    leads: [
      { name: 'Дилноза Р.', time: 'только что', timeMobile: 'сейчас', preview: 'Чиланзарский район.', status: 'AI АКТИВЕН · ЗАКАЗ', tone: 'lime' },
      { name: 'Бекзод М.', time: '4 минуты', timeMobile: '4 мин', preview: 'По корпоративному заказу…', status: 'У МЕНЕДЖЕРА · ВРУЧНУЮ', tone: 'coral' },
      { name: 'Нилуфар С.', time: '12 минут', timeMobile: '12 мин', preview: 'Сроки доставки…', status: 'AI ОТВЕТИЛ', tone: 'lime' },
      { name: 'Сардор А.', time: '28 минут', timeMobile: '28 мин', preview: 'Instagram: варианты цвета…', status: 'ЗАПИСАНО В CRM', tone: 'ultramarine' },
    ],
    detail: {
      name: 'Дилноза Р.',
      tags: ['новый клиент', 'кроссовки', 'ташкент'],
      channel: 'TELEGRAM',
      thread: [
        { role: 'client', text: '— Есть белые кроссовки 42 размера?' },
        { role: 'ai', text: '— Да, есть 2 модели: Vector и Piko…' },
        { role: 'client', text: '— Можно посмотреть модель Vector?' },
        { role: 'ai', text: '— Конечно! Vector есть на складе…' },
      ],
      threadMeta: 'ПОЛНАЯ ИСТОРИЯ — 6 СООБЩЕНИЙ',
      summaryLabel: 'AI ВЫВОД · ',
      summary: 'Интерес высокий: модель выбрана, адрес известен. После получения контакта нужно подтвердить заказ.',
      summaryMobile: 'Интерес высокий, нужно подтвердить заказ.',
      stopAi: 'Остановить AI',
      takeOver: 'Взять диалог на себя',
      takeOverMobile: 'Взять диалог',
      cardLabelMobile: 'КАРТОЧКА · ДИЛНОЗА Р.',
    },
    panel: {
      label: 'ДАННЫЕ КАРТОЧКИ',
      fields: [
        { label: 'интерес', value: 'Vector · 42 · белый', tone: 'ink' },
        { label: 'этап', value: 'Заказ', tone: 'coral' },
        { label: 'ответственный', value: 'Азиз Т.', tone: 'muted' },
        { label: 'задача', value: 'Получить контакт · сегодня', tone: 'muted' },
      ],
      ownerMobile: 'Азиз Т. · задача: получить контакт',
      funnelLabel: 'ВОРОНКА',
      funnel: [
        { label: 'Новый запрос', labelMobile: 'Новый', width: 110, widthMobile: 64, tone: 'cyan' },
        { label: 'На связи', labelMobile: 'На связи', width: 84, widthMobile: 48, tone: 'ultramarine' },
        { label: 'Заказ', labelMobile: 'Заказ', width: 56, widthMobile: 36, tone: 'coral' },
        { label: 'Завершено', labelMobile: 'Завершено', width: 34, widthMobile: 22, tone: 'lime' },
      ],
      analyticsLabel: 'АНАЛИТИКА · 7 ДНЕЙ',
      analyticsNote: 'ЗНАЧЕНИЯ УСЛОВНЫЕ — SAMPLE',
    },
  },

  safety: {
    eyebrow: 'Безопасность и управление',
    title: 'AI силён. Управление — за вами.',
    lead: 'AI Gram отвечает только из подтверждённых источников, а при низкой уверенности сам зовёт менеджера. Каждое действие остаётся в истории.',
    levelsLabel: 'УРОВНИ АВТОНОМНОСТИ AI',
    levelsLabelMobile: 'УРОВНИ АВТОНОМНОСТИ',
    levels: [
      {
        title: 'L0 · Наблюдатель',
        description: 'AI только предлагает ответ, не отправляет',
        mobile: 'L0 · Наблюдатель — только предлагает',
        active: false,
      },
      {
        title: 'L1 · Помощник',
        description: 'На простые вопросы отвечает сам, сложные передаёт',
        mobile: 'L1 · Помощник — на простые вопросы отвечает сам',
        active: true,
      },
      {
        title: 'L2 · Автопилот',
        description: 'Ведёт весь процесс самостоятельно',
        mobile: 'L2 · Автопилот — ведёт процесс сам',
        active: false,
      },
    ],
    takeOver: 'В любой момент возьмите диалог на себя',
    takeOverMobile: 'В любой момент возьмите диалог',
    stopAi: 'Остановить AI',
    chainLabel: 'ЦЕПОЧКА ПРОВЕРКИ ОТВЕТА',
    chainLabelMobile: 'ЦЕПОЧКА ПРОВЕРКИ',
    chain: [
      { text: 'Вопрос клиента принят', tone: 'cyan' },
      { text: 'Разрешённые источники:', tone: 'ultramarine' },
      { text: 'Guardrails: проверяются факты, обещания и рамки темы', tone: 'lime' },
      { text: 'При низкой уверенности — ответ останавливается, менеджеру уходит уведомление', tone: 'coral' },
      { text: 'Менеджер продолжает диалог — AI передаёт контекст', tone: 'ivory' },
    ],
    sources: { allowedA: 'каталог ✓', allowedB: 'база знаний ✓', denied: 'открытый интернет' },
    sourcesLabelMobile: 'Источники:',
    guardrailsMobile: 'Guardrails проверяют факты и обещания',
    confidenceMobilePrefix: 'Низкая уверенность → ',
    confidenceMobile: 'уведомление менеджеру',
    log: [
      { time: '12:04', text: 'AI отправил ответ — на основе каталога', tone: 'ultramarine' },
      { time: '12:04', text: 'Guardrails: подтверждено', tone: 'lime' },
      { time: '12:09', text: 'Менеджер взял диалог на себя', tone: 'coral' },
      { time: '12:09', text: 'AI остановлен — ручной режим', tone: 'ghost' },
    ],
    logMobile: ['12:04 AI отправил ответ · подтверждено', '12:09 Менеджер взял диалог'],
  },

  languages: {
    eyebrow: 'Языковой интеллект',
    title: 'Как клиент написал — так и понимает.',
    lead: 'Узбекская латиница, русский, английский, смешанный язык и разговорная орфография — для AI Gram это один язык: язык клиента.',
    rows: [
      {
        message: '«Assalomu alaykum, **krasofka** bormi?»',
        chips: [
          { text: 'язык: узбекский · разговорная орфография', tone: 'cyan' },
          { text: 'krasofka → krossovka', tone: 'lime' },
          { text: 'намерение: товар', tone: 'ultramarine' },
        ],
        chipsMobile: [
          { text: 'узбекский · разговорный', tone: 'cyan' },
          { text: '→ krossovka', tone: 'lime' },
        ],
      },
      {
        message: '«Здравствуйте! Есть белые кроссовки 42 размера?»',
        chips: [
          { text: 'язык: русский', tone: 'cyan' },
          { text: 'параметр: белый · 42', tone: 'ultramarine' },
          { text: 'ответ: на русском', tone: 'neutral' },
        ],
        chipsMobile: [
          { text: 'русский', tone: 'cyan' },
          { text: 'белый · 42', tone: 'ultramarine' },
        ],
      },
      {
        message: '«Salom, **dostavka** Chilonzorga qancha vaqt?»',
        chips: [
          { text: 'язык: смешанный (uz + ru)', tone: 'cyan' },
          { text: 'намерение: доставка', tone: 'ultramarine' },
          { text: 'адрес: Чиланзар', tone: 'ultramarine' },
        ],
        chipsMobile: [
          { text: 'смешанный (uz + ru)', tone: 'cyan' },
          { text: 'доставка', tone: 'ultramarine' },
        ],
      },
      {
        message: '«Hi! Do you deliver to Tashkent?»',
        chips: [
          { text: 'язык: английский', tone: 'cyan' },
          { text: 'намерение: доставка', tone: 'ultramarine' },
          { text: 'ответ: на английском', tone: 'neutral' },
        ],
        chipsMobile: [
          { text: 'английский', tone: 'cyan' },
          { text: 'доставка', tone: 'ultramarine' },
        ],
      },
    ],
    mobileRowCount: 3,
  },

  scenarios: {
    eyebrow: 'Отрасли',
    title: 'Каждый бизнес говорит на своём языке.',
    retail: {
      label: 'РОЗНИЧНАЯ ТОРГОВЛЯ',
      title: 'Консультация по каталогу и заказ',
      description:
        'Наличие товара, выбор размера и цвета, доставка — до самого заказа клиента ведёт AI.',
      clientMessage: 'А размер L у этой куртки есть?',
      aiMessage: 'Да, L есть — в 2 цветах. Какой цвет интересует?',
      aiMessageMobile: 'Да, L есть — в 2 цветах.',
      aiTag: 'AI',
    },
    service: {
      label: 'СФЕРА УСЛУГ',
      title: 'Запись и бронирование времени',
      quote: '«Можно записаться на завтра на 15:00?»',
      result: '→ ВРЕМЯ ЗАБРОНИРОВАНО · ЗАДАЧА В CRM',
      resultMobile: '→ ВРЕМЯ ЗАБРОНИРОВАНО',
    },
    education: {
      label: 'ОБРАЗОВАНИЕ',
      title: 'Консультация по курсам',
      quote: '«Когда начинается IT-курс? По каким дням занятия?»',
      quoteMobile: '«Когда начинается IT-курс?»',
      result: '→ ЗАПИСАН В ГРУППУ · УВЕДОМЛЕНИЕ РОДИТЕЛЮ',
      resultMobile: '→ ЗАПИСАН В ГРУППУ',
    },
    tourism: {
      label: 'ТУРИЗМ',
      title: 'Туры и запросы на бронирование',
      quote: '«Есть тур в Самарканд на 2 человек в субботу?»',
      quoteMobile: '«Есть тур в Самарканд на 2 человек?»',
      chips: ['2 человека', 'суббота', 'Самарканд'],
      resultMobile: '→ ПАРАМЕТРЫ ВЫДЕЛЕНЫ',
    },
    b2b: {
      label: 'ПРОИЗВОДСТВО · B2B',
      title: 'Оптовые и корпоративные запросы',
      quote: '«Можно получить предложение по оптовому заказу?»',
      result: '→ ЗАКРЕПЛЕНО ЗА ОТВЕТСТВЕННЫМ МЕНЕДЖЕРОМ',
      resultMobile: '→ ЗАКРЕПЛЕНО ЗА МЕНЕДЖЕРОМ',
    },
  },

  roadmap: {
    eyebrow: 'MVP и развитие',
    title: 'MVP работает сегодня. План — открыт.',
    mvpLabel: 'СЕЙЧАС РАБОТАЕТ В MVP',
    mvpItems: [
      'AI-агент в Telegram и Instagram',
      'Понимание узбекского, русского, английского и смешанного языка',
      'Проверенный ответ из каталога и базы знаний',
      'Ведение клиента от консультации до заказа',
      'CRM: карточка, история, AI-вывод, этап, ответственный',
      'Передача сложного диалога менеджеру',
      'Автоматические follow-up сообщения',
      'Аналитика обращений и эффективности AI',
    ],
    mvpItemsMobile:
      'AI-агент в Telegram и Instagram · Узбекский, русский, английский и смешанный язык · Проверенный ответ из каталога · Ведение до заказа · CRM и AI-вывод · Передача менеджеру · Follow-up · Аналитика',
    testingLabel: 'В ТЕСТЕ',
    plannedLabel: 'В ПЛАНЕ',
    placeholderItems: ['Пункт 1', 'Пункт 2', 'Пункт 3'],
    placeholder: '[ПОДТВЕРДИТЕ — PLACEHOLDER]',
    disclaimer:
      'ПУНКТЫ ТЕСТА И ПЛАНА ЗАПОЛНЯЮТСЯ ПОСЛЕ ПОДТВЕРЖДЕНИЯ КОМАНДОЙ — ЗАМЕНИТЕ ПЕРЕД ПУБЛИКАЦИЕЙ.',
    mobileRoadmapLabel: 'В ТЕСТЕ / В ПЛАНЕ',
    mobileRoadmapText: 'Пункты заполняются после подтверждения командой — ',
  },

  uzbekistan: {
    eyebrow: 'Искусственный интеллект в промышленности и предпринимательстве',
    titleLines: ['Создан для Узбекистана.', 'Думает на узбекском языке.'],
    paragraphs: [
      'AI Gram — AI-инфраструктура для местного малого и среднего бизнеса: автоматизирует общение с клиентами, работает на местных языках и превращает каждое обращение в структурированный процесс продаж.',
      'Подход, который масштабируется от одного магазина до целой отрасли, — практический вклад в фундамент национальной AI-экосистемы.',
    ],
    paragraphMobile:
      'AI Gram — AI-инфраструктура для местного малого и среднего бизнеса: автоматизирует общение, работает на местных языках и превращает каждое обращение в структурированный процесс продаж.',
    theses: [
      { text: 'Местные языки', tone: 'cyan' },
      { text: 'Автоматизация МСБ', tone: 'ultramarine' },
      { text: 'Структурированные продажи', tone: 'lime' },
      { text: 'Межотраслевой масштаб', tone: 'coral' },
    ],
    girih: 'ГЕОМЕТРИЯ ГИРИХ → МАРШРУТ ДАННЫХ',
  },

  final: {
    message: 'Есть белые кроссовки 42 размера?',
    messageMeta: 'ВХОДЯЩЕЕ СООБЩЕНИЕ',
    brand: 'AI GRAM',
    card: {
      name: 'Дилноза Р.',
      badge: 'ПРОВЕРЕНО ✓',
      line1: 'Vector · 42 · белый · Чиланзар',
      stageLabel: 'Этап: ',
      stageValue: 'Заказ',
      ownerLabel: ' · Ответственный: ',
      ownerValue: 'Азиз Т.',
    },
    titleLines: [
      'Не оставляйте сообщение без ответа.',
      'Превратите его в управляемый процесс.',
    ],
    cta: 'Посмотреть, как работает AI Gram',
  },

  footer: {
    tagline: 'AI-инфраструктура продаж для бизнеса Узбекистана.',
    columns: [
      {
        label: 'ПРОДУКТ',
        links: [
          { label: 'Как работает', href: '#qanday-ishlaydi' },
          { label: 'CRM', href: '#crm' },
          { label: 'Безопасность', href: '#xavfsizlik' },
          { label: 'Возможности', href: '#imkoniyatlar' },
        ],
      },
      {
        label: 'ОТРАСЛИ',
        links: [
          { label: 'Розничная торговля', href: '#imkoniyatlar' },
          { label: 'Сфера услуг', href: '#imkoniyatlar' },
          { label: 'Образование', href: '#imkoniyatlar' },
          { label: 'Туризм · B2B', href: '#imkoniyatlar' },
        ],
      },
    ],
    contactLabel: 'КОНТАКТЫ',
    phone: '[телефон — подтвердите]',
    email: '[email — подтвердите]',
    contactsMobile: '[телефон — подтвердите] · [email — подтвердите]',
    city: 'Ташкент, Узбекистан',
    copyright: '© 2026 AI Gram',
    copyrightMobile: '© 2026 AI Gram · Ташкент, Узбекистан',
    privacy: 'Политика конфиденциальности',
  },
}
