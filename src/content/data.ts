export type Lang = "uz" | "en" | "ru";
export type L = Record<Lang, string>;

export const profile = {
  name: "Shoxjahon Bekchanov",
  role: {
    uz: "Full-stack dasturchi",
    en: "Full-Stack Developer", ru: "Full-stack разработчик",
  } as L,
  location: { uz: "Xiva, Xorazm, O'zbekiston", en: "Khiva, Khorezm, Uzbekistan", ru: "Хива, Хорезм, Узбекистан" } as L,
  bio: {
    uz: [
      "Salom! Men Shoxjahon Bekchanov, O'zbekistonning Xiva shahridan bo'lgan full-stack yo'nalishidagi dasturchiman. Texnologiyalar, dizayn va yangi raqamli mahsulotlar yaratishga qiziqaman.",
      "Dasturlashda g'oyani shakllantirishdan boshlab, interfeys dizayni, front-end, back-end va ma'lumotlar bazasigacha bo'lgan jarayonlar bilan shug'ullanaman. Zamonaviy veb-saytlar, landing page'lar, Telegram botlar, Mini App'lar, CRM tizimlari va SaaS platformalarini yarataman.",
      "Loyihalarimda sodda va tushunarli interfeys, moslashuvchan dizayn hamda amaliy funksionallikka e'tibor beraman. AI integratsiyasi, avtomatlashtirish va interaktiv veb-tajribalar ham qiziqishlarim qatoriga kiradi.",
      "Hozir bilim va tajribamni oshirish, shaxsiy loyihalarimni rivojlantirish va xalqaro mijozlar bilan ishlash ustida harakat qilyapman. Fiverr orqali ham freelance xizmatlarimni taklif qilaman.",
    ],
    en: [
      "Hi! I'm Shoxjahon Bekchanov, a developer based in Khiva, Uzbekistan, focused on full-stack development. I'm interested in technology, design, and building new digital products.",
      "I enjoy the entire development process, from shaping an idea and designing its interface to working on the front end, back end, and database. I build modern websites, landing pages, Telegram bots, Mini Apps, CRM systems, and SaaS platforms.",
      "My projects emphasize clear interfaces, responsive design, and practical functionality. I'm also interested in AI integration, automation, and interactive web experiences.",
      "I'm currently developing my skills, improving my personal projects, and working toward collaborating with international clients. I also offer freelance services on Fiverr.",
    ],
    ru: ["Привет! Я Шохжахон Бекчанов, full-stack разработчик из Хивы, Узбекистан. Интересуюсь технологиями, дизайном и созданием новых цифровых продуктов.",
      "Занимаюсь всем процессом разработки: от идеи и дизайна интерфейса до фронтенда, бэкенда и базы данных. Создаю современные сайты, лендинги, Telegram-боты, мини-приложения, CRM-системы и SaaS-платформы.",
      "В своих проектах уделяю внимание понятным интерфейсам, адаптивному дизайну и практичной функциональности. Также интересуюсь интеграцией ИИ, автоматизацией и интерактивными веб-приложениями.",
      "Сейчас развиваю навыки, совершенствую личные проекты и стремлюсь к сотрудничеству с международными клиентами. Также предлагаю услуги на Fiverr."],
  } as Record<Lang, string[]>,

  facts: [
    {
      key: { uz: "Hozir", en: "Currently", ru: "Сейчас" } as L,
      value: { uz: "Full-stack yo'nalishida o'qiyapman va ishlayapman", en: "Learning & developing in full-stack", ru: "Учусь и работаю в сфере full-stack разработки" } as L,
    },
    {
      key: { uz: "Shuningdek", en: "Also", ru: "Также" } as L,
      value: { uz: "Telegram bot development", en: "Telegram bot development", ru: "Разработка Telegram-ботов" } as L,
    },
    {
      key: { uz: "Joylashuv", en: "Based in", ru: "Местоположение" } as L,
      value: { uz: "Xiva, Xorazm, O'zbekiston", en: "Khiva, Khorezm, Uzbekistan", ru: "Хива, Хорезм, Узбекистан" } as L,
    },
    {
      key: { uz: "Yo'nalish", en: "Focus", ru: "Направление" } as L,
      value: {
        uz: "Full-stack · Web Apps · CRM · SaaS · Telegram Bots · AI",
        en: "Full-stack · Web Apps · CRM · SaaS · Telegram Bots · AI", ru: "Full-stack · Веб-приложения · CRM · SaaS · Telegram-боты · ИИ",
      } as L,
    },
  ],

  contacts: [
    { label: "Fiverr", value: "fiverr.com/shbvv1", href: "https://www.fiverr.com/shbvv1" },
    { label: "Telegram", value: "@shbvv1", href: "https://t.me/shbvv1" },
    { label: "Email", value: "bekchanovv1@gmail.com", href: "mailto:bekchanovv1@gmail.com" },
    { label: "GitHub", value: "github.com/xushgap", href: "https://github.com/xushgap" },
  ],
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  stack: string[];
  summary: L;
  body: Record<Lang, string[]>;
  live?: string;
  liveLabel?: L;
  telegram?: string;
};

