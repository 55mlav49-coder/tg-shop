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
const REVIEWS = [
];

// Категории: порядок = порядок в магазине. Добавили новую — она сразу появится.
const CATEGORIES = ["iPhone", "iPad", "Mac", "AirPods", "Apple Watch", "Аксесуари"];

// Картинки категорий: эмодзи ИЛИ имя файла фото, загруженного на GitHub
//   например  "iPhone": "cat-iphone.png",
const CATEGORY_ICONS = {
  "iPhone": "cat-iphone.png",
  "iPad": "cat-ipad.png",
  "Mac": "cat-mac.png",
  "AirPods": "cat-airpods.png",
  "Apple Watch": "cat-watch.png",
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
    description: "Смартфон Apple iPhone 18 Pro Max.\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "18promax-black-photo.webp", hit: true },
      { name: "Silver", image: "18promax-silver-photo.webp", prices: { "256GB": 75000, "512GB": 84500, "1TB": 108000 } },
      { name: "Glacier", image: "18promax-glacier-photo.webp", prices: { "256GB": 75000, "512GB": 85500, "1TB": 110000 } },
      { name: "Burgundy", image: "18promax-burgundy-photo.webp", prices: { "256GB": 75000, "512GB": 85700, "1TB": 110000 } },
    ] },
  { series: "iPhone 18 Pro", memory: { "256GB": null, "512GB": null, "1TB": null, "2TB": null },
    description: "Смартфон Apple iPhone 18 Pro.\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Black", image: "18pro-black-photo.webp", prices: { "256GB": 67050, "512GB": 76950, "1TB": 97650 } },
      { name: "Silver", image: "18pro-silver-photo.webp", prices: { "512GB": 83250 } },
      { name: "Glacier", image: "18pro-glacier-photo.webp", prices: { "256GB": 67050, "1TB": 99000 } },
      { name: "Burgundy", image: "18pro-burgundy-photo.webp", prices: { "256GB": 67050, "512GB": 80100, "1TB": 98550 } },
    ] },
  { series: "iPhone Duo", memory: { "256GB": null, "512GB": 119250, "1TB": 156150, "2TB": null },
    description: "Смартфон Apple iPhone Duo.\nSIM: тільки eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Night Sky", image: "duo-night-sky-photo.webp" },
      { name: "Star White", image: "duo-star-white-photo.webp" },
    ] },
  { series: "iPhone 17 Pro Max", memory: { "256GB": null, "512GB": null, "1TB": null, "2TB": null },
    description: "Смартфон Apple iPhone 17 Pro Max, 6.9\".\nSIM: Nano-SIM + eSIM.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Cosmic Orange", image: "17promax-cosmic-orange-photo.webp", hit: true, prices: { "256GB": 59625, "512GB": 68850 } },
      { name: "Deep Blue", image: "17promax-deep-blue-photo.webp", prices: { "256GB": 61200, "512GB": 69750, "2TB": 89100 } },
      { name: "Silver", image: "17promax-silver-photo.webp", prices: { "512GB": 76500, "2TB": 90000 } },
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
      { name: "White", image: "17e-white-photo.webp", prices: { "256GB": 37575, "256GB eSIM": 34650 } },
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
  { series: "iPad Air 11\" M4", category: "iPad", memory: { "128GB": null, "256GB": null, "512GB": null, "1TB": null },
    description: "Планшет Apple iPad Air 11\" (M4), Wi-Fi.\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Space Grey", image: "ipadair11-m4-space-grey.webp" },
      { name: "Starlight", image: "ipadair11-m4-starlight.webp" },
      { name: "Purple", image: "ipadair11-m4-purple.webp" },
      { name: "Blue", image: "ipadair11-m4-blue.webp" },
    ] },
  { series: "iPad Air 13\" M4 Cellular", category: "iPad", memory: { "256GB": null },
    description: "Планшет Apple iPad Air 13\" (M4), Wi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.",
    colors: [
      { name: "Space Grey", image: "ipadair13-m4-space-grey.webp" },
      { name: "Purple", image: "ipadair13-m4-purple.webp" },
      { name: "Blue", image: "ipadair13-m4-blue.webp" },
    ] },
];

// Порядок моделей у списку (моделі, яких тут немає, — в кінці)
const SERIES_ORDER = ["iPad Pro", "iPad Air 11\" M4", "iPad Air 13\" M4 Cellular", "iPad Air", "iPad 11"];

