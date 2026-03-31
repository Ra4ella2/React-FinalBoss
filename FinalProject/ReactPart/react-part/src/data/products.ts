export type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Apple iPhone 15",
    price: 45999,
    imageUrl: "https://applefun.com.ua/upload/2023-09/0-wkf0HoDGol0HPco1694682708.webp",
    description: "Сучасний смартфон Apple з потужною камерою та якісним дисплеєм.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 42999,
    imageUrl: "https://cdn.new-brz.net/app/public/models/SM-S911BZKDSEK/large/w/230413160022115195.webp",
    description: "Флагманський смартфон Samsung для щоденних задач та розваг.",
  },
  {
    id: 3,
    name: "Xiaomi Redmi Note 13 Pro",
    price: 15999,
    imageUrl: "https://img.jabko.ua/image/cache/catalog/products/2022/09/072335/photo_2022-09-07_23-29-55%20(2)-1397x1397.jpg.webp",
    description: "Доступний смартфон з хорошою автономністю та яскравим екраном.",
  },
  {
    id: 4,
    name: "Ігрові навушники Logitech G PRO X Gaming Headset Black",
    price: 38999,
    imageUrl: "https://touch.com.ua/upload/resize_cache/iblock/772/500_500_1/772fe72d0310567c1c8e3cec1f43c7a6.jpg",
    description: "Ноутбук для навчання, роботи та ігор.",
  },
  {
    id: 5,
    name: "Фотоапарат CANON EOS R6 Mark III",
    price: 12999,
    imageUrl: "https://files.foxtrot.com.ua/PhotoNew/img_0_117_3480_0_1_B9Oqph.webp",
    description: "Бездротові навушники з активним шумозаглушенням.",
  },
  {
    id: 6,
    name: "Клавіатура HyperX Alloy FPS",
    price: 18999,
    imageUrl: "https://cdn.comfy.ua/media/catalog/product/k/i/kingston_hyperx_red_1.jpg",
    description: "Розумний годинник для спорту, здоров'я та сповіщень.",
  },
];