// ============================================================
//  НАСТРОЙКИ МАГАЗИНА И КАТАЛОГ — редактируйте только этот файл
// ============================================================

const SHOP = {
  name: "Knopka Store",
  logoWide: "logo.png",        // логотип у шапці
  logo: "icon.png",            // маленький значок
  accent: "#ffffff",           // головний колір кнопок
  currency: "₴",
  managerUsername: "knopkastoree",   // ваш Telegram без @

  // ---------- ПРО НАС ----------
  about: "Knopka Store — магазин оригінальної техніки Apple.\nПродаємо тільки нові пристрої з офіційною гарантією: iPhone, iPad, MacBook, Apple Watch, AirPods та аксесуари.\nДопомагаємо обрати модель, приймаємо старий смартфон у Trade-in і оформлюємо оплату частинами.",
  features: [
    { icon: "shield", text: "Оригінальна техніка Apple" },
    { icon: "check",  text: "Офіційна гарантія" },
    { icon: "swap",   text: "Trade-in: старий у залік нового" },
    { icon: "card",   text: "Оплата частинами" },
    { icon: "truck",  text: "Доставка по всій Україні" },
    { icon: "chat",   text: "Консультація в Telegram" },
  ],
  delivery: "Нова Пошта по всій Україні — 1–2 дні.\nСамовивіз у Києві.",
  payment: "Готівка, карта, накладений платіж.\nОплата частинами.",
  schedule: "Щодня 10:00 – 20:00",
  address: "",                 // напр. "Київ, вул. Хрещатик, 1" (порожньо = не показувати)

  // ---------- ПОСИЛАННЯ (порожній url = кнопка не показується) ----------
  links: [
    { type: "telegram",  title: "Telegram-канал",     note: "Новинки та акції",   url: "" },
    { type: "chat",      title: "Написати менеджеру", note: "@knopkastoree",      url: "https://t.me/knopkastoree" },
    { type: "tiktok",    title: "TikTok",             note: "Огляди техніки",     url: "" },
    { type: "instagram", title: "Instagram",          note: "",                   url: "" },
    { type: "site",      title: "Наш сайт",           note: "",                   url: "" },
  ],
  reviewsLink: "",             // посилання на канал/пост з усіма відгуками (кнопка «Усі»)
};

// ============================================================
//  ВІДГУКИ КЛІЄНТІВ (блок на головній після «Хіти продажу»)
//  Додавайте тільки справжні відгуки ваших клієнтів.
//  { name: "Ім'я", product: "iPhone 17 Pro", date: "грудень 2026", rating: 5,
//    text: "Текст відгуку", avatar: "", photo: "" }   — photo/avatar: ім'я файлу фото (необов'язково)
//  Поки список порожній — блок не показується.
// ============================================================
// ============================================================
//  🎡 КОЛЕСО БОНУСІВ — випадає при оформленні замовлення
//  label  — як бонус називається (піде в повідомлення замовлення)
//  short  — коротко на самому колесі
//  icon   — емодзі
//  weight — шанс: чим більше число, тим частіше випадає
//  Щоб вимкнути колесо — видаліть рядок <script ...wheel.js> в index.html
// ============================================================
const WHEEL_PROMO = {
  title: "Новорічна акція",
  text: "Крутни колесо — і забирай подарунок до замовлення: скло, чохол або знижку до 10%",
  until: "2027-01-15",          // до якої дати діє акція (після неї колесо зникне)
};

const WHEEL = [
  { label: "Знижка 3%",     short: "-3%",        icon: "🏷", weight: 25 },
  { label: "Захисне скло (500 ₴)", short: "Скло 500₴", icon: "🛡", weight: 25 },
  { label: "Знижка 5%",     short: "-5%",        icon: "💸", weight: 10 },
  { label: "Чохол",         short: "Чохол",      icon: "📱", weight: 18 },
  { label: "Знижка 500 ₴",  short: "-500₴",      icon: "💰", weight: 4  },
  { label: "Кабель USB-C",  short: "Кабель",     icon: "🔌", weight: 15 },
  { label: "Знижка 10%",    short: "-10%",       icon: "🔥", weight: 1  },
  { label: "Скло + чохол",  short: "Скло+чохол", icon: "🎁", weight: 2  },
];

const REVIEWS = [
];

// Категории: порядок = порядок в магазине. Добавили новую — она сразу появится.
const CATEGORIES = ["iPhone", "iPad", "Mac", "AirPods", "Apple Watch", "Аксесуари"];

// Картинки категорий: эмодзи ИЛИ имя файла фото, загруженного на GitHub
//   например  "iPhone": "cat-iphone.png",
const CATEGORY_ICONS = {
  "iPhone": "18promax-burgundy-photo.webp",
  "iPad": "ipadpro13-spaceblack-photo.webp",
  "Mac": "mba-midnight-photo.webp",
  "AirPods": "airpodspro3-photo.webp",
  "Apple Watch": "ultra4-black-burgundy-photo.webp",
  "Аксесуари": "cat-acc.png",
};