// ============================================================
//  ІНШІ ТОВАРИ (iPad, Mac, AirPods, Apple Watch, Аксесуари)
// ============================================================
const PRODUCTS = [
  // Каждая строка — один товар. series = модель (товары одной модели собираются в одну строку списка).
  // price: null = "Ціна в ЛС". Чтобы показать цену — впишите число, например price: 59999
  {"id": 300, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M5 256GB Space Black", "price": 57150, "oldPrice": null, "images": ["ipadpro11-spaceblack-photo.webp"], "specs": "11\" • 256GB • Wi-Fi", "description": "Планшет Apple iPad Pro (2025), 11\", чип M5.\nПам'ять: 256GB. Колір: Space Black.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 301, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 1TB Silver Nano-texture", "price": 63900, "oldPrice": null, "images": ["ipadpro11-silver-nano-photo.webp"], "specs": "11\" • 1TB • Wi-Fi • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 1TB. Колір: Silver.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 302, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 1TB Space Black Nano-texture", "price": 57150, "oldPrice": null, "images": ["ipadpro11-spaceblack-photo.webp"], "specs": "11\" • 1TB • Wi-Fi • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 1TB. Колір: Space Black.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 303, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 1TB Silver Nano-texture LTE", "price": 71100, "oldPrice": null, "images": ["ipadpro11-silver-nano-photo.webp"], "specs": "11\" • 1TB • Wi-Fi + Cellular • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 1TB. Колір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 304, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 1TB Space Black Nano-texture LTE", "price": 65250, "oldPrice": null, "images": ["ipadpro11-spaceblack-photo.webp"], "specs": "11\" • 1TB • Wi-Fi + Cellular • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 1TB. Колір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 305, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 2TB Silver", "price": 68850, "oldPrice": null, "images": ["ipadpro11-silver-photo.webp"], "specs": "11\" • 2TB • Wi-Fi", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 2TB. Колір: Silver.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 306, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 2TB Silver Nano-texture", "price": 66150, "oldPrice": null, "images": ["ipadpro11-silver-nano-photo.webp"], "specs": "11\" • 2TB • Wi-Fi • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 2TB. Колір: Silver.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 307, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 11\" M4 2TB Space Black Nano-texture", "price": 67500, "oldPrice": null, "images": ["ipadpro11-spaceblack-photo.webp"], "specs": "11\" • 2TB • Wi-Fi • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 11\", чип M4.\nПам'ять: 2TB. Колір: Space Black.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 308, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 256GB Silver LTE", "price": 57600, "oldPrice": null, "images": ["ipadpro13-silver-photo.webp"], "specs": "13\" • 256GB • Wi-Fi + Cellular", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 256GB. Колір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 309, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 256GB Space Black LTE", "price": 56700, "oldPrice": null, "images": ["ipadpro13-spaceblack-photo.webp"], "specs": "13\" • 256GB • Wi-Fi + Cellular", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 256GB. Колір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 310, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 512GB Silver LTE", "price": 63000, "oldPrice": null, "images": ["ipadpro13-silver-photo.webp"], "specs": "13\" • 512GB • Wi-Fi + Cellular", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 512GB. Колір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 311, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 512GB Space Black LTE", "price": 63000, "oldPrice": null, "images": ["ipadpro13-spaceblack-photo.webp"], "specs": "13\" • 512GB • Wi-Fi + Cellular", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 512GB. Колір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 312, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 1TB Space Black Nano-texture", "price": 65250, "oldPrice": null, "images": ["ipadpro13-spaceblack-photo.webp"], "specs": "13\" • 1TB • Wi-Fi • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 1TB. Колір: Space Black.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 313, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 1TB Silver Nano-texture LTE", "price": 72000, "oldPrice": null, "images": ["ipadpro13-silver-photo.webp"], "specs": "13\" • 1TB • Wi-Fi + Cellular • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 1TB. Колір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 314, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 1TB Space Black Nano-texture LTE", "price": 67500, "oldPrice": null, "images": ["ipadpro13-spaceblack-photo.webp"], "specs": "13\" • 1TB • Wi-Fi + Cellular • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 1TB. Колір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 315, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 2TB Space Black Nano-texture", "price": 63000, "oldPrice": null, "images": ["ipadpro13-spaceblack-photo.webp"], "specs": "13\" • 2TB • Wi-Fi • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 2TB. Колір: Space Black.\nWi-Fi.\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 316, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 2TB Silver Nano-texture LTE", "price": 79650, "oldPrice": null, "images": ["ipadpro13-silver-photo.webp"], "specs": "13\" • 2TB • Wi-Fi + Cellular • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 2TB. Колір: Silver.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 317, "category": "iPad", "series": "iPad Pro", "name": "iPad Pro 13\" M4 2TB Space Black Nano-texture LTE", "price": 69750, "oldPrice": null, "images": ["ipadpro13-spaceblack-photo.webp"], "specs": "13\" • 2TB • Wi-Fi + Cellular • Nano-texture скло", "description": "Планшет Apple iPad Pro (2024), 13\", чип M4.\nПам'ять: 2TB. Колір: Space Black.\nWi-Fi + Cellular (SIM/eSIM).\nЕкран з антибліковим покриттям Nano-texture.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 101, "category": "iPad", "series": "iPad Air", "name": "iPad Air 13\" M4 128GB Blue", "price": null, "oldPrice": null, "images": ["ipad-air-blue.webp"], "specs": "13\" • 128GB • Wi-Fi", "description": "Планшет Apple iPad Air (2026), 13\", чип M4.\nПам'ять: 128GB. Колір: Blue.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 102, "category": "iPad", "series": "iPad Air", "name": "iPad Air 11\" M3 256GB Blue", "price": null, "oldPrice": null, "images": ["ipad-air-blue.webp"], "specs": "11\" • 256GB • Wi-Fi", "description": "Планшет Apple iPad Air (2025), 11\", чип M3.\nПам'ять: 256GB. Колір: Blue.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 103, "category": "iPad", "series": "iPad Air", "name": "iPad Air 11\" M3 256GB Starlight", "price": null, "oldPrice": null, "images": ["ipad-air-starlight.webp"], "specs": "11\" • 256GB • Wi-Fi", "description": "Планшет Apple iPad Air (2025), 11\", чип M3.\nПам'ять: 256GB. Колір: Starlight.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 104, "category": "iPad", "series": "iPad Air", "name": "iPad Air 11\" M4 256GB Blue LTE", "price": null, "oldPrice": null, "images": ["ipad-air-blue.webp"], "specs": "11\" • 256GB • Wi-Fi + Cellular", "description": "Планшет Apple iPad Air (2026), 11\", чип M4.\nПам'ять: 256GB. Колір: Blue.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 105, "category": "iPad", "series": "iPad Air", "name": "iPad Air 13\" M3 256GB Starlight", "price": null, "oldPrice": null, "images": ["ipad-air-starlight.webp"], "specs": "13\" • 256GB • Wi-Fi", "description": "Планшет Apple iPad Air (2025), 13\", чип M3.\nПам'ять: 256GB. Колір: Starlight.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 106, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 128GB Blue", "price": null, "oldPrice": null, "images": ["ipad-11-blue.webp"], "specs": "11\" • 128GB • Wi-Fi", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 128GB. Колір: Blue.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 107, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 128GB Blue LTE", "price": null, "oldPrice": null, "images": ["ipad-11-blue.webp"], "specs": "11\" • 128GB • Wi-Fi + Cellular", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 128GB. Колір: Blue.\nWi-Fi + Cellular (SIM/eSIM).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 108, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 128GB Pink", "price": null, "oldPrice": null, "images": ["ipad-11-pink.webp"], "specs": "11\" • 128GB • Wi-Fi", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 128GB. Колір: Pink.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 109, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 128GB Silver", "price": null, "oldPrice": null, "images": ["ipad-11-silver.webp"], "specs": "11\" • 128GB • Wi-Fi", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 128GB. Колір: Silver.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 110, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 128GB Yellow", "price": null, "oldPrice": null, "images": ["ipad-11-yellow.webp"], "specs": "11\" • 128GB • Wi-Fi", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 128GB. Колір: Yellow.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 111, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 256GB Blue", "price": null, "oldPrice": null, "images": ["ipad-11-blue.webp"], "specs": "11\" • 256GB • Wi-Fi", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 256GB. Колір: Blue.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 112, "category": "iPad", "series": "iPad 11", "name": "iPad 11 11\" A16 256GB Silver", "price": null, "oldPrice": null, "images": ["ipad-11-silver.webp"], "specs": "11\" • 256GB • Wi-Fi", "description": "Планшет Apple iPad 11 (2025), 11\", чип A16.\nПам'ять: 256GB. Колір: Silver.\nWi-Fi.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 113, "category": "Mac", "series": "MacBook Pro", "name": "MacBook Pro 14\" M5 16GB/512GB Space Black", "price": null, "oldPrice": null, "images": ["macbook-pro-space-black.webp"], "specs": "14\" • 16GB RAM • 512GB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Pro (2025), 14\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Space Black.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 114, "category": "Mac", "series": "MacBook Pro", "name": "MacBook Pro 16\" M5 Max 48GB/2TB Space Black", "price": null, "oldPrice": null, "images": ["macbook-pro-space-black.webp"], "specs": "16\" • 48GB RAM • 2TB SSD • 40-core GPU", "description": "Ноутбук Apple MacBook Pro (2026), 16\".\nЧип M5 Max, 40-ядерний GPU.\nОперативна пам'ять 48GB, SSD 2TB.\nКолір: Space Black.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 115, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 13\" M5 16GB/512GB Midnight", "price": null, "oldPrice": null, "images": ["macbook-air-midnight.webp"], "specs": "13\" • 16GB RAM • 512GB SSD • 8-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 8-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Midnight.\nНовий, запакований. Офіційна гарантія.", "hit": true, "inStock": true},
  {"id": 116, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 13\" M5 16GB/512GB Silver", "price": null, "oldPrice": null, "images": ["macbook-air-silver.webp"], "specs": "13\" • 16GB RAM • 512GB SSD • 8-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 8-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 117, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 13\" M5 16GB/512GB Sky Blue", "price": null, "oldPrice": null, "images": ["macbook-air-sky-blue.webp"], "specs": "13\" • 16GB RAM • 512GB SSD • 8-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 8-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Sky Blue.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 118, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 13\" M5 16GB/512GB Starlight", "price": null, "oldPrice": null, "images": ["macbook-air-starlight.webp"], "specs": "13\" • 16GB RAM • 512GB SSD • 8-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 8-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Starlight.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 119, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 15\" M5 16GB/512GB Midnight", "price": null, "oldPrice": null, "images": ["macbook-air-midnight.webp"], "specs": "15\" • 16GB RAM • 512GB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Midnight.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 120, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 15\" M5 16GB/512GB Silver", "price": null, "oldPrice": null, "images": ["macbook-air-silver.webp"], "specs": "15\" • 16GB RAM • 512GB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 121, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 15\" M5 16GB/512GB Sky Blue", "price": null, "oldPrice": null, "images": ["macbook-air-sky-blue.webp"], "specs": "15\" • 16GB RAM • 512GB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Sky Blue.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 122, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 15\" M5 16GB/512GB Starlight", "price": null, "oldPrice": null, "images": ["macbook-air-starlight.webp"], "specs": "15\" • 16GB RAM • 512GB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Starlight.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 123, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 13\" M5 16GB/1TB Starlight", "price": null, "oldPrice": null, "images": ["macbook-air-starlight.webp"], "specs": "13\" • 16GB RAM • 1TB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 1TB.\nКолір: Starlight.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 124, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 13\" M5 24GB/1TB Midnight", "price": null, "oldPrice": null, "images": ["macbook-air-midnight.webp"], "specs": "13\" • 24GB RAM • 1TB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 13\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 24GB, SSD 1TB.\nКолір: Midnight.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 125, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 15\" M5 16GB/1TB Midnight", "price": null, "oldPrice": null, "images": ["macbook-air-midnight.webp"], "specs": "15\" • 16GB RAM • 1TB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 1TB.\nКолір: Midnight.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 126, "category": "Mac", "series": "MacBook Air", "name": "MacBook Air 15\" M5 16GB/1TB Sky Blue", "price": null, "oldPrice": null, "images": ["macbook-air-sky-blue.webp"], "specs": "15\" • 16GB RAM • 1TB SSD • 10-core GPU", "description": "Ноутбук Apple MacBook Air (2026), 15\".\nЧип M5, 10-ядерний GPU.\nОперативна пам'ять 16GB, SSD 1TB.\nКолір: Sky Blue.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 127, "category": "Mac", "series": "MacBook Neo", "name": "MacBook Neo 13\" A18 Pro 8GB/256GB Blush", "price": null, "oldPrice": null, "images": ["macbook-neo-blush.webp"], "specs": "13\" • 8GB RAM • 256GB SSD • 5-core GPU", "description": "Ноутбук Apple MacBook Neo (2026), 13\".\nЧип A18 Pro, 5-ядерний GPU.\nОперативна пам'ять 8GB, SSD 256GB.\nКолір: Blush.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 128, "category": "Mac", "series": "MacBook Neo", "name": "MacBook Neo 13\" A18 Pro 8GB/256GB Indigo", "price": null, "oldPrice": null, "images": ["macbook-neo-indigo.webp"], "specs": "13\" • 8GB RAM • 256GB SSD • 5-core GPU", "description": "Ноутбук Apple MacBook Neo (2026), 13\".\nЧип A18 Pro, 5-ядерний GPU.\nОперативна пам'ять 8GB, SSD 256GB.\nКолір: Indigo.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 129, "category": "Mac", "series": "MacBook Neo", "name": "MacBook Neo 13\" A18 Pro 8GB/256GB Silver", "price": null, "oldPrice": null, "images": ["macbook-neo-silver.webp"], "specs": "13\" • 8GB RAM • 256GB SSD • 5-core GPU", "description": "Ноутбук Apple MacBook Neo (2026), 13\".\nЧип A18 Pro, 5-ядерний GPU.\nОперативна пам'ять 8GB, SSD 256GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 130, "category": "Mac", "series": "MacBook Neo", "name": "MacBook Neo 13\" A18 Pro 8GB/512GB Blush", "price": null, "oldPrice": null, "images": ["macbook-neo-blush.webp"], "specs": "13\" • 8GB RAM • 512GB SSD • 5-core GPU", "description": "Ноутбук Apple MacBook Neo (2026), 13\".\nЧип A18 Pro, 5-ядерний GPU.\nОперативна пам'ять 8GB, SSD 512GB.\nКолір: Blush.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 131, "category": "Mac", "series": "MacBook Neo", "name": "MacBook Neo 13\" A18 Pro 8GB/512GB Silver", "price": null, "oldPrice": null, "images": ["macbook-neo-silver.webp"], "specs": "13\" • 8GB RAM • 512GB SSD", "description": "Ноутбук Apple MacBook Neo (2026), 13\".\nЧип A18 Pro.\nОперативна пам'ять 8GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 132, "category": "Mac", "series": "Mac mini", "name": "Mac mini M6 16GB/512GB Silver", "price": null, "oldPrice": null, "images": ["mac-mini-silver.webp"], "specs": "16GB RAM • 512GB SSD • 12-core GPU", "description": "Комп'ютер Apple Mac mini (2026).\nЧип M6, 12-ядерний GPU.\nОперативна пам'ять 16GB, SSD 512GB.\nКолір: Silver.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 133, "category": "AirPods", "series": "AirPods Max", "name": "AirPods Max (USB-C) Blue", "price": null, "oldPrice": null, "images": ["airpods-max-blue.webp"], "specs": "Накладні • ANC • USB-C • Blue", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Blue.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 134, "category": "AirPods", "series": "AirPods Max", "name": "AirPods Max (USB-C) Starlight", "price": null, "oldPrice": null, "images": ["airpods-max-starlight.webp"], "specs": "Накладні • ANC • USB-C • Starlight", "description": "Бездротові навушники Apple AirPods Max (USB-C), колір Starlight.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 135, "category": "AirPods", "series": "AirPods Max", "name": "AirPods Max 2 Blue", "price": null, "oldPrice": null, "images": ["airpods-max-blue.webp"], "specs": "Накладні • ANC • Blue", "description": "Бездротові навушники Apple AirPods Max 2, колір Blue.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 136, "category": "AirPods", "series": "AirPods Max", "name": "AirPods Max 2 Orange", "price": null, "oldPrice": null, "images": ["airpods-max-orange.webp"], "specs": "Накладні • ANC • Orange", "description": "Бездротові навушники Apple AirPods Max 2, колір Orange.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 137, "category": "AirPods", "series": "AirPods Max", "name": "AirPods Max Space Gray (Open Box)", "price": null, "oldPrice": null, "images": ["airpods-max-space-gray.webp"], "specs": "Накладні • ANC • Space Gray", "description": "Бездротові навушники Apple AirPods Max, колір Space Gray.\nСтан: Open Box.\nОфіційна гарантія.", "inStock": true},
  {"id": 138, "category": "AirPods", "series": "AirPods Pro 3", "name": "AirPods Pro 3 White", "price": null, "oldPrice": null, "images": ["airpods-pro-3-white.webp"], "specs": "ANC • USB-C • White", "description": "Бездротові навушники Apple AirPods Pro 3, колір White.\nНові, запаковані.\nОфіційна гарантія.", "hit": true, "inStock": true},
  {"id": 139, "category": "AirPods", "series": "AirPods 5", "name": "AirPods 5 White", "price": null, "oldPrice": null, "images": ["airpods-5-white.webp"], "specs": "Бездротова зарядка кейсу • White", "description": "Бездротові навушники Apple AirPods 5, колір White.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 140, "category": "AirPods", "series": "AirPods 4", "name": "AirPods 4 White", "price": null, "oldPrice": null, "images": ["airpods-4-white.webp"], "specs": "USB-C • White", "description": "Бездротові навушники Apple AirPods 4, колір White.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 141, "category": "AirPods", "series": "AirPods 4", "name": "AirPods 4 з шумозаглушенням White", "price": null, "oldPrice": null, "images": ["airpods-4-white.webp"], "specs": "ANC • USB-C • White", "description": "Бездротові навушники Apple AirPods 4 з шумозаглушенням, колір White.\nНові, запаковані.\nОфіційна гарантія.", "inStock": true},
  {"id": 142, "category": "AirPods", "series": "AirPods 4", "name": "AirPods 4 з шумозаглушенням White (Damage)", "price": null, "oldPrice": null, "images": ["airpods-4-white.webp"], "specs": "ANC • USB-C • White", "description": "Бездротові навушники Apple AirPods 4 з шумозаглушенням, колір White.\nСтан: Damage.\nОфіційна гарантія.", "inStock": true},
  {"id": 143, "category": "Apple Watch", "series": "Apple Watch Ultra 4", "name": "Apple Watch Ultra 4 49mm Black Titanium, Burgundy Alpine Loop M", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-4-black-titanium.webp"], "specs": "GPS + Cellular • Burgundy Alpine Loop M", "description": "Смарт-годинник Apple Watch Ultra 4, 49mm.\nКорпус: Black Titanium.\nРемінець: Burgundy Alpine Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 144, "category": "Apple Watch", "series": "Apple Watch Ultra 4", "name": "Apple Watch Ultra 4 49mm Black Titanium, Translucent Black Ocean Band", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-4-black-titanium.webp"], "specs": "GPS + Cellular • Translucent Black Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 4, 49mm.\nКорпус: Black Titanium.\nРемінець: Translucent Black Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 145, "category": "Apple Watch", "series": "Apple Watch Ultra 4", "name": "Apple Watch Ultra 4 49mm Natural Titanium, Translucent Grey Ocean Band", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-4-natural-titanium.webp"], "specs": "GPS + Cellular • Translucent Grey Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 4, 49mm.\nКорпус: Natural Titanium.\nРемінець: Translucent Grey Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 146, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black Alpine Loop M", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-black-titanium.webp"], "specs": "GPS + Cellular • Black Alpine Loop M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black Alpine Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 147, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black Milanese Loop S", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-black-titanium.webp"], "specs": "GPS + Cellular • Black Milanese Loop S", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black Milanese Loop S.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 148, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black/Charcoal Trail Loop M/L", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-black-titanium.webp"], "specs": "GPS + Cellular • Black/Charcoal Trail Loop M/L", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black/Charcoal Trail Loop M/L.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 149, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Black Titanium, Black/Charcoal Trail Loop S/M", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-black-titanium.webp"], "specs": "GPS + Cellular • Black/Charcoal Trail Loop S/M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Black Titanium.\nРемінець: Black/Charcoal Trail Loop S/M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 150, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Anchor Blue Ocean Band", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-natural-titanium.webp"], "specs": "GPS + Cellular • Anchor Blue Ocean Band", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Anchor Blue Ocean Band.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 151, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Blue/Bright Blue Trail Loop M/L", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-natural-titanium.webp"], "specs": "GPS + Cellular • Blue/Bright Blue Trail Loop M/L", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Blue/Bright Blue Trail Loop M/L.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 152, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Light Blue Alpine Loop M", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-natural-titanium.webp"], "specs": "GPS + Cellular • Light Blue Alpine Loop M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Light Blue Alpine Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 153, "category": "Apple Watch", "series": "Apple Watch Ultra 3", "name": "Apple Watch Ultra 3 49mm Natural Titanium, Natural Milanese Loop M", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-3-natural-titanium.webp"], "specs": "GPS + Cellular • Natural Milanese Loop M", "description": "Смарт-годинник Apple Watch Ultra 3, 49mm.\nКорпус: Natural Titanium.\nРемінець: Natural Milanese Loop M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 154, "category": "Apple Watch", "series": "Apple Watch Ultra 2 (2024)", "name": "Apple Watch Ultra 2 (2024) 49mm Black Titanium, Black Trail Loop S/M", "price": null, "oldPrice": null, "images": ["apple-watch-ultra-2-2024-black-titanium.webp"], "specs": "GPS + Cellular • Black Trail Loop S/M", "description": "Смарт-годинник Apple Watch Ultra 2 (2024), 49mm.\nКорпус: Black Titanium.\nРемінець: Black Trail Loop S/M.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 155, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Dark Bronze Aluminium, Olive Sport Band S/M", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-dark-bronze-aluminium.webp"], "specs": "GPS • Olive Sport Band S/M", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Dark Bronze Aluminium.\nРемінець: Olive Sport Band S/M.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 156, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Jet Black Aluminium, Black Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-jet-black-aluminium.webp"], "specs": "GPS • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Jet Black Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 157, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Jet Black Aluminium, Black Sport Band S/M", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-jet-black-aluminium.webp"], "specs": "GPS • Black Sport Band S/M", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Jet Black Aluminium.\nРемінець: Black Sport Band S/M.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 158, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Light Gold Aluminium, Chalk Calm Nike Sport Loop", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-light-gold-aluminium.webp"], "specs": "GPS • Chalk Calm Nike Sport Loop", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Light Gold Aluminium.\nРемінець: Chalk Calm Nike Sport Loop.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 159, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Light Gold Aluminium, Sand Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-light-gold-aluminium.webp"], "specs": "GPS • Sand Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Light Gold Aluminium.\nРемінець: Sand Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 160, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 42mm Space Gray Aluminium, Navy Blue Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-space-gray-aluminium.webp"], "specs": "GPS • Navy Blue Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 42mm.\nКорпус: Space Gray Aluminium.\nРемінець: Navy Blue Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 161, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Black Aluminium, Black Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-black-aluminium.webp"], "specs": "GPS • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Black Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 162, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Black Aluminium, Black Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-black-aluminium.webp"], "specs": "GPS + Cellular • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Black Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS + Cellular (eSIM, працює без телефону).\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 163, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Dark Bronze Aluminium, Olive Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-dark-bronze-aluminium.webp"], "specs": "GPS • Olive Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Dark Bronze Aluminium.\nРемінець: Olive Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 164, "category": "Apple Watch", "series": "Apple Watch Series 12", "name": "Apple Watch Series 12 46mm Light Gold Aluminium, Sand Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-12-light-gold-aluminium.webp"], "specs": "GPS • Sand Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 12, 46mm.\nКорпус: Light Gold Aluminium.\nРемінець: Sand Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 165, "category": "Apple Watch", "series": "Apple Watch Series 11", "name": "Apple Watch Series 11 42mm Space Gray Aluminium, Black Sport Band S/M", "price": null, "oldPrice": null, "images": ["apple-watch-series-11-space-gray-aluminium.webp"], "specs": "GPS • Black Sport Band S/M", "description": "Смарт-годинник Apple Watch Series 11, 42mm.\nКорпус: Space Gray Aluminium.\nРемінець: Black Sport Band S/M.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 166, "category": "Apple Watch", "series": "Apple Watch Series 11", "name": "Apple Watch Series 11 46mm Space Gray Aluminium, Black Sport Band M/L", "price": null, "oldPrice": null, "images": ["apple-watch-series-11-space-gray-aluminium.webp"], "specs": "GPS • Black Sport Band M/L", "description": "Смарт-годинник Apple Watch Series 11, 46mm.\nКорпус: Space Gray Aluminium.\nРемінець: Black Sport Band M/L.\nЗв'язок: GPS.\nНовий, запакований. Офіційна гарантія.", "inStock": true},
  {"id": 167, "category": "Аксесуари", "name": "Apple EarPods USB-C", "price": null, "oldPrice": null, "images": ["apple-earpods-usb-c-white.webp"], "specs": "Дротові • USB-C • White", "description": "Дротові навушники Apple EarPods з роз'ємом USB-C.\nНові, запаковані. Оригінал.", "inStock": true},
];
