// ============================================================
//  КАТАЛОГ ТОВАРОВ — редактируйте только этот файл
// ============================================================
//  id        — уникальный номер (любое число, не повторять)
//  category  — категория (должна совпадать с одной из CATEGORIES)
//  name      — название
//  price     — цена числом (без пробелов). null = "Ціна в ЛС"
//  oldPrice  — старая цена (для скидки) или null
//  image     — ссылка на фото (https://...) или "" — тогда покажется эмодзи
//  emoji     — запасная картинка, если нет фото
//  specs     — коротко характеристики (видно в карточке)
//  description — подробное описание (видно при открытии товара)
//  inStock   — true = в наличии, false = под заказ
// ============================================================

const SHOP = {
  name: "KN Store",
  currency: "₴",
  // Ваш Telegram для кнопки "Написати менеджеру" (без @)
  managerUsername: "your_username",
};

const CATEGORIES = ["Телефони", "Ноутбуки", "Аксесуари"];

const PRODUCTS = [
  {
    id: 1,
    category: "Телефони",
    name: "iPhone 15 128GB",
    price: 32999,
    oldPrice: 35999,
    image: "",
    emoji: "📱",
    specs: "6.1\" • A16 Bionic • 48 Мп",
    description: "Новий, офіційна гарантія 12 місяців. Всі кольори в наявності.",
    inStock: true,
  },
  {
    id: 2,
    category: "Телефони",
    name: "Google Pixel 8 128GB",
    price: 17999,
    oldPrice: null,
    image: "",
    emoji: "📱",
    specs: "6.2\" • Tensor G3 • 50 Мп",
    description: "Можлива установка GrapheneOS. Ідеальний стан.",
    inStock: true,
  },
  {
    id: 3,
    category: "Телефони",
    name: "Samsung Galaxy S24 256GB",
    price: 29499,
    oldPrice: null,
    image: "",
    emoji: "📱",
    specs: "6.2\" • 120 Гц • 50 Мп",
    description: "Новий, запакований.",
    inStock: false,
  },
  {
    id: 4,
    category: "Ноутбуки",
    name: "ASUS ROG Zephyrus G16",
    price: null,
    oldPrice: null,
    image: "",
    emoji: "💻",
    specs: "RTX 5080 • 16\" OLED 240 Гц",
    description: "Ігровий флагман. Ціну уточнюйте в особистих повідомленнях.",
    inStock: true,
  },
  {
    id: 5,
    category: "Ноутбуки",
    name: "MacBook Air 13 M3",
    price: 46999,
    oldPrice: 49999,
    image: "",
    emoji: "💻",
    specs: "8/256 GB • 13.6\" Liquid Retina",
    description: "Новий, гарантія.",
    inStock: true,
  },
  {
    id: 6,
    category: "Аксесуари",
    name: "AirPods Pro 2",
    price: 8999,
    oldPrice: null,
    image: "",
    emoji: "🎧",
    specs: "ANC • USB-C",
    description: "Оригінал.",
    inStock: true,
  },
  {
    id: 7,
    category: "Аксесуари",
    name: "Зарядка 30W USB-C",
    price: 799,
    oldPrice: null,
    image: "",
    emoji: "🔌",
    specs: "PD • швидка зарядка",
    description: "Підходить для iPhone, Pixel, Samsung.",
    inStock: true,
  },
];
