// Demo menu, options and pricing. All prices are demonstration values only.

export type Category = "coffee" | "matcha" | "frappe" | "refresher";

export interface MenuItem {
  id: string;
  name: string;
  cat: Category;
  /** index into FLAVORS — the hero theme this drink returns to */
  theme: number;
  base: number;
  blurb: string;
  milk: boolean;
}

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "matcha", label: "Matcha" },
  { id: "frappe", label: "Frappés" },
  { id: "refresher", label: "Fruit Refreshers" },
];

export const MENU: MenuItem[] = [
  { id: "caramel-cloud", name: "Caramel Cloud Latte", cat: "coffee", theme: 1, base: 6.4, blurb: "Chilled coffee, caramel, cream cloud.", milk: true },
  { id: "midnight-mocha", name: "Midnight Mocha", cat: "coffee", theme: 5, base: 6.6, blurb: "Dark chocolate, deep espresso, molten pour.", milk: true },
  { id: "velvet-cold-brew", name: "Velvet Cold Brew", cat: "coffee", theme: 1, base: 5.4, blurb: "Slow-steeped cold brew with a sweet cream top.", milk: true },
  { id: "matcha-ritual", name: "Matcha Ritual", cat: "matcha", theme: 0, base: 6.2, blurb: "Whisked tea, silky milk, bright ice.", milk: true },
  { id: "strawberry-matcha", name: "Strawberry Matcha Cloud", cat: "matcha", theme: 2, base: 6.8, blurb: "Matcha over crushed strawberry and pink cream.", milk: true },
  { id: "coconut-matcha", name: "Coconut Matcha Tonic", cat: "matcha", theme: 0, base: 6.0, blurb: "Green tea, coconut and a fizzy lift.", milk: false },
  { id: "caramel-frappe", name: "Caramel Cloud Frappé", cat: "frappe", theme: 1, base: 7.0, blurb: "Blended caramel coffee under whipped cream.", milk: true },
  { id: "mocha-frappe", name: "Midnight Mocha Frappé", cat: "frappe", theme: 5, base: 7.2, blurb: "Frozen cocoa, coffee and chocolate chunks.", milk: true },
  { id: "strawberry-frappe", name: "Strawberry Crush Frappé", cat: "frappe", theme: 2, base: 7.0, blurb: "Blended strawberries and pink cream.", milk: true },
  { id: "berry-frappe", name: "Berry Dream Frappé", cat: "frappe", theme: 4, base: 7.0, blurb: "Blueberry, lavender and a frosted swirl.", milk: true },
  { id: "tropical-escape", name: "Tropical Escape", cat: "refresher", theme: 3, base: 6.0, blurb: "Mango and passion fruit over ice.", milk: false },
  { id: "strawberry-crush", name: "Strawberry Crush", cat: "refresher", theme: 2, base: 6.0, blurb: "Muddled strawberry, bright and tart.", milk: false },
  { id: "berry-dream", name: "Berry Dream", cat: "refresher", theme: 4, base: 6.0, blurb: "Blueberry and lavender, shaken cold.", milk: false },
  { id: "mango-sparkler", name: "Mango Passion Sparkler", cat: "refresher", theme: 3, base: 6.4, blurb: "Golden juice with sparkling water.", milk: false },
];

export const SIZES = [
  { id: "S", label: "Small", oz: 12, add: 0, scale: 0.9 },
  { id: "M", label: "Medium", oz: 16, add: 0.9, scale: 1 },
  { id: "L", label: "Large", oz: 20, add: 1.7, scale: 1.08 },
] as const;
export type SizeId = (typeof SIZES)[number]["id"];

export const MILKS = [
  { id: "whole", label: "Whole milk", add: 0 },
  { id: "oat", label: "Oat", add: 0.7 },
  { id: "almond", label: "Almond", add: 0.7 },
  { id: "coconut", label: "Coconut", add: 0.7 },
  { id: "soy", label: "Soy", add: 0.6 },
];

export const ICE = [
  { id: "none", label: "No ice" },
  { id: "light", label: "Light" },
  { id: "regular", label: "Regular" },
  { id: "extra", label: "Extra" },
];

export const SWEET = [0, 25, 50, 75, 100];

export const TOPPINGS: { id: string; label: string; add: number; cats: Category[] }[] = [
  { id: "whip", label: "Whipped cream", add: 0.7, cats: ["coffee", "matcha", "frappe", "refresher"] },
  { id: "caramel", label: "Caramel drizzle", add: 0.5, cats: ["coffee", "frappe", "matcha"] },
  { id: "choc", label: "Chocolate shavings", add: 0.5, cats: ["coffee", "frappe"] },
  { id: "shot", label: "Extra espresso shot", add: 1.0, cats: ["coffee", "frappe"] },
  { id: "cold-foam", label: "Cold foam", add: 0.8, cats: ["coffee", "matcha"] },
  { id: "popping", label: "Fruit popping pearls", add: 0.8, cats: ["refresher", "matcha"] },
  { id: "fruit", label: "Fresh fruit pieces", add: 0.9, cats: ["refresher", "frappe"] },
  { id: "sparkle", label: "Sparkling water top-up", add: 0.4, cats: ["refresher"] },
];

export interface Config {
  size: SizeId;
  milk: string;
  ice: string;
  sweet: number;
  toppings: string[];
  qty: number;
}

export const defaultConfig = (size: SizeId = "M"): Config => ({
  size,
  milk: "whole",
  ice: "regular",
  sweet: 50,
  toppings: [],
  qty: 1,
});

export const unitPrice = (item: MenuItem, c: Omit<Config, "qty">) => {
  const size = SIZES.find((s) => s.id === c.size)!.add;
  const milk = item.milk ? MILKS.find((m) => m.id === c.milk)?.add ?? 0 : 0;
  const tops = c.toppings.reduce((sum, id) => sum + (TOPPINGS.find((t) => t.id === id)?.add ?? 0), 0);
  return item.base + size + milk + tops;
};

export const money = (n: number) => `$${n.toFixed(2)}`;
export const findItem = (id: string) => MENU.find((m) => m.id === id)!;
