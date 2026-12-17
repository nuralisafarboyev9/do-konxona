export type Category = {
  slug: string;
  name: string;
  emoji: string;
  tile: number;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  emoji: string;
  category: Category;
  rating: number;
  description: string;
};

type Row = [name: string, price: number, emoji: string];

const catalog: { category: Omit<Category, "tile">; blurb: string; rows: Row[] }[] = [
  {
    category: { slug: "elektronika", name: "Elektronika", emoji: "📱" },
    blurb: "Rasmiy kafolat bilan, ishlatishga tayyor holda yetkaziladi.",
    rows: [
      ["Smartfon Galaxy A55", 4500000, "📱"],
      ["Noutbuk 15.6 dyuym", 8900000, "💻"],
      ["Simsiz quloqchin", 450000, "🎧"],
      ["Aqlli soat", 1200000, "⌚"],
      ["Monitor 27 dyuym", 2700000, "🖥️"],
      ["Mexanik klaviatura", 320000, "⌨️"],
      ["Simsiz sichqoncha", 150000, "🖱️"],
      ["Fotoapparat", 6500000, "📷"],
      ["Televizor 43 dyuym", 4100000, "📺"],
      ["Powerbank 20000 mAh", 280000, "🔋"],
    ],
  },
  {
    category: { slug: "kiyim", name: "Kiyim-kechak", emoji: "👕" },
    blurb: "Sifatli matodan tikilgan, har kuni kiyish uchun qulay.",
    rows: [
      ["Paxta futbolka", 90000, "👕"],
      ["Jinsi shim", 260000, "👖"],
      ["Qishki kurtka", 780000, "🧥"],
      ["Yozgi ko'ylak", 340000, "👗"],
      ["Krossovka", 520000, "👟"],
      ["Charm tufli", 610000, "👞"],
      ["Kepka", 70000, "🧢"],
      ["Jun sharf", 85000, "🧣"],
      ["Qishki qo'lqop", 60000, "🧤"],
      ["Paypoq to'plami (5 juft)", 45000, "🧦"],
    ],
  },
  {
    category: { slug: "uy", name: "Uy jihozlari", emoji: "🛋️" },
    blurb: "Uyingizni shinam va qulay qiladigan buyum.",
    rows: [
      ["Yumshoq divan", 5200000, "🛋️"],
      ["Stol chirog'i", 180000, "💡"],
      ["Ofis kreslosi", 950000, "🪑"],
      ["Ikki kishilik karavot", 3800000, "🛏️"],
      ["Devor rasmi ramkada", 110000, "🖼️"],
      ["Devor soati", 130000, "🕰️"],
      ["Kaktus tuvakda", 75000, "🌵"],
      ["Xushbo'y sham to'plami", 55000, "🕯️"],
      ["Changyutgich", 1650000, "🧹"],
      ["Sochiq to'plami", 160000, "🧺"],
    ],
  },
  {
    category: { slug: "oshxona", name: "Oshxona", emoji: "🍳" },
    blurb: "Har kungi pazandachilik uchun mustahkam va qulay.",
    rows: [
      ["Yopishmaydigan tova", 210000, "🍳"],
      ["Sharbat siqqich", 140000, "🍊"],
      ["Pichoqlar to'plami", 290000, "🔪"],
      ["Piyola to'plami (6 dona)", 95000, "🍵"],
      ["Sopol lagan", 120000, "🍽️"],
      ["Cho'yan qozon", 380000, "🥘"],
      ["Sopol krujka", 35000, "☕"],
      ["Qoshiq-vilka to'plami", 175000, "🍴"],
      ["Suv idishi 1 litr", 40000, "🥤"],
      ["Tuzdon va murchdon", 25000, "🧂"],
    ],
  },
  {
    category: { slug: "kitoblar", name: "Kitob va kantselyariya", emoji: "📚" },
    blurb: "O'qish va o'rganish uchun eng kerakli narsa.",
    rows: [
      ["O'tkan kunlar (roman)", 65000, "📕"],
      ["Kecha va kunduz (roman)", 60000, "📗"],
      ["Python asoslari", 120000, "📘"],
      ["Inglizcha-o'zbekcha lug'at", 85000, "📙"],
      ["Bolalar ertaklari", 45000, "📖"],
      ["Daftar to'plami (10 dona)", 30000, "📓"],
      ["Kundalik daftar", 55000, "📔"],
      ["Ruchkalar to'plami", 20000, "🖊️"],
      ["Rangli qalamlar (24 rang)", 28000, "🖍️"],
      ["Globus", 190000, "🌍"],
    ],
  },
  {
    category: { slug: "sport", name: "Sport", emoji: "⚽" },
    blurb: "Mashg'ulot va faol dam olish uchun.",
    rows: [
      ["Futbol to'pi", 180000, "⚽"],
      ["Basketbol to'pi", 210000, "🏀"],
      ["Tennis raketkasi", 340000, "🎾"],
      ["Gantel 5 kg (juft)", 150000, "🏋️"],
      ["Shahar velosipedi", 2900000, "🚲"],
      ["Skeytbord", 480000, "🛹"],
      ["Boks qo'lqopi", 260000, "🥊"],
      ["Yoga gilamchasi", 130000, "🧘"],
      ["Stol tennisi to'plami", 110000, "🏓"],
      ["Suzish ko'zoynagi", 70000, "🥽"],
    ],
  },
  {
    category: { slug: "oyinchoqlar", name: "O'yinchoqlar", emoji: "🧸" },
    blurb: "Bolalar uchun xavfsiz va qiziqarli.",
    rows: [
      ["Yumshoq ayiqcha", 120000, "🧸"],
      ["Konstruktor (500 qism)", 230000, "🧱"],
      ["Mashinacha", 85000, "🚗"],
      ["Qo'g'irchoqlar to'plami", 95000, "🎎"],
      ["Pazl (500 bo'lak)", 60000, "🧩"],
      ["Shaxmat", 140000, "♟️"],
      ["Varrak", 40000, "🪁"],
      ["O'yinchoq robot", 310000, "🤖"],
      ["O'yin joystigi", 390000, "🎮"],
      ["Stol o'yini", 35000, "🎲"],
    ],
  },
  {
    category: { slug: "gozallik", name: "Go'zallik va parvarish", emoji: "💄" },
    blurb: "Kundalik parvarish uchun ishonchli vosita.",
    rows: [
      ["Shampun 400 ml", 48000, "🧴"],
      ["Lab bo'yog'i", 75000, "💄"],
      ["Tirnoq laki", 30000, "💅"],
      ["Sovun to'plami", 42000, "🧼"],
      ["Tish pastasi", 18000, "🦷"],
      ["Soch qaychisi", 45000, "✂️"],
      ["Ustara to'plami", 65000, "🪒"],
      ["Gul atiri 50 ml", 420000, "🌸"],
      ["Quyoshdan himoya kremi", 95000, "☀️"],
      ["Tomchi namlovchi serum", 135000, "💧"],
    ],
  },
  {
    category: { slug: "oziq-ovqat", name: "Oziq-ovqat", emoji: "🍎" },
    blurb: "Yangi va tabiiy, dasturxoningiz uchun.",
    rows: [
      ["Olma 1 kg", 18000, "🍎"],
      ["Banan 1 kg", 24000, "🍌"],
      ["Uzum 1 kg", 30000, "🍇"],
      ["Tog' asali 500 g", 110000, "🍯"],
      ["Bug'doy noni", 5000, "🍞"],
      ["Ko'k choy 250 g", 28000, "🍃"],
      ["Sutli shokolad", 22000, "🍫"],
      ["Guruch 5 kg", 95000, "🍚"],
      ["Yeryong'oq 500 g", 70000, "🥜"],
      ["Qovun", 35000, "🍈"],
    ],
  },
  {
    category: { slug: "asboblar", name: "Asboblar", emoji: "🧰" },
    blurb: "Uy va ustaxona ishlari uchun mustahkam asbob.",
    rows: [
      ["Asboblar qutisi", 350000, "🧰"],
      ["Bolg'a", 45000, "🔨"],
      ["Kalitlar to'plami", 160000, "🔧"],
      ["Bolt-gayka to'plami", 30000, "🔩"],
      ["O'lchov lineykasi", 20000, "📏"],
      ["Qo'l fonari", 55000, "🔦"],
      ["Osma qulf", 40000, "🔒"],
      ["Kuchli magnit", 25000, "🧲"],
      ["Bo'yoq cho'tkasi", 15000, "🖌️"],
      ["O't o'chirgich", 210000, "🧯"],
    ],
  },
];

export const categories: Category[] = catalog.map((c, i) => ({ ...c.category, tile: i + 1 }));

export const products: Product[] = catalog.flatMap((c, ci) =>
  c.rows.map(([name, price, emoji], ri) => {
    const n = ci * 10 + ri + 1;
    return {
      id: String(n),
      name,
      price,
      emoji,
      category: { ...c.category, tile: ci + 1 },
      rating: 4 + ((n * 7) % 10) / 10,
      description: `${name} — ${c.blurb}`,
    };
  }),
);

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/** 1250000 -> "1 250 000 so'm" (qo'lda formatlanadi, server va brauzerda bir xil chiqishi uchun) */
export function formatPrice(sum: number): string {
  return `${String(Math.round(sum)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`;
}

export type CartLine = { id: string; qty: number };

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + (getProduct(l.id)?.price ?? 0) * l.qty, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}
