// ============================================================
//  KN LAPTOPS — НАЛАШТУВАННЯ ТА КАТАЛОГ (редагуйте тільки цей файл)
// ============================================================

const SHOP = {
  name: "Knopka Store UA",
  headerText: "Knopka Store UA - Ноутбуки в наявності",   // напис у шапці
  logoWide: "",        // логотип у шапці
  logo: "💻",            // маленький значок
  accent: "#e8711a",           // головний колір кнопок
  currency: "грн",
  managerUsername: "kn_store_lop",   // ваш Telegram без @
  fast: { title: "Забрати сьогодні в Києві", text: "Відправка по Україні в день замовлення" },  // плашка ⚡ у товарів з ціною (title: "" — вимкнути)

  // ---------- ПРО НАС ----------
  about: "KN Laptops — ігрові та робочі ноутбуки з гарантією.\nПідберемо ноутбук під ваші задачі та бюджет.",
  features: [
    { icon: "shield", text: "Нові ноутбуки з гарантією" },
    { icon: "check",  text: "Перевірка перед відправкою" },
    { icon: "card",   text: "Оплата частинами" },
    { icon: "truck",  text: "Доставка по всій Україні" },
    { icon: "chat",   text: "Підбір ноутбука в Telegram" },
  ],
  delivery: "Нова Пошта по всій Україні — 1–2 дні.\nСамовивіз у Києві.",
  payment: "Готівка, карта, накладений платіж.\nОплата частинами.",
  schedule: "Щодня 10:00 – 20:00",
  address: "м. Київ, вул. Велика Васильківська, 143/2\nТЦ “Інтервал-Плаза”",                 // напр. "Київ, вул. Хрещатик, 1" (порожньо = не показувати)

  // ---------- ПОСИЛАННЯ (порожній url = кнопка не показується) ----------
  links: [
    { type: "telegram",  title: "Telegram-канал",     note: "Новинки та акції",   url: "" },
    { type: "chat",      title: "Написати менеджеру", note: "@kn_store_lop",      url: "https://t.me/kn_store_lop" },
    { type: "tiktok",    title: "TikTok",             note: "Огляди техніки",     url: "" },
    { type: "instagram", title: "Instagram",          note: "",                   url: "" },
    { type: "site",      title: "Наш сайт",           note: "",                   url: "" },
  ],
  reviewsLink: "",             // посилання на канал/пост з усіма відгуками (кнопка «Усі»)
};

const REVIEWS = [
];

const WHEEL_PROMO = {
  title: "Новорічна акція",
  text: "Крутни колесо — і забирай подарунок до ноутбука: мишку, килимок, підставку або знижку",
  until: "2027-01-15",
};

const WHEEL = [
  { label: "Ігрова мишка",          short: "Мишка",      icon: "🖱", weight: 30 },
  { label: "Ігровий килимок",       short: "Килимок",    icon: "🟦", weight: 30 },
  { label: "Охолоджуюча підставка", short: "Підставка",  icon: "❄", weight: 20 },
  { label: "Знижка 1000 ₴",         short: "−1000 ₴",    icon: "💰", weight: 15 },
  { label: "Рюкзак для ноутбука",   short: "Рюкзак",     icon: "🎒", weight: 5  },
];

const CATEGORIES = ["Ігрові", "Для роботи"];
const CATEGORY_ICONS = { "Ігрові": "🎮", "Для роботи": "💻" };
const MODEL_IMAGES = {};

const BANNERS = [
  { title: "Ігрові ноутбуки", text: "RTX, 240 Гц, потужне охолодження.\nГрай на максималках", button: "Обрати", category: "Ігрові", emoji: "🎮" },
  { title: "Для роботи", text: "Легкі, тихі, автономні.\nДля навчання, офісу та бізнесу", button: "Обрати", category: "Для роботи", emoji: "💻" },
  { title: "Оплата частинами", text: "Без переплат. Оформлення за 5 хвилин", button: "Написати", link: "https://t.me/kn_store_lop", emoji: "💳" },
];

const MODELS = [
];

const SERIES_ORDER = [];

// ТОВАРИ: { "id": 1, "category": "Ігрові", "series": "ASUS ROG Zephyrus G16", "name": "...", "price": 99999, "oldPrice": null, "images": ["фото.webp"], "specs": "RTX 5080 • 32GB • 1TB", "description": "..." }
// price: null = "Купити під замовлення"
const PRODUCTS = [
  { "id": 1, "category": "Ігрові", "series": "ASUS ROG Zephyrus G16", "name": "ASUS ROG Zephyrus G16 (2025) RTX 5080", "price": 180000, "oldPrice": null, "hit": true,
    "images": ["zephyrus-g16-1.webp", "zephyrus-g16-3.webp", "zephyrus-g16-2.webp"],
    "specs": "16\" OLED 240 Гц • Core Ultra 9 285H • RTX 5080 • 32 ГБ",
    "title": "Флагманський ігровий ноутбук 16\" — ASUS ROG Zephyrus G16 + RTX 5080",
    "table": [["Екран", "16\" OLED, 2560×1600, 240 Гц"], ["Процесор", "Intel Core Ultra 9 285H"], ["Відеокарта", "NVIDIA GeForce RTX 5080"], ["Оперативна пам'ять", "32 ГБ"]],
    "description": "Новий, запакований. Офіційна гарантія." },
];