// Аватарки моделей в списке (если не указано — берётся фото первого товара этой модели)
const MODEL_IMAGES = {
  // "iPhone 18 Pro Max": "iphone18promax.png",
};

// Баннеры на главной (листаются сами)
//   image: "файл.png"      — фото товара справа (лучше на прозрачном фоне)
//   background: "файл.jpg" — фото на весь баннер (вместо image)
//   go: "catalog"  или  category: "iPhone"  или  productId: 1 — куда ведёт кнопка
const BANNERS = [
  { title: "iPhone", text: "Knopka Store —\nКупуй в дотик\nОфіційна гарантія", button: "Обрати", category: "iPhone", image: "cat-iphone.png" },
  { title: "MacBook", text: "Knopka Store —\nКупуй в дотик\nОфіційна гарантія", button: "Обрати", category: "Mac", image: "cat-mac.png" },
  { title: "Apple Watch", text: "Knopka Store —\nКупуй в дотик\nОфіційна гарантія", button: "Обрати", category: "Apple Watch", image: "cat-watch.png" },
  { title: "Trade-in", text: "Старий — у залік нового.\nЯк оцінили — так і буде.\nБез підводних каменів.", button: "Оцінити", link: "https://t.me/knopkastoree?text=%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D1%86%D1%96%D0%BD%D0%B8%D1%82%D0%B8%20%D1%82%D0%B5%D0%BB%D0%B5%D1%84%D0%BE%D0%BD%20%D0%BF%D0%BE%20Trade-in", image: "banner-tradein.png" },
  { title: "Оплата частинами", text: "Без переплат. Оформлення за 5 хвилин", button: "Написати", link: "https://t.me/knopkastoree", image: "banner-pay.png" },
];

