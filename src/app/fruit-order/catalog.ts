// ✅ نمونهٔ محلی برای دیدن صفحه؛ به قیمت و موجودی امروز وصل نیست
export type BoxKg = 5 | 6 | 7 | 10;

export type FruitVariety = {
  id: string;
  name: string;
  pricePerKg: number;
  minBoxKg: BoxKg;
  available: boolean;
};

export type FruitKind = {
  id: string;
  name: string;
  icon: string;
  varieties: FruitVariety[];
};

// ✅ قیمت حدودی برای جمع سبد؛ تا بک‌اند برسد از رقم موجود می‌گیرد
export function kindApproxPrice(kind: FruitKind) {
  const open = kind.varieties.find((item) => item.available);
  return open?.pricePerKg ?? kind.varieties[0]?.pricePerKg ?? 0;
}

export function kindVarietyHint(kind: FruitKind) {
  const names = kind.varieties.map((item) => item.name).filter(Boolean);
  if (!names.length) return "اختیاری";
  return `مثلاً ${names.slice(0, 2).join(" یا ")}`;
}

export const fruitOrderCatalog: FruitKind[] = [
  {
    id: "potato",
    name: "سیب‌زمینی",
    icon: "/fruit-order/potato.svg",
    varieties: [
      { id: "potato-agria", name: "آگریا", pricePerKg: 280_000, minBoxKg: 5, available: true },
      { id: "potato-banba", name: "بانبا", pricePerKg: 320_000, minBoxKg: 10, available: false },
      { id: "potato-jelly", name: "جلی", pricePerKg: 350_000, minBoxKg: 10, available: true },
    ],
  },
  {
    id: "onion",
    name: "پیاز",
    icon: "/fruit-order/onion.svg",
    varieties: [
      { id: "onion-yellow", name: "زرد", pricePerKg: 220_000, minBoxKg: 10, available: true },
      { id: "onion-red", name: "قرمز", pricePerKg: 260_000, minBoxKg: 7, available: true },
      { id: "onion-white", name: "سفید", pricePerKg: 400_000, minBoxKg: 5, available: false },
    ],
  },
  {
    id: "cucumber",
    name: "خیار",
    icon: "/fruit-order/cucumber.svg",
    varieties: [
      { id: "cucumber-house", name: "گلخانه‌ای", pricePerKg: 450_000, minBoxKg: 6, available: true },
      { id: "cucumber-field", name: "فضای باز", pricePerKg: 300_000, minBoxKg: 5, available: true },
    ],
  },
  {
    id: "tomato",
    name: "گوجه فرنگی",
    icon: "/fruit-order/tomato.svg",
    varieties: [
      { id: "tomato-bush", name: "بوته‌ای", pricePerKg: 380_000, minBoxKg: 7, available: true },
      { id: "tomato-house", name: "گلخانه‌ای", pricePerKg: 520_000, minBoxKg: 6, available: true },
    ],
  },
  {
    id: "apple",
    name: "سیب",
    icon: "/fruit-order/apple.svg",
    varieties: [
      { id: "apple-red", name: "قرمز لبنانی", pricePerKg: 900_000, minBoxKg: 10, available: true },
      { id: "apple-yellow", name: "زرد", pricePerKg: 850_000, minBoxKg: 10, available: true },
    ],
  },
  {
    id: "pomegranate",
    name: "انار",
    icon: "/fruit-order/pomegranate.svg",
    varieties: [
      { id: "pomegranate-sweet", name: "ملس", pricePerKg: 1_200_000, minBoxKg: 5, available: true },
      { id: "pomegranate-sour", name: "ترش", pricePerKg: 980_000, minBoxKg: 5, available: false },
    ],
  },
  {
    id: "persimmon",
    name: "خرمالو",
    icon: "/fruit-order/persimmon.svg",
    varieties: [
      { id: "persimmon-plain", name: "خرمالو", pricePerKg: 1_500_000, minBoxKg: 5, available: true },
    ],
  },
  {
    id: "grape",
    name: "انگور",
    icon: "/fruit-order/grape.svg",
    varieties: [
      { id: "grape-askari", name: "عسگری", pricePerKg: 800_000, minBoxKg: 6, available: true },
      { id: "grape-yaghuti", name: "یاقوتی", pricePerKg: 1_100_000, minBoxKg: 5, available: false },
    ],
  },
];

export function rialText(amount: number) {
  return `${new Intl.NumberFormat("fa-IR").format(amount)} ریال`;
}
