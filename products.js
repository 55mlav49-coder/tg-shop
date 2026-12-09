// ============================================================
//  НАСТРОЙКИ МАГАЗИНА И КАТАЛОГ — редактируйте только этот файл
// ============================================================

const SHOP = {
  name: "Knopka Store",
  logoWide: "logo.png",        // логотип в шапке (белый, прозрачный фон)
  logo: "icon.png",            // маленький значок
  accent: "#ffffff",           // главный цвет кнопок (белый = чёрно-белый дизайн)
  currency: "₴",
  managerUsername: "knopkastoree",   // ваш Telegram без @
  about: "Оригінальна техніка Apple з гарантією.\nПеревірка перед відправкою.",
  delivery: "Нова Пошта по всій Україні — 1–2 дні.\nСамовивіз у Києві.",
  payment: "Готівка, карта, накладений платіж.\nОплата частинами.",
  schedule: "Щодня 10:00 – 20:00",
};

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
const PRODUCTS = [
  { id: 1, category: "iPhone", name: "iPhone 16 Pro 128GB", price: 47999, oldPrice: 52999, images: [], emoji: "📱",
    specs: "6.3\" • A18 Pro • 48 Мп", description: "Новий, запакований. Офіційна гарантія 12 місяців.\nКольори: Desert, Natural, Black, White.", hit: true, isNew: true, inStock: true },
  { id: 2, category: "iPhone", name: "iPhone 16 128GB", price: 37999, oldPrice: null, images: [], emoji: "📱",
    specs: "6.1\" • A18 • 48 Мп", description: "Новий. Гарантія 12 місяців.", hit: true, isNew: true, inStock: true },
  { id: 3, category: "iPhone", name: "iPhone 15 128GB", price: 30999, oldPrice: 33999, images: [], emoji: "📱",
    specs: "6.1\" • A16 • 48 Мп", description: "Новий. Гарантія 12 місяців.", hit: true, inStock: true },
  { id: 4, category: "iPhone", name: "iPhone 13 128GB (б/в)", price: 14999, oldPrice: null, images: [], emoji: "📱",
    specs: "6.1\" • АКБ 89% • ідеал", description: "Перевірений, без ремонтів. Гарантія магазину 3 місяці.", inStock: true },
  { id: 5, category: "iPad", name: "iPad Air 11 M2", price: 29999, oldPrice: null, images: [], emoji: "📲",
    specs: "11\" • M2 • 128GB Wi-Fi", description: "Новий. Підтримка Apple Pencil Pro.", isNew: true, inStock: true },
  { id: 6, category: "iPad", name: "iPad 10.9 (10 gen)", price: 15999, oldPrice: 17499, images: [], emoji: "📲",
    specs: "10.9\" • A14 • 64GB", description: "Новий.", hit: true, inStock: true },
  { id: 7, category: "Mac", name: "MacBook Air 13 M3", price: 46999, oldPrice: 49999, images: [], emoji: "💻",
    specs: "8/256 GB • 13.6\" Liquid Retina", description: "Новий, гарантія 12 місяців.", hit: true, inStock: true },
  { id: 8, category: "Mac", name: "MacBook Pro 14 M4", price: null, oldPrice: null, images: [], emoji: "💻",
    specs: "16/512 GB • 14.2\" XDR", description: "Під замовлення 2–5 днів. Ціну уточнюйте в ЛС.", isNew: true, inStock: false },
  { id: 9, category: "AirPods", name: "AirPods Pro 2 USB-C", price: 8999, oldPrice: 9999, images: [], emoji: "🎧",
    specs: "ANC • MagSafe", description: "Оригінал. Гарантія.", hit: true, inStock: true },
  { id: 10, category: "AirPods", name: "AirPods 4", price: 6499, oldPrice: null, images: [], emoji: "🎧",
    specs: "USB-C • Spatial Audio", description: "Оригінал.", isNew: true, inStock: true },
  { id: 11, category: "Apple Watch", name: "Apple Watch Series 10 42mm", price: 16999, oldPrice: null, images: [], emoji: "⌚",
    specs: "GPS • Always-On", description: "Новий. Різні кольори ремінців.", isNew: true, inStock: true },
  { id: 12, category: "Аксесуари", name: "Зарядка Apple 20W USB-C", price: 899, oldPrice: null, images: [], emoji: "🔌",
    specs: "Оригінал", description: "Підходить для iPhone та iPad.", inStock: true },
];