// ============================================================
//  ТОВАРЫ
//  id — уникальный номер • category — одна из CATEGORIES
//  price: null = "Ціна в ЛС" • oldPrice — старая цена (скидка)
//  images: ["iphone16pro-1.jpg", "iphone16pro-2.jpg"] — фото (можно несколько)
//  emoji — если фото нет • hit: true = в «Хіти продажу» • isNew: true = в «Новинки»
//  inStock: false = «Під замовлення»
// ============================================================
// ============================================================
//  iPHONE: МОДЕЛЬ → КОЛЬОРИ → ПАМ'ЯТЬ
//  Покупець: натискає модель → бачить кольори → на сторінці кольору обирає пам'ять,
//  і ціна змінюється. Ціни пишіть у memory: "256GB": 59999   (null = "Ціна в ЛС")
//  Якщо колір коштує інакше — у кольорі: { name: "Silver", prices: { "256GB": 60999 } }
//  Колір не в наявності: { name: "Silver", inStock: false }
// ============================================================
const MODELS = [
  { series: "iPhone 18 Pro Max", memory: { "256GB": 75000, "512GB": 84000, "1TB": 106500, "2TB": null },
    description: "Смартфон Apple iPhone 18 Pro Max.\nSIM: Nano-SIM + eSIM. Варіанти з позначкою «eSIM» — тільки eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "18promax-black-photo.webp", hit: true, prices: { "256GB eSIM": 69300, "512GB eSIM": 79200, "1TB eSIM": 103500 } },
      { name: "Silver", image: "18promax-silver-photo.webp", prices: { "256GB": 75000, "512GB": 84500, "1TB": 108000, "256GB eSIM": 69300, "512GB eSIM": 79650 } },
      { name: "Glacier", image: "18promax-glacier-photo.webp", prices: { "256GB": 75000, "512GB": 85500, "1TB": 110000, "256GB eSIM": 69300, "512GB eSIM": 79200 } },
      { name: "Burgundy", image: "18promax-burgundy-photo.webp", prices: { "256GB": 75000, "512GB": 85700, "1TB": 110000, "256GB eSIM": 70200, "512GB eSIM": 79650 } },
    ] },
  { series: "iPhone 18 Pro", memory: { "256GB": null, "512GB": null, "1TB": null, "2TB": null },
    description: "Смартфон Apple iPhone 18 Pro.\nSIM: Nano-SIM + eSIM. Варіанти з позначкою «eSIM» — тільки eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "18pro-black-photo.webp", prices: { "256GB": 67050, "512GB": 76950, "1TB": 97650 } },
      { name: "Silver", image: "18pro-silver-photo.webp", prices: { "512GB": 83250 } },
      { name: "Glacier", image: "18pro-glacier-photo.webp", prices: { "256GB": 67050, "1TB": 99000, "256GB eSIM": 64350 } },
      { name: "Burgundy", image: "18pro-burgundy-photo.webp", prices: { "256GB": 67050, "512GB": 80100, "1TB": 98550, "256GB eSIM": 64350 } },
    ] },
  { series: "iPhone Duo", memory: { "256GB": null, "512GB": 119250, "1TB": 156150, "2TB": null },
    description: "Смартфон Apple iPhone Duo.\nSIM: тільки eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Night Sky", image: "duo-night-sky-photo.webp" },
      { name: "Star White", image: "duo-star-white-photo.webp" },
    ] },
  { series: "iPhone 17 Pro Max", memory: { "256GB": null, "512GB": null, "1TB": null, "2TB": null },
    description: "Смартфон Apple iPhone 17 Pro Max, 6.9\".\nSIM: Nano-SIM + eSIM. Варіанти з позначкою «eSIM» — тільки eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Cosmic Orange", image: "17promax-cosmic-orange-photo.webp", hit: true, prices: { "256GB": 59625, "512GB": 68850 } },
      { name: "Deep Blue", image: "17promax-deep-blue-photo.webp", prices: { "256GB": 61200, "512GB": 69750, "2TB": 89100, "256GB eSIM": 58275 } },
      { name: "Silver", image: "17promax-silver-photo.webp", prices: { "512GB": 76500, "2TB": 90000, "256GB eSIM": 62100 } },
    ] },
  { series: "iPhone 17 Pro", memory: { "256GB": null, "512GB": null },
    description: "Смартфон Apple iPhone 17 Pro, 6.3\".\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Cosmic Orange", image: "17pro-cosmic-orange-photo.webp", prices: { "256GB": 55350, "512GB": 65250 } },
      { name: "Deep Blue", image: "17pro-deep-blue-photo.webp", prices: { "512GB": 69300 } },
      { name: "Silver", image: "17pro-silver-photo.webp", prices: { "256GB": 61200 } },
    ] },
  { series: "iPhone Air", memory: { "256GB": null, "512GB": null, "1TB": null },
    description: "Смартфон Apple iPhone Air, 6.6\".\nSIM: тільки eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Space Black", image: "air-space-black-photo.webp", prices: { "256GB": 46125 } },
      { name: "Cloud White", image: "air-cloud-white-photo.webp", prices: { "256GB": 45000 } },
      { name: "Light Gold", image: "air-light-gold-photo.webp", prices: { "256GB": 44775 } },
      { name: "Sky Blue", image: "air-sky-blue-photo.webp", prices: { "256GB": 44550, "512GB": 47700 } },
    ] },
  { series: "iPhone 17", memory: { "256GB": null, "512GB": null },
    description: "Смартфон Apple iPhone 17, 6.3\".\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.\n«Активований» — новий пристрій, активований продавцем, дешевше.",
    colors: [
      { name: "Black", image: "17-black-photo.webp", hit: true, prices: { "256GB": 45450 } },
      { name: "White", image: "17-white-photo.webp", prices: { "256GB": 45225, "512GB": 57600 } },
      { name: "Mist Blue", image: "17-mist-blue-photo.webp", prices: { "256GB": 45000, "512GB": 56700, "256GB активований": 43200 } },
      { name: "Sage", image: "17-sage-photo.webp", prices: { "256GB": 44775, "512GB": 56700, "256GB активований": 43200 } },
      { name: "Lavender", image: "17-lavender-photo.webp", prices: { "256GB": 45450 } },
    ] },
  { series: "iPhone 17e", memory: { "256GB": null, "512GB": null },
    description: "Смартфон Apple iPhone 17e, 6.1\".\nSIM: Nano-SIM + eSIM (варіант «eSIM» — тільки eSIM).\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "17e-black-photo.webp", prices: { "256GB": 38250 } },
      { name: "White", image: "17e-white-photo.webp", prices: { "256GB": 37575, "256GB eSIM": 33750 } },
      { name: "Soft Pink", image: "17e-soft-pink-photo.webp", prices: { "256GB": 37575 } },
    ] },
  { series: "iPhone 16", memory: { "128GB": 37125 },
    description: "Смартфон Apple iPhone 16, 6.1\".\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "16-black-photo.webp" },
      { name: "Ultramarine", image: "16-ultramarine-photo.webp" },
    ] },
  { series: "iPhone 16e", memory: { "128GB": 31950 },
    description: "Смартфон Apple iPhone 16e, 6.1\".\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "16e-black-photo.webp" },
      { name: "White", image: "16e-white-photo.webp" },
    ] },
  { series: "iPhone 14 Pro Max", memory: { "128GB": 48150 },
    description: "Смартфон Apple iPhone 14 Pro Max, 6.7\".\nSIM: eSIM + eSIM (американська версія, без слота Nano-SIM).\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Gold", image: "14promax-gold-photo.webp" },
    ] },
  { series: "iPhone 14 Pro", memory: { "512GB": 51975 },
    description: "Смартфон Apple iPhone 14 Pro, 6.1\".\nSIM: eSIM + eSIM (американська версія, без слота Nano-SIM).\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Gold", image: "14pro-gold-photo.webp" },
      { name: "Silver", image: "14pro-silver-photo.webp" },
    ] },
  { series: "iPhone 13 Pro Max", memory: { "1TB": null },
    description: "Смартфон Apple iPhone 13 Pro Max.\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Sierra Blue", image: "iphone-13-pro-max-sierra-blue.webp" },
    ] },
  { series: "iPhone 13 Pro", memory: { "128GB": null, "256GB": null },
    description: "Смартфон Apple iPhone 13 Pro.\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Graphite", image: "iphone-13-pro-graphite.webp" },
      { name: "Silver", image: "iphone-13-pro-silver.webp" },
      { name: "Sierra Blue", image: "iphone-13-pro-sierra-blue.webp" },
    ] },
  { series: "iPad Air 11\" M4", category: "iPad", group: "iPad Air", memory: { "128GB": null, "256GB": null, "512GB": null, "1TB": null },
    description: "Планшет Apple iPad Air 11\" (M4, 2026), Wi-Fi.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Space Grey", image: "ipadair11-spacegrey-photo.webp", prices: { "128GB": 34425, "256GB": 41625 } },
      { name: "Starlight", image: "ipadair11-starlight-photo.webp", prices: { "128GB": 34875 } },
      { name: "Purple", image: "ipadair11-purple-photo.webp", prices: { "128GB": 34650 } },
      { name: "Blue", image: "ipadair11-blue-photo.webp", prices: { "128GB": 34200, "256GB": 41400 } },
    ] },
  { series: "iPad Air 13\" M4 Cellular", category: "iPad", group: "iPad Air", memory: { "256GB": null },
    description: "Планшет Apple iPad Air 13\" (M4), Wi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Space Grey", image: "ipadair13-spacegrey-photo.webp" },
      { name: "Purple", image: "ipadair13-purple-photo.webp" },
      { name: "Blue", image: "ipadair13-blue-photo.webp" },
    ] },
  { series: "iPad 11 (A16)", category: "iPad", memory: { "128GB": null, "256GB": null, "512GB": null },
    description: "Планшет Apple iPad 11\" (A16, 2025), Wi-Fi.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Silver", image: "ipad11-silver-photo.webp", prices: { "128GB": 24075, "256GB": 27450 } },
      { name: "Pink", image: "ipad11-pink-photo.webp", prices: { "128GB": 24075 } },
      { name: "Blue", image: "ipad11-blue-photo.webp", prices: { "128GB": 23850, "256GB": 26550, "128GB Wi-Fi + LTE": null } },
      { name: "Yellow", image: "ipad11-yellow-photo.webp", prices: { "128GB": 22950 } },
    ] },
  { series: "iPad Pro", category: "iPad", unit: "variants", memory: {},
    colors: [
      { name: "11\" M5 Space Black", image: "ipadpro11-spaceblack-photo.webp", description: "Планшет Apple iPad Pro (2025), 11\", чип M5.\nКолір: Space Black.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", prices: { "256GB": 57150 } },
      { name: "11\" M4 Space Black Nano-texture", image: "ipadpro11-spaceblack-photo.webp", description: "Планшет Apple iPad Pro (2024), 11\", чип M4.\nКолір: Space Black.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 57150, "2TB": 67500 } },
      { name: "11\" M4 Silver", image: "ipadpro11-silver-photo.webp", description: "Планшет Apple iPad Pro (2024), 11\", чип M4.\nКолір: Silver.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", prices: { "2TB": 68850 } },
      { name: "11\" M4 Silver Nano-texture", image: "ipadpro11-silver-nano-photo.webp", description: "Планшет Apple iPad Pro (2024), 11\", чип M4.\nКолір: Silver.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 63900, "2TB": 66150 } },
      { name: "11\" M4 Space Black Nano-texture LTE", image: "ipadpro11-spaceblack-photo.webp", description: "Планшет Apple iPad Pro (2024), 11\", чип M4.\nКолір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 65250 } },
      { name: "11\" M4 Silver Nano-texture LTE", image: "ipadpro11-silver-nano-photo.webp", description: "Планшет Apple iPad Pro (2024), 11\", чип M4.\nКолір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 71100 } },
      { name: "13\" M4 Space Black Nano-texture", image: "ipadpro13-spaceblack-photo.webp", description: "Планшет Apple iPad Pro (2024), 13\", чип M4.\nКолір: Space Black.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 65250, "2TB": 63000 } },
      { name: "13\" M4 Space Black LTE", image: "ipadpro13-spaceblack-photo.webp", description: "Планшет Apple iPad Pro (2024), 13\", чип M4.\nКолір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", prices: { "256GB": 56700, "512GB": 63000 } },
      { name: "13\" M4 Space Black Nano-texture LTE", image: "ipadpro13-spaceblack-photo.webp", description: "Планшет Apple iPad Pro (2024), 13\", чип M4.\nКолір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 67500, "2TB": 69750 } },
      { name: "13\" M4 Silver LTE", image: "ipadpro13-silver-photo.webp", description: "Планшет Apple iPad Pro (2024), 13\", чип M4.\nКолір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", prices: { "256GB": 57600, "512GB": 63000 } },
      { name: "13\" M4 Silver Nano-texture LTE", image: "ipadpro13-silver-photo.webp", description: "Планшет Apple iPad Pro (2024), 13\", чип M4.\nКолір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", prices: { "1TB": 72000, "2TB": 79650 } },
    ] },
  { series: "MacBook Pro", category: "Mac", unit: "variants", optLabel: "Пам'ять (RAM / SSD)", memory: {},
    colors: [
      { name: "14\" M5 Pro Space Black", image: "mbp14-spaceblack-photo.webp", description: "Ноутбук Apple MacBook Pro (2026), 14\".\nЧип M5 Pro, 20-ядерний GPU.\nОперативна пам'ять 24GB, SSD 2TB.\nКолір: Space Black.\nНовий, запакований. Офіційна гарантія.", prices: { "24GB / 2TB": 126900 } },
      { name: "16\" M5 Pro Silver", image: "mbp16-silver.webp", description: "Ноутбук Apple MacBook Pro (2026), 16\".\nЧип M5 Pro, 20-ядерний GPU.\nОперативна пам'ять 24GB, SSD 1TB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", prices: { "24GB / 1TB": 134100 } },
      { name: "16\" M5 Pro Space Black", image: "mbp16-spaceblack-photo.webp", description: "Ноутбук Apple MacBook Pro (2026), 16\".\nЧип M5 Pro, 20-ядерний GPU.\nОперативна пам'ять 48GB, SSD 1TB.\nКолір: Space Black.\nНовий, запакований. Офіційна гарантія.", prices: { "48GB / 1TB": 154800 } },
      { name: "16\" M5 Max Space Black", image: "mbp16-spaceblack-photo.webp", description: "Ноутбук Apple MacBook Pro (2026), 16\".\nЧип M5 Max, 40-ядерний GPU.\nОперативна пам'ять 48GB, SSD 2TB.\nКолір: Space Black.\nНовий, запакований. Офіційна гарантія.", prices: { "48GB / 2TB": 195750 } },
    ] },
  { series: "MacBook Air 13\"", category: "Mac", group: "MacBook Air", unit: "variants", optLabel: "Пам'ять (RAM / SSD)", memory: {},
    colors: [
      { name: "M5 Midnight", image: "mba-midnight-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 8/10-ядерний GPU.\nКолір: Midnight.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB · 8 GPU": 60075, "16GB / 1TB · 10 GPU": 69750, "24GB / 1TB · 10 GPU": 84150 } },
      { name: "M5 Silver", image: "mba-silver-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 10-ядерний GPU.\nКолір: Silver.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "24GB / 1TB": 86000 } },
      { name: "M5 Starlight", image: "mba-starlight-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 8/10-ядерний GPU.\nКолір: Starlight.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB · 8 GPU": 60750, "16GB / 1TB · 10 GPU": 73350 } },
      { name: "M4 Sky Blue", image: "mba-skyblue-photo.webp", description: "Ноутбук Apple MacBook Air (2025), 13\".\nЧип M4, 10-ядерний GPU.\nКолір: Sky Blue.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 57150, "24GB / 512GB · 10 GPU": 79650 } },
    ] },
  { series: "MacBook Air 15\"", category: "Mac", group: "MacBook Air", unit: "variants", optLabel: "Пам'ять (RAM / SSD)", memory: {},
    colors: [
      { name: "M5 Midnight", image: "mba-midnight-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nКолір: Midnight.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 72450, "16GB / 1TB": 82350 } },
      { name: "M5 Silver", image: "mba-silver-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nКолір: Silver.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 72000 } },
      { name: "M5 Sky Blue", image: "mba-skyblue-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nКолір: Sky Blue.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 72900, "16GB / 1TB": 82350 } },
      { name: "M5 Starlight", image: "mba-starlight-photo.webp", description: "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nКолір: Starlight.\nОберіть конфігурацію: оперативна пам'ять / SSD.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 72900 } },
    ] },
  { series: "MacBook Neo", category: "Mac", optLabel: "Накопичувач (SSD)", memory: { "256GB": null, "512GB": null },
    description: "Ноутбук Apple MacBook Neo (2026), 13\".\nЧип A18 Pro, 5-ядерний GPU, 8GB оперативної пам'яті.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Silver", image: "neo-silver-photo.webp", prices: { "256GB": 37350, "512GB": 43425 } },
      { name: "Blush", image: "neo-blush-photo.webp", prices: { "256GB": 36000, "512GB": 43200 } },
      { name: "Indigo", image: "neo-indigo-photo.webp", prices: { "256GB": 35550, "512GB": 41400 } },
    ] },
  { series: "Mac mini", category: "Mac", unit: "variants", optLabel: "Пам'ять (RAM / SSD)", memory: {},
    colors: [
      { name: "M6 (2026)", image: "macmini-photo.webp", description: "Комп'ютер Apple Mac mini (2026).\nЧип M6, 12-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 47700 } },
      { name: "M4 (2024)", image: "macmini-photo.webp", description: "Комп'ютер Apple Mac mini (2024).\nЧип M4, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", prices: { "16GB / 512GB": 45000 } },
      { name: "M4 Pro (2024)", image: "macmini-photo.webp", description: "Комп'ютер Apple Mac mini (2024).\nЧип M4 Pro, 16-ядерний GPU.\nОперативна пам'ять 24GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", prices: { "24GB / 512GB": 81000 } },
    ] },
];

// Порядок моделей у списку (моделі, яких тут немає, — в кінці)
const SERIES_ORDER = ["AirPods Pro 3", "AirPods Pro 2", "AirPods Max 2", "AirPods Max (USB-C)", "AirPods 5", "AirPods 4", "MacBook Pro", "MacBook Air 13\"", "MacBook Air 15\"", "MacBook Neo", "Mac mini", "iPad Pro", "iPad Air 11\" M4", "iPad Air 13\" M4 Cellular", "iPad 11 (A16)"];

// ============================================================
//  ІНШІ ТОВАРИ (iPad, Mac, AirPods, Apple Watch, Аксесуари)
// ============================================================
const PRODUCTS = [
  // Каждая строка — один товар. series = модель (товары одной модели собираются в одну строку списка).
  // price: null = "Ціна в ЛС". Чтобы показать цену — впишите число, например price: 59999
  {"id": 400, "category": "AirPods", "series": "AirPods Pro 3", "name": "AirPods Pro 3", "price": null, "oldPrice": null, "images": ["airpodspro3-photo.webp"], "specs": "ANC • USB-C • White", "description": "Бездротові навушники Apple AirPods Pro 3.\nАктивне шумозаглушення, кейс USB-C.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 401, "category": "AirPods", "series": "AirPods Pro 2", "name": "AirPods Pro 2 (USB-C, MagSafe)", "price": null, "oldPrice": null, "images": ["airpodspro2-photo.webp"], "specs": "ANC • MagSafe • USB-C • White", "description": "Бездротові навушники Apple AirPods Pro 2 з кейсом MagSafe (USB-C).\nАктивне шумозаглушення.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 402, "category": "AirPods", "series": "AirPods Max 2", "group": "AirPods Max", "name": "AirPods Max 2 Blue", "price": null, "oldPrice": null, "images": ["apmax2-blue-photo.webp"], "specs": "Накладні • ANC • Blue", "description": "Бездротові навушники Apple AirPods Max 2, колір Blue.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 403, "category": "AirPods", "series": "AirPods Max 2", "group": "AirPods Max", "name": "AirPods Max 2 Midnight", "price": null, "oldPrice": null, "images": ["apmax2-midnight-photo.webp"], "specs": "Накладні • ANC • Midnight", "description": "Бездротові навушники Apple AirPods Max 2, колір Midnight.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 404, "category": "AirPods", "series": "AirPods Max 2", "group": "AirPods Max", "name": "AirPods Max 2 Orange", "price": null, "oldPrice": null, "images": ["apmax2-orange-photo.webp"], "specs": "Накладні • ANC • Orange", "description": "Бездротові навушники Apple AirPods Max 2, колір Orange.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 405, "category": "AirPods", "series": "AirPods Max 2", "group": "AirPods Max", "name": "AirPods Max 2 Purple", "price": null, "oldPrice": null, "images": ["apmax2-purple-photo.webp"], "specs": "Накладні • ANC • Purple", "description": "Бездротові навушники Apple AirPods Max 2, колір Purple.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 406, "category": "AirPods", "series": "AirPods Max 2", "group": "AirPods Max", "name": "AirPods Max 2 Starlight", "price": null, "oldPrice": null, "images": ["apmax2-starlight-photo.webp"], "specs": "Накладні • ANC • Starlight", "description": "Бездротові навушники Apple AirPods Max 2, колір Starlight.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 407, "category": "AirPods", "series": "AirPods Max (USB-C)", "group": "AirPods Max", "name": "AirPods Max (USB-C) Blue", "price": null, "oldPrice": null, "images": ["apmaxusbc-blue-photo.webp"], "specs": "Накладні • ANC • USB-C • Blue", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Blue.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 408, "category": "AirPods", "series": "AirPods Max (USB-C)", "group": "AirPods Max", "name": "AirPods Max (USB-C) Midnight", "price": null, "oldPrice": null, "images": ["apmaxusbc-midnight-photo.webp"], "specs": "Накладні • ANC • USB-C • Midnight", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Midnight.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 409, "category": "AirPods", "series": "AirPods Max (USB-C)", "group": "AirPods Max", "name": "AirPods Max (USB-C) Orange", "price": null, "oldPrice": null, "images": ["apmaxusbc-orange-photo.webp"], "specs": "Накладні • ANC • USB-C • Orange", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Orange.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 410, "category": "AirPods", "series": "AirPods Max (USB-C)", "group": "AirPods Max", "name": "AirPods Max (USB-C) Purple", "price": null, "oldPrice": null, "images": ["apmaxusbc-purple-photo.webp"], "specs": "Накладні • ANC • USB-C • Purple", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Purple.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 411, "category": "AirPods", "series": "AirPods Max (USB-C)", "group": "AirPods Max", "name": "AirPods Max (USB-C) Starlight", "price": null, "oldPrice": null, "images": ["apmaxusbc-starlight-photo.webp"], "specs": "Накладні • ANC • USB-C • Starlight", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Starlight.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 412, "category": "AirPods", "series": "AirPods Max (USB-C)", "group": "AirPods Max", "name": "AirPods Max Space Gray (Open Box)", "price": null, "oldPrice": null, "images": ["apmaxusbc-midnight-photo.webp"], "specs": "Накладні • ANC • Space Gray • Open Box", "description": "Бездротові навушники Apple AirPods Max, колір Space Gray.\nСтан: Open Box.\nОфіційна гарантія.", "inStock": true},
  {"id": 413, "category": "AirPods", "series": "AirPods 5", "name": "AirPods 5", "price": null, "oldPrice": null, "images": ["airpods5-photo.webp"], "specs": "Бездротова зарядка кейсу • White", "description": "Бездротові навушники Apple AirPods 5 з кейсом бездротової зарядки.\nНові, запаковані. Офіційна гарантія.", "inStock": true},
  {"id": 414, "category": "AirPods", "series": "AirPods 4", "name": "AirPods 4", "price": null, "oldPrice": null, "images": ["airpods4-photo.webp"], "specs": "USB-C • White", "description": "Бездротові навушники Apple AirPods 4, колір White.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 415, "category": "AirPods", "series": "AirPods 4", "name": "AirPods 4 з шумозаглушенням", "price": null, "oldPrice": null, "images": ["airpods4-photo.webp"], "specs": "ANC • USB-C • White", "description": "Бездротові навушники Apple AirPods 4 з шумозаглушенням, колір White.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 416, "category": "AirPods", "series": "AirPods 4", "name": "AirPods 4 з шумозаглушенням (Damage)", "price": null, "oldPrice": null, "images": ["airpods4-photo.webp"], "specs": "ANC • USB-C • White", "description": "Бездротові навушники Apple AirPods 4 з шумозаглушенням, колір White.\nСтан: Damage.\nОфіційна гарантія.", "inStock": true},
  {"id": 143, "category": "Apple Watch", "series": "Apple Watch Ultra 4", "name": "Apple Watch Ultra 4 49mm Black Titanium, Burgundy Alpine Loop M", "price": 39825, "oldPrice": null, "images": ["ultra4-black-burgundy-photo.webp"], "specs": "GPS + Cellular • Burgundy Alpine Loop M", "description": "Смарт-годинник Apple Watch Ultra 4, 49mm.\nКорпус: Black Titanium.\nРемінець: Burgundy Alpine Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 144, "category": "Apple Watch", "series": "Apple Watch Ultra 4", "name": "Apple Watch Ultra 4 49mm Black Titanium, Translucent Black Ocean Band", "price": 39825, "oldPrice": null, "images": ["ultra4-black-ocean-photo.webp"], "specs": "GPS + Cellular • Translucent Black Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 4, 49mm.\nКорпус: Black Titanium.\nРемінець: Translucent Black Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 145, "category": "Apple Watch", "series": "Apple Watch Ultra 4", "name": "Apple Watch Ultra 4 49mm Natural Titanium, Translucent Grey Ocean Band", "price": 39825, "oldPrice": null, "images": ["ultra4-natural-grey-photo.webp"], "specs": "GPS + Cellular • Translucent Grey Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 4, 49mm.\nКорпус: Natural Titanium.\nРемінець: Translucent Grey Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 146, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black Alpine Loop M", "price": 31950, "oldPrice": null, "images": ["u3-black-alpine-photo.webp"], "specs": "GPS + Cellular • Black Alpine Loop M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black Alpine Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 147, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black Milanese Loop S", "price": 37350, "oldPrice": null, "images": ["u3-black-milanese-photo.webp"], "specs": "GPS + Cellular • Black Milanese Loop S", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black Milanese Loop S.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 148, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black/Charcoal Trail Loop M/L", "price": 31500, "oldPrice": null, "images": ["u3-black-trail-ml-photo.webp"], "specs": "GPS + Cellular • Black/Charcoal Trail Loop M/L", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black/Charcoal Trail Loop M/L.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 149, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black/Charcoal Trail Loop S/M", "price": 31050, "oldPrice": null, "images": ["u3-black-trail-ml-photo.webp"], "specs": "GPS + Cellular • Black/Charcoal Trail Loop S/M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black/Charcoal Trail Loop S/M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 150, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Anchor Blue Ocean Band", "price": 31950, "oldPrice": null, "images": ["u3-natural-ocean-photo.webp"], "specs": "GPS + Cellular • Anchor Blue Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Anchor Blue Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 151, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Blue/Bright Blue Trail Loop M/L", "price": 32850, "oldPrice": null, "images": ["u3-natural-trail-photo.webp"], "specs": "GPS + Cellular • Blue/Bright Blue Trail Loop M/L", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Blue/Bright Blue Trail Loop M/L.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 152, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Light Blue Alpine Loop M", "price": 31950, "oldPrice": null, "images": ["u3-natural-alpine-photo.webp"], "specs": "GPS + Cellular • Light Blue Alpine Loop M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Light Blue Alpine Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 153, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Natural Milanese Loop M", "price": 36450, "oldPrice": null, "images": ["apple-watch-ultra-3-natural-titanium.webp"], "specs": "GPS + Cellular • Natural Milanese Loop M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Natural Milanese Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 154, "category": "Apple Watch", "series": "Apple Watch Ultra 2 (2024)", "name": "Apple Watch Ultra 2 (2024) 49mm Natural Titanium, White Ocean Band", "price": null, "oldPrice": null, "images": ["u2-natural-white-ocean-photo.webp"], "specs": "GPS + Cellular • White Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 2 (2024), 49mm.\nКорпус: Natural Titanium.\nРемінець: White Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 155, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Dark Bronze Aluminium, Olive Sport Band S/M", "price": 20700, "oldPrice": null, "images": ["s12-42-bronze-olive-photo.webp"], "specs": "GPS • Olive Sport Band S/M", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Dark Bronze Aluminium.\nРемінець: Olive Sport Band S/M.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 156, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Jet Black Aluminium, Black Sport Band M/L", "price": null, "oldPrice": null, "images": ["s12-42-jetblack-photo.webp"], "specs": "GPS • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Jet Black Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 157, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Jet Black Aluminium, Black Sport Band S/M", "price": 19350, "oldPrice": null, "images": ["s12-42-jetblack-photo.webp"], "specs": "GPS • Black Sport Band S/M", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Jet Black Aluminium.\nРемінець: Black Sport Band S/M.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 158, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Light Gold Aluminium, Chalk Calm Nike Sport Loop", "price": 22950, "oldPrice": null, "images": ["s12-42-gold-chalk-photo.webp"], "specs": "GPS • Chalk Calm Nike Sport Loop", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Light Gold Aluminium.\nРемінець: Chalk Calm Nike Sport Loop.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 159, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Light Gold Aluminium, Sand Sport Band M/L", "price": null, "oldPrice": null, "images": ["s12-42-gold-sand-photo.webp"], "specs": "GPS • Sand Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Light Gold Aluminium.\nРемінець: Sand Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 160, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Space Gray Aluminium, Navy Blue Sport Band M/L", "price": null, "oldPrice": null, "images": ["s12-42-gray-navy-photo.webp"], "specs": "GPS • Navy Blue Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Space Gray Aluminium.\nРемінець: Navy Blue Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 161, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Black Aluminium, Black Sport Band M/L", "price": 21600, "oldPrice": null, "images": ["s12-46-black-photo.webp"], "specs": "GPS • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Black Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 162, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Black Aluminium, Black Sport Band M/L", "price": null, "oldPrice": null, "images": ["s12-46-black-photo.webp"], "specs": "GPS + Cellular • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Black Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 163, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Dark Bronze Aluminium, Olive Sport Band M/L", "price": 21150, "oldPrice": null, "images": ["s12-46-bronze-olive-photo.webp"], "specs": "GPS • Olive Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Dark Bronze Aluminium.\nРемінець: Olive Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 164, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Light Gold Aluminium, Sand Sport Band M/L", "price": null, "oldPrice": null, "images": ["s12-46-gold-sand-photo.webp"], "specs": "GPS • Sand Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Light Gold Aluminium.\nРемінець: Sand Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 165, "category": "Apple Watch", "series": "Apple Watch Series 11", "name": "Apple Watch Series 11 42mm Space Gray Aluminium, Black Sport Band S/M", "price": null, "oldPrice": null, "images": ["s11-spacegray-black-photo.webp"], "specs": "GPS • Black Sport Band S/M", "description": "Смарт-годинник Apple Watch Series 11, 42mm.\nКорпус: Space Gray Aluminium.\nРемінець: Black Sport Band S/M.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 166, "category": "Apple Watch", "series": "Apple Watch Series 11", "name": "Apple Watch Series 11 46mm Space Gray Aluminium, Black Sport Band M/L", "price": 18450, "oldPrice": null, "images": ["s11-spacegray-black-photo.webp"], "specs": "GPS • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 11, 46mm.\nКорпус: Space Gray Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 167, "category": "Аксесуари", "name": "Apple EarPods USB-C", "price": null, "oldPrice": null, "images": ["apple-earpods-usb-c-white.webp"], "specs": "Дротові • USB-C • White", "description": "Дротові навушники Apple EarPods з роз'ємом USB-C.\nНові, запаковані. Оригінал.", "inStock": true},
];