export const projects: Project[] = [
  {
    slug: "moviefornight",
    name: "MovieForNight",
    year: "2026",
    stack: ["Web App", "JavaScript", "Supabase", "Telegram MTProto", "Telegram Bot API", "Vercel"],
    summary: {
      uz: "Kino, serial va multfilmlar uchun minimalistik onlayn striming platformasi",
      en: "A minimalist online streaming platform for movies, series, and cartoons",
      ru: "Минималистичная онлайн-платформа для просмотра фильмов, сериалов и мультфильмов",
    },
    body: {
      uz: [
        "MovieForNight — kino, multfilm va ko‘p qismli seriallarni qulay tomosha qilish uchun yaratilgan veb platforma. Unda qidiruv, Top 100, UZ/RU til almashish, Supabase autentifikatsiyasi va ikki tomonlama support tizimi mavjud.",
        "Videolar Telegram MTProto orqali saqlanib, HTTP Range striming yordamida to‘g‘ridan-to‘g‘ri brauzer pleyerida ijro etiladi; kontentni boshqarish esa maxsus admin Telegram bot orqali amalga oshiriladi.",
      ],
      en: [
        "MovieForNight is a minimalist streaming web platform for movies, cartoons, and multi-season series, featuring search, Top 100, UZ/RU language switching, Supabase authentication, and two-way support chat.",
        "Videos are delivered via Telegram MTProto with HTTP Range streaming directly in the browser player, while content uploads and management run through a dedicated admin Telegram bot.",
      ],
      ru: [
        "MovieForNight — минималистичная веб-платформа для просмотра фильмов, мультфильмов и многосезонных сериалов с поиском, разделом Топ 100, переключением языка UZ/RU, авторизацией через Supabase и двусторонней поддержкой.",
        "Видео передаются через Telegram MTProto с поддержкой HTTP Range прямо в браузерном плеере, а управление контентом ведётся через отдельного админ Telegram-бота.",
      ],
    },
    live: "https://moviefornight.vercel.app",
    liveLabel: { uz: "Saytni ochish", en: "Live demo", ru: "Открыть сайт" } as L,
  },
  {
    slug: "navbatim",
    name: "Navbatim",
    year: "2026",
    stack: ["Web App", "Online Booking", "Business Management", "Vercel"],
    summary: {
      uz: "Xizmatlarga onlayn navbat olish va bizneslar uchun bandlovlarni boshqarish platformasi",
      en: "An online appointment booking and scheduling platform for service businesses",
      ru: "Платформа онлайн-записи на услуги и управления бронированиями для бизнеса",
    },
    body: {
      uz: [
        "Navbatim — mijozlarga xizmatlarni topish va o‘zlariga qulay vaqtga onlayn yozilish imkonini beruvchi platforma.",
        "Biznes egalari o‘z xizmatlari, ish kunlari va ish vaqtlarini sozlashi, bandlovlarni boshqarishi hamda shaxsiy havolasini Instagram yoki boshqa ijtimoiy tarmoqlarda ulashishi mumkin.",
      ],
      en: [
        "Navbatim is a platform that lets customers discover services and book appointments online at a convenient time.",
        "Business owners can configure services and working hours, manage appointments, and share their booking link on Instagram or other social platforms.",
      ],
      ru: [
        "Navbatim — платформа, позволяющая клиентам находить услуги и записываться онлайн на удобное время.",
        "Владельцы бизнеса могут настраивать услуги и рабочий график, управлять записями и делиться ссылкой для бронирования в Instagram и других социальных сетях.",
      ],
    },
    live: "https://navbatim.vercel.app/",
    liveLabel: { uz: "Saytni ochish", en: "Live demo", ru: "Открыть сайт" } as L,
  },
  {
    slug: "yourhamyon",
    name: "YourHamyon",
    year: "2026",
    stack: ["Telegram Mini App", "JavaScript", "Telegram Bot API", "Supabase", "Vercel"],
    summary: {
      uz: "Shaxsiy moliya, daromad, xarajat va qarzlarni boshqarish uchun Telegram Mini App",
      en: "A Telegram Mini App for managing personal finances, income, expenses and debts",
      ru: "Мини-приложение Telegram для управления личными финансами, доходами, расходами и долгами",
    },
    body: {
      uz: [
        "YourHamyon — Telegram orqali ishlaydigan shaxsiy moliya ilovasi. Daromad va xarajatlar hisobi, oylik statistika, byudjet limitlari hamda oldi-berdi bo‘limi mavjud.",
        "Ilovada qarzlarni qisman yoki to‘liq qaytarilgan deb belgilash, oylik CSV hisobotlari, profil sozlamalari va tungi rejim ko‘zda tutilgan. Ma’lumotlar Supabase’da saqlanadi.",
      ],
      en: [
        "YourHamyon is a personal finance app inside Telegram, with income and expense tracking, monthly statistics, budget limits and a debt ledger.",
        "The app supports partial and full debt repayments, monthly CSV reports, profile settings and dark mode, with data stored in Supabase.",
      ],
      ru: [
        "YourHamyon — приложение для личных финансов внутри Telegram с учётом доходов и расходов, ежемесячной статистикой, бюджетными лимитами и учётом долгов.",
        "Предусмотрены частичное и полное погашение долгов, ежемесячные CSV-отчёты, настройки профиля и тёмная тема. Данные хранятся в Supabase.",
      ],
    },
    live: "https://t.me/YourHamyon_Bot",
    liveLabel: { uz: "Telegramda ochish", en: "Open in Telegram", ru: "Открыть в Telegram" } as L,
  },
  {
    slug: "foodradar-ai",
    name: "FoodRadar AI",
    year: "2026",
    stack: ["Next.js", "Supabase", "Groq", "Telegram Bot API"],
    summary: {
      uz: "O‘zbekistonda fastfud va kombo narxlarini sayt yoki Telegram orqali solishtiring.",
      en: "Compare fast food and combo prices across Uzbekistan on the web or Telegram.", ru: "Сравнивайте цены на фастфуд и комбо-наборы по Узбекистану на сайте или в Telegram.",
    },
    body: {
      uz: ["Shahar va byudjetingizni yozing. FoodRadar AI restoran menyularidan mos taomlarni narxi va manbasi bilan topadi. Katalogda mos taom bo‘lmasa, internetdan menyu qidiradi."],
      en: ["Enter your city and budget to find dishes with prices and menu sources. When the catalog has no match, FoodRadar AI searches for menus on the web."],
    ru: ["Укажите город и бюджет, чтобы найти блюда с ценами и ссылками на меню. Если в каталоге нет подходящего варианта, FoodRadar AI ищет меню в интернете."],
    },
    live: "https://foodradar-ai-uz.vercel.app/",
    liveLabel: { uz: "Saytni ochish", en: "Open website", ru: "Открыть сайт" },
    telegram: "https://t.me/FoodRadar_AiBot",
  },
  {
    slug: "nextgen-english",
    name: "NextGen English",
    year: "2026",
    stack: ["Web App", "JavaScript", "Supabase", "PostgreSQL", "Google OAuth", "Vercel"],
    summary: {
      uz: "Ingliz tilini o‘rganish va o‘quv guruhlarini boshqarish uchun interaktiv platforma",
      en: "An interactive platform for learning English and managing study groups", ru: "Интерактивная платформа для изучения английского языка и управления учебными группами",
    },
    body: {
      uz: [
        "NextGen English — o‘quvchilar va o‘qituvchilar uchun yaratilgan ingliz tili web platformasi. Guruh bo‘yicha ro‘yxatdan o‘tish, davomat, vazifalar, baholash, reyting va support yozishmalari mavjud.",
        "Platformada 4000 Essential English Words bo‘yicha kitob va Unitlarga ajratilgan lug‘at, irregular verbs, testlar hamda telefonga moslashtirilgan Word Runner o‘yini bor. Interfeys telefon va kompyuter uchun moslashuvchan, ma’lumotlar Supabase’da saqlanadi.",
      ],
      en: [
        "NextGen English is a web platform for English learners and teachers. It brings together group-based registration, attendance, assignments, grading, rankings and support messages.",
        "It includes book- and unit-based vocabulary practice for the 4000 Essential English Words series, irregular verbs, quizzes and a mobile-friendly Word Runner game. The responsive interface connects to Supabase for data storage.",
      ],
    ru: ["NextGen English — веб-платформа для изучающих английский язык и преподавателей. Включает регистрацию по группам, учёт посещаемости, задания, оценки, рейтинг и переписку с поддержкой.",
      "Включает изучение слов по книгам и разделам серии 4000 Essential English Words, неправильные глаголы, тесты и мобильную игру Word Runner. Адаптивный интерфейс использует Supabase для хранения данных."],
    },
    live: "https://nextgen-english.vercel.app",
    liveLabel: { uz: "Saytni ochish", en: "Live demo", ru: "Открыть сайт" } as L,
  },
  {
    slug: "uzbecards",
    name: "UzbeCards",
    year: "2026",
    stack: ["Telegram Mini App", "Card Game", "Multiplayer", "Web Development"],
    summary: {
      uz: "Do'stlar va boshqa o'yinchilar bilan karta o'ynash uchun Telegram Mini App",
      en: "A Telegram Mini App for playing cards with friends and online players", ru: "Мини-приложение Telegram для карточных игр с друзьями и другими игроками",
    },
    body: {
      uz: [
        "UzbeCards — Telegram ichida ishlaydigan karta o'yini. Unda do'stlar bilan o'ynash va onlayn raqib qidirish imkoniyatlari mavjud.",
        "Loyihada o'yinchilar reytingi, profil, karta skinlari va onlayn raqib topilmasa boshqa o'yin rejimini tanlash kabi funksiyalar ko'zda tutilgan.",
      ],
      en: [
        "UzbeCards is a card game built as a Telegram Mini App, with modes for playing with friends and finding online opponents.",
        "The project includes player profiles, rankings, card skins and alternative play modes when no online opponent is found.",
      ],
    ru: ["UzbeCards — карточная игра в формате мини-приложения Telegram с режимами игры с друзьями и поиска соперников онлайн.",
      "В проекте есть профили игроков, рейтинг, оформление карт и альтернативные режимы игры, если соперник не найден."],
    },
    live: "https://t.me/UzbeCards_Bot",
    liveLabel: { uz: "Telegramda ochish", en: "Open in Telegram", ru: "Открыть в Telegram" } as L,
  },
  {
    slug: "uzbek-cuisine",
    name: "Uzbek Cuisine",
    year: "2026",
    stack: ["Web Development"],
    summary: {
      uz: "O'zbek milliy taomlari haqida web loyiha",
      en: "A web project about Uzbek national cuisine", ru: "Веб-проект об узбекской национальной кухне",
    },
    body: {
      uz: [
        "O'zbek milliy taomlari va oshxonasi haqida ma'lumot beruvchi web loyiha.",
        "Har bir taom haqida ma'lumot toza va o'qishga qulay ko'rinishda joylashtirilgan — maqsad foydalanuvchi qidirayotgan narsasini tez topishi edi.",
      ],
      en: [
        "A web project that presents information about Uzbek national dishes and cuisine.",
        "Each dish is laid out in a clean, readable way — the goal was for visitors to find what they're looking for quickly.",
      ],
    ru: ["Веб-проект, знакомящий с национальными блюдами и кухней Узбекистана.",
      "Информация о каждом блюде представлена в понятном и удобном формате, чтобы посетители могли быстро найти нужное."],
    },
    live: "https://uzbekcuisine.vercel.app/",
    liveLabel: { uz: "Saytni ochish", en: "Live demo", ru: "Открыть сайт" } as L,
  },
  {
    slug: "viruschecker",
    name: "VirusChecker",
    year: "2026",
    stack: ["Python", "Telegram Bot", "VirusTotal API"],
    summary: {
      uz: "Fayllarni xavfsizlik uchun tekshiruvchi Telegram bot",
      en: "A Telegram bot that scans files for threats", ru: "Telegram-бот для проверки файлов на угрозы",
    },
    body: {
      uz: [
        "Foydalanuvchi yuborgan fayllarni VirusTotal orqali tekshiradi va xavfsizlik tahlilini qaytaradi.",
        "Bot fayl qabul qiladi, uni API'ga uzatadi va natijani tushunarli ko'rinishda — qaysi antiviruslar nima deganini ko'rsatib beradi.",
      ],
      en: [
        "Scans files sent by the user through VirusTotal and returns a security analysis.",
        "The bot takes a file, passes it to the API and reports the result in a readable form — showing what each antivirus engine flagged.",
      ],
    ru: ["Проверяет отправленные пользователем файлы через VirusTotal и возвращает результаты анализа безопасности.",
      "Бот принимает файл, передаёт его в API и показывает результаты в удобном виде, включая выводы антивирусных движков."],
    },
    live: "https://t.me/VirusCheck_robot",
    liveLabel: { uz: "Telegramda ochish", en: "Open in Telegram", ru: "Открыть в Telegram" } as L,
  },
  {
    slug: "pmml",
    name: "PMML",
    year: "2026",
    stack: ["Telegram Bot", "AI"],
    summary: {
      uz: "Suhbatdosh Telegram bot",
      en: "A Telegram bot built for conversation", ru: "Telegram-бот для общения",
    },
    body: {
      uz: [
        "Foydalanuvchi bilan suhbatlashish uchun yaratilgan Telegram bot.",
        "Asosiy maqsadi oddiy AI yordamchi bo'lish emas, balki suhbatdosh sifatida muloqot qilish — savolga javob beruvchi vosita emas, gaplashadigan bot.",
      ],
      en: [
        "A Telegram bot built to have conversations with the user.",
        "The goal wasn't to be another AI assistant, but to actually talk like a companion — not a tool that answers queries, but a bot you can chat with.",
      ],
    ru: ["Telegram-бот, созданный для общения с пользователем.",
      "Цель — не очередной ИИ-помощник, а полноценный собеседник, с которым можно просто поговорить."],
    },
    live: "https://t.me/pmml_aibot",
    liveLabel: { uz: "Telegramda ochish", en: "Open in Telegram", ru: "Открыть в Telegram" } as L,
  },
  {
    slug: "pmml-landing",
    name: "PMML Landing Page",
    year: "2026",
    stack: ["React", "TypeScript", "Vite", "Three.js", "3D Animation"],
    summary: {
      uz: "PMML suhbatdosh bot uchun 3D animatsiyali landing page",
      en: "A 3D animated landing page for the PMML chat companion", ru: "Лендинг с 3D-анимацией для чат-бота PMML",
    },
    body: {
      uz: [
        "PMML Telegram botini tanishtirish uchun yaratilgan alohida landing page. Maqsad botning suhbatdosh sifatidagi xarakterini zamonaviy, esda qoladigan vizual tajriba orqali ko‘rsatish.",
        "Loyihada React, TypeScript va Three.js asosidagi 3D vizuallar hamda interaktiv animatsiyalar ishlatiladi. Dizayn qora va yashil ranglar, silliq harakatlar va PMML brendiga mos uslubga tayangan.",
      ],
      en: [
        "A dedicated landing page introducing PMML, a Telegram chat companion. The goal is to express the bot's conversational personality through a modern, memorable visual experience.",
        "The project uses React, TypeScript and Three.js for 3D visuals and interactive animation, with a black-and-green palette and a visual style built around the PMML brand.",
      ],
    ru: ["Отдельный лендинг для знакомства с PMML — собеседником в Telegram. Цель — передать характер бота через современный и запоминающийся визуальный дизайн.",
      "В проекте используются React, TypeScript и Three.js для 3D-визуализации и интерактивной анимации. Чёрно-зелёная палитра и визуальный стиль соответствуют бренду PMML."],
    },
    live: "https://pmml-chatbot.vercel.app",
    liveLabel: { uz: "Saytni ochish", en: "Live demo", ru: "Открыть сайт" } as L,
  },
  {
    slug: "botforge",
    name: "BotForge",
    year: "2026",
    stack: ["SaaS", "Web Development", "Telegram Bots", "Supabase", "Vercel"],
    summary: {
      uz: "Telegram botlarini yaratish va boshqarish uchun SaaS platforma",
      en: "A SaaS platform for creating and managing Telegram bots", ru: "SaaS-платформа для создания и управления Telegram-ботами",
    },
    body: {
      uz: [
        "BotForge — Telegram botlarini yaratish va boshqarishni qulaylashtirishga qaratilgan web platforma.",
        "Loyiha sodda va tushunarli interfeys, botlarni sozlash jarayoni hamda bulutli infratuzilmaga e'tibor qaratadi.",
      ],
      en: [
        "BotForge is a web platform designed to simplify creating and managing Telegram bots.",
        "The project focuses on an accessible interface, bot configuration workflows and cloud-based infrastructure.",
      ],
    ru: ["BotForge — веб-платформа, упрощающая создание и управление Telegram-ботами.",
      "В проекте основной акцент сделан на понятном интерфейсе, настройке ботов и облачной инфраструктуре."],
    },
    live: "https://botforge-creator.vercel.app/",
    liveLabel: { uz: "Saytni ochish", en: "Live demo", ru: "Открыть сайт" } as L,
  },
];

export const ui = {
  contact: { uz: "Bog'lanish", en: "Get in touch", ru: "Связаться со мной" } as L,
  contactNote: {
    uz: "Loyiha, hamkorlik yoki shunchaki savol bo'lsa — yozing.",
    en: "Got a project, an offer or just a question? Write to me.", ru: "Есть проект, предложение или вопрос? Напишите мне.",
  } as L,
  stack: { uz: "Texnologiyalar", en: "Stack", ru: "Технологии" } as L,
  sourceCode: { uz: "Kodi", en: "Source", ru: "Исходный код" } as L,
  files: { uz: "ta loyiha", en: "projects", ru: "проектов" } as L,
  hint: {
    uz: "Papkani oching, oynalarni suring",
    en: "Open a folder, drag the windows", ru: "Откройте папку и перемещайте окна",
  } as L,
};
