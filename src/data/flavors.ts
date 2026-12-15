// Central source of truth for the six flavour universes:
// palettes, copy, ingredient layers, cup specs and animation settings.

export type SpriteKind =
  | "leaf"
  | "longleaf"
  | "dust"
  | "splash"
  | "ribbon"
  | "ice"
  | "bean"
  | "cube"
  | "strawberry"
  | "mango"
  | "passion"
  | "blueberry"
  | "lavender"
  | "petal"
  | "drop"
  | "orb";

export type SpriteProps = Record<string, string | number | boolean>;

export interface Ingredient {
  k: SpriteKind;
  p?: SpriteProps;
  layer: "back" | "mid" | "front";
  /** left / top in % of the stage */
  x: number;
  y: number;
  /** size in vmin */
  s: number;
  /** static rotation in degrees */
  r: number;
  /** depth multiplier: drives parallax, float amplitude and travel distance */
  d: number;
  blur?: number;
  /** hide on small screens (reduced particle count) */
  desktopOnly?: boolean;
}

export interface GarnishItem {
  k: SpriteKind;
  p?: SpriteProps;
  x: number;
  y: number;
  s: number;
  r: number;
}

export interface CupSpec {
  liquid: [number, string][];
  /** secondary swirl colour inside the glass */
  swirl: string;
  cream: [string, string, string];
  drizzle: string;
  straw: [string, string];
  sleeve: string;
  sleeveInk: string;
  ice: boolean;
  inside: GarnishItem[];
  garnish: GarnishItem[];
}

export interface Flavor {
  id: string;
  num: string;
  name: string;
  word: string;
  tagline: string;
  desc: string;
  notes: string[];
  dark: string;
  mid: string;
  light: string;
  ink: string;
  type: string;
  ctaBg: string;
  ctaFg: string;
  /** typography size in vw (capped by vh in the stage) */
  typeSize: number;
  menuId: string;
  cup: CupSpec;
  ingredients: Ingredient[];
}

const ing = (
  k: SpriteKind,
  layer: Ingredient["layer"],
  x: number,
  y: number,
  s: number,
  r: number,
  d: number,
  extra: Partial<Ingredient> & { p?: SpriteProps } = {}
): Ingredient => ({ k, layer, x, y, s, r, d, ...extra });

const TEA = { a: "#2c5a34", b: "#9bbd6a" };
const TEA2 = { a: "#3f7040", b: "#c5dd8f" };

export const FLAVORS: Flavor[] = [
  {
    id: "matcha",
    num: "01",
    name: "Matcha Ritual",
    word: "MATCHA",
    tagline: "Slow green, cold milk, bright ice.",
    desc: "Whisked tea over silky milk and clear ice — grassy, soft and a little sweet.",
    notes: ["Grassy", "Creamy", "Cooling"],
    dark: "#294D32",
    mid: "#8EA85D",
    light: "#E3EBCB",
    ink: "#F2F6E1",
    type: "#E3EBCB",
    ctaBg: "#E3EBCB",
    ctaFg: "#1B3822",
    typeSize: 30,
    menuId: "matcha-ritual",
    cup: {
      liquid: [
        [0, "#b9d27c"],
        [0.3, "#7fa252"],
        [0.62, "#c9d9a4"],
        [1, "#f6f3e0"],
      ],
      swirl: "#f7f5e6",
      cream: ["#f1f6dc", "#cfe0a4", "#a5c070"],
      drizzle: "#5d8a3e",
      straw: ["#f4f1de", "#5f8c3f"],
      sleeve: "#E3EBCB",
      sleeveInk: "#294D32",
      ice: true,
      inside: [],
      garnish: [
        { k: "leaf", p: TEA2, x: 150, y: 96, s: 90, r: -48 },
        { k: "leaf", p: TEA, x: 262, y: 100, s: 84, r: 40 },
        { k: "dust", p: { c: "#8EA85D" }, x: 206, y: 112, s: 120, r: 0 },
      ],
    },
    ingredients: [
      ing("leaf", "back", 13, 24, 17, -32, 0.4, { p: TEA2 }),
      ing("leaf", "back", 86, 28, 15, 42, 0.5, { p: TEA }),
      ing("dust", "back", 22, 62, 28, 0, 0.3, { p: { c: "#B5CD84" } }),
      ing("splash", "back", 80, 62, 22, 8, 0.5, { p: { c1: "#FBF9EC", c2: "#D4DDB4" } }),
      ing("ice", "mid", 30, 28, 11, 14, 0.9),
      ing("ice", "mid", 72, 52, 10, -22, 0.8),
      ing("leaf", "mid", 27, 70, 13, 118, 0.95, { p: TEA, desktopOnly: true }),
      ing("dust", "mid", 70, 20, 15, 0, 0.9, { p: { c: "#8EA85D" }, desktopOnly: true }),
      ing("leaf", "front", 4, 48, 28, -62, 1.5, { p: TEA, blur: 3 }),
      ing("leaf", "front", 96, 74, 24, 142, 1.4, { p: TEA2, blur: 4 }),
      ing("ice", "front", 92, 18, 13, 28, 1.3, { blur: 2, desktopOnly: true }),
      ing("orb", "front", 14, 82, 16, 0, 1.2, { p: { c: "#E3EBCB" }, blur: 2, desktopOnly: true }),
    ],
  },
  {
    id: "caramel",
    num: "02",
    name: "Caramel Cloud",
    word: "CARAMEL",
    tagline: "Dark roast under a sweet cloud.",
    desc: "Slow-chilled coffee, buttery caramel and a drift of cream, finished with ribbons.",
    notes: ["Roasty", "Buttery", "Velvety"],
    dark: "#57321D",
    mid: "#BC8246",
    light: "#EED4AD",
    ink: "#FFF3E0",
    type: "#EED4AD",
    ctaBg: "#EED4AD",
    ctaFg: "#3E2312",
    typeSize: 25,
    menuId: "caramel-cloud",
    cup: {
      liquid: [
        [0, "#f0cf9e"],
        [0.28, "#c98c46"],
        [0.6, "#7a4524"],
        [1, "#3b2012"],
      ],
      swirl: "#f6e3c4",
      cream: ["#fff6e6", "#f2d9b0", "#d9a965"],
      drizzle: "#b5681f",
      straw: ["#f7e6c8", "#a8672a"],
      sleeve: "#EED4AD",
      sleeveInk: "#57321D",
      ice: true,
      inside: [],
      garnish: [
        { k: "bean", x: 150, y: 90, s: 56, r: -30 },
        { k: "cube", p: { c: "caramel" }, x: 268, y: 92, s: 66, r: 8 },
        { k: "bean", x: 210, y: 128, s: 46, r: 62 },
      ],
    },
    ingredients: [
      ing("bean", "back", 14, 28, 13, -35, 0.4),
      ing("bean", "back", 87, 34, 11, 50, 0.5),
      ing("splash", "back", 20, 64, 22, -6, 0.35, { p: { c1: "#FFF6E3", c2: "#E8C691" } }),
      ing("ribbon", "back", 80, 60, 24, 10, 0.5, { p: { c1: "#F3B15E", c2: "#A5601E" } }),
      ing("cube", "mid", 29, 30, 12, 12, 0.9, { p: { c: "caramel" } }),
      ing("bean", "mid", 72, 20, 9, 80, 0.8),
      ing("cube", "mid", 71, 56, 10, -14, 0.9, { p: { c: "caramel" }, desktopOnly: true }),
      ing("bean", "mid", 28, 72, 10, 130, 0.9, { desktopOnly: true }),
      ing("bean", "front", 5, 50, 22, -20, 1.5, { blur: 3 }),
      ing("cube", "front", 95, 70, 19, 18, 1.4, { p: { c: "caramel" }, blur: 3 }),
      ing("ribbon", "front", 90, 14, 20, -30, 1.2, { p: { c1: "#F7C57D", c2: "#B8701F" }, blur: 2, desktopOnly: true }),
      ing("orb", "front", 12, 84, 15, 0, 1.2, { p: { c: "#EED4AD" }, blur: 2, desktopOnly: true }),
    ],
  },
  {
    id: "strawberry",
    num: "03",
    name: "Strawberry Crush",
    word: "STRAWBERRY",
    tagline: "Crushed, whipped, unapologetically pink.",
    desc: "Muddled strawberries and a cloud of pink cream — sweet-tart and loud in the best way.",
    notes: ["Juicy", "Tart", "Whipped"],
    dark: "#B72C50",
    mid: "#F19CB3",
    light: "#FFE3E9",
    ink: "#FFFFFF",
    type: "#FFE3E9",
    ctaBg: "#FFE3E9",
    ctaFg: "#8E1D3B",
    typeSize: 17.5,
    menuId: "strawberry-crush",
    cup: {
      liquid: [
        [0, "#ffd0dc"],
        [0.3, "#f67f9f"],
        [0.65, "#d7345d"],
        [1, "#9c1740"],
      ],
      swirl: "#ffe9ee",
      cream: ["#fff2f5", "#ffc9d6", "#f48aa8"],
      drizzle: "#d9335d",
      straw: ["#fff0f3", "#e2476d"],
      sleeve: "#FFE3E9",
      sleeveInk: "#A5214A",
      ice: true,
      inside: [],
      garnish: [
        { k: "strawberry", x: 206, y: 84, s: 124, r: -8 },
        { k: "leaf", p: { a: "#2f7a3c", b: "#8fd06a" }, x: 120, y: 118, s: 52, r: -70 },
      ],
    },
    ingredients: [
      ing("strawberry", "back", 13, 27, 15, -24, 0.4),
      ing("leaf", "back", 86, 25, 12, 40, 0.5, { p: { a: "#2f7a3c", b: "#8fd06a" } }),
      ing("splash", "back", 21, 62, 24, -8, 0.35, { p: { c1: "#FFF4F6", c2: "#F8B2C5" } }),
      ing("splash", "back", 81, 63, 22, 12, 0.5, { p: { c1: "#FFD9E3", c2: "#EE7D9D" } }),
      ing("strawberry", "mid", 29, 30, 11, 18, 0.9),
      ing("strawberry", "mid", 73, 54, 10, -30, 0.85),
      ing("leaf", "mid", 27, 70, 11, 100, 0.9, { p: { a: "#2f7a3c", b: "#8fd06a" }, desktopOnly: true }),
      ing("drop", "mid", 70, 18, 7, 12, 0.8, { p: { c1: "#FFC7D5", c2: "#E94871" }, desktopOnly: true }),
      ing("strawberry", "front", 4, 52, 24, -38, 1.5, { blur: 3 }),
      ing("splash", "front", 96, 74, 24, 160, 1.4, { p: { c1: "#FFF4F6", c2: "#F59DB6" }, blur: 4 }),
      ing("leaf", "front", 92, 16, 15, 70, 1.3, { p: { a: "#2f7a3c", b: "#8fd06a" }, blur: 2, desktopOnly: true }),
      ing("orb", "front", 12, 84, 15, 0, 1.2, { p: { c: "#FFE3E9" }, blur: 2, desktopOnly: true }),
    ],
  },
  {
    id: "mango",
    num: "04",
    name: "Tropical Escape",
    word: "MANGO",
    tagline: "Golden juice, passion fruit, palm shade.",
    desc: "Ripe mango and passion fruit poured over ice — sunny, sharp and dripping with gold.",
    notes: ["Sunny", "Sharp", "Juicy"],
    dark: "#E98B13",
    mid: "#FFC443",
    light: "#FFF0AF",
    ink: "#3A1E02",
    type: "#FFF0AF",
    ctaBg: "#3A1E02",
    ctaFg: "#FFE9A0",
    typeSize: 34,
    menuId: "tropical-escape",
    cup: {
      liquid: [
        [0, "#fff0a8"],
        [0.3, "#ffc83f"],
        [0.66, "#f39a14"],
        [1, "#e0700a"],
      ],
      swirl: "#fff6c4",
      cream: ["#fffbe0", "#ffe58a", "#ffc43f"],
      drizzle: "#f0870f",
      straw: ["#fff4c4", "#2f9a58"],
      sleeve: "#FFF0AF",
      sleeveInk: "#A8570A",
      ice: true,
      inside: [],
      garnish: [
        { k: "passion", x: 160, y: 96, s: 104, r: -12 },
        { k: "longleaf", p: { a: "#1f7a3f", b: "#86d36a" }, x: 276, y: 92, s: 104, r: 8 },
        { k: "mango", x: 232, y: 112, s: 70, r: 20 },
      ],
    },
    ingredients: [
      ing("longleaf", "back", 11, 24, 24, -10, 0.4, { p: { a: "#1f7a3f", b: "#86d36a" } }),
      ing("longleaf", "back", 89, 26, 22, 80, 0.5, { p: { a: "#2b8a43", b: "#a5e07a" } }),
      ing("mango", "back", 21, 63, 16, -24, 0.35),
      ing("splash", "back", 81, 64, 22, 8, 0.5, { p: { c1: "#FFE27A", c2: "#F29A14" } }),
      ing("passion", "mid", 29, 31, 12, 24, 0.9),
      ing("mango", "mid", 73, 52, 12, 30, 0.85),
      ing("drop", "mid", 27, 72, 7, -10, 0.9, { p: { c1: "#FFE98A", c2: "#F29A14" }, desktopOnly: true }),
      ing("ice", "mid", 70, 20, 10, 16, 0.8, { desktopOnly: true }),
      ing("longleaf", "front", 3, 55, 30, 20, 1.5, { p: { a: "#1f7a3f", b: "#86d36a" }, blur: 3 }),
      ing("passion", "front", 96, 74, 22, 40, 1.4, { blur: 3 }),
      ing("mango", "front", 93, 15, 15, -50, 1.3, { blur: 2, desktopOnly: true }),
      ing("orb", "front", 12, 84, 16, 0, 1.2, { p: { c: "#FFF0AF" }, blur: 2, desktopOnly: true }),
    ],
  },
  {
    id: "berry",
    num: "05",
    name: "Berry Dream",
    word: "BERRY",
    tagline: "Lavender hush, blueberry glow.",
    desc: "Blueberry and a whisper of lavender, shaken until the glass turns dusk-purple.",
    notes: ["Floral", "Jammy", "Dreamy"],
    dark: "#514079",
    mid: "#A28ACB",
    light: "#E5D9FA",
    ink: "#F4EEFF",
    type: "#E5D9FA",
    ctaBg: "#E5D9FA",
    ctaFg: "#35285A",
    typeSize: 34,
    menuId: "berry-dream",
    cup: {
      liquid: [
        [0, "#e9defb"],
        [0.3, "#b396e0"],
        [0.65, "#6a4fa8"],
        [1, "#3c2a73"],
      ],
      swirl: "#f1eaff",
      cream: ["#f8f3ff", "#dccaf6", "#b79ae3"],
      drizzle: "#6c4cb3",
      straw: ["#f1eaff", "#7656bd"],
      sleeve: "#E5D9FA",
      sleeveInk: "#443378",
      ice: true,
      inside: [],
      garnish: [
        { k: "blueberry", x: 160, y: 104, s: 56, r: 0 },
        { k: "blueberry", x: 214, y: 90, s: 62, r: 20 },
        { k: "blueberry", x: 262, y: 112, s: 50, r: -10 },
        { k: "lavender", x: 286, y: 70, s: 96, r: 24 },
      ],
    },
    ingredients: [
      ing("lavender", "back", 13, 26, 18, -20, 0.4),
      ing("petal", "back", 86, 26, 12, 40, 0.5, { p: { c1: "#F4ECFF", c2: "#B79AE5" } }),
      ing("splash", "back", 21, 64, 23, -6, 0.35, { p: { c1: "#D5C2F5", c2: "#7A59C0" } }),
      ing("blueberry", "back", 82, 62, 13, 0, 0.5),
      ing("blueberry", "mid", 29, 31, 10, 0, 0.9),
      ing("ice", "mid", 72, 52, 10, -18, 0.8),
      ing("petal", "mid", 27, 71, 10, 110, 0.9, { p: { c1: "#F4ECFF", c2: "#A88BDB" }, desktopOnly: true }),
      ing("blueberry", "mid", 70, 20, 8, 0, 0.9, { desktopOnly: true }),
      ing("lavender", "front", 4, 55, 26, 30, 1.5, { blur: 3 }),
      ing("blueberry", "front", 96, 74, 20, 0, 1.4, { blur: 3 }),
      ing("petal", "front", 92, 15, 15, -30, 1.3, { p: { c1: "#F4ECFF", c2: "#9A7AD6" }, blur: 2, desktopOnly: true }),
      ing("orb", "front", 12, 84, 16, 0, 1.2, { p: { c: "#E5D9FA" }, blur: 2, desktopOnly: true }),
    ],
  },
  {
    id: "mocha",
    num: "06",
    name: "Midnight Mocha",
    word: "MOCHA",
    tagline: "Cocoa after dark.",
    desc: "Dark chocolate, deep coffee and a pour of molten cocoa — bittersweet and late-night.",
    notes: ["Bittersweet", "Deep", "Molten"],
    dark: "#251710",
    mid: "#62402D",
    light: "#B08B70",
    ink: "#F3E4D4",
    type: "#B08B70",
    ctaBg: "#B08B70",
    ctaFg: "#1B0F09",
    typeSize: 34,
    menuId: "midnight-mocha",
    cup: {
      liquid: [
        [0, "#b8896a"],
        [0.28, "#7a4a30"],
        [0.62, "#3d2216"],
        [1, "#1a0e08"],
      ],
      swirl: "#d7b293",
      cream: ["#f3e0cc", "#c9a283", "#8a5f44"],
      drizzle: "#2a150b",
      straw: ["#e9d2bc", "#3a2013"],
      sleeve: "#B08B70",
      sleeveInk: "#1E110A",
      ice: true,
      inside: [],
      garnish: [
        { k: "cube", p: { c: "choc" }, x: 168, y: 92, s: 80, r: -14 },
        { k: "bean", x: 262, y: 98, s: 56, r: 40 },
        { k: "dust", p: { c: "#3a2013" }, x: 214, y: 118, s: 110, r: 0 },
      ],
    },
    ingredients: [
      ing("cube", "back", 14, 27, 15, -20, 0.4, { p: { c: "choc" } }),
      ing("bean", "back", 86, 30, 12, 48, 0.5),
      ing("dust", "back", 21, 63, 26, 0, 0.3, { p: { c: "#6B432C" } }),
      ing("splash", "back", 81, 63, 22, 6, 0.5, { p: { c1: "#6a3d24", c2: "#2a150b" } }),
      ing("cube", "mid", 29, 30, 11, 16, 0.9, { p: { c: "choc" } }),
      ing("bean", "mid", 72, 54, 10, -40, 0.85),
      ing("ribbon", "mid", 27, 72, 15, 20, 0.9, { p: { c1: "#7a4a2d", c2: "#2a150b" }, desktopOnly: true }),
      ing("bean", "mid", 70, 20, 8, 100, 0.9, { desktopOnly: true }),
      ing("cube", "front", 4, 50, 26, -30, 1.5, { p: { c: "choc" }, blur: 3 }),
      ing("bean", "front", 96, 74, 22, 70, 1.4, { blur: 3 }),
      ing("dust", "front", 92, 16, 20, 0, 1.3, { p: { c: "#8a5a3a" }, blur: 3, desktopOnly: true }),
      ing("orb", "front", 12, 84, 16, 0, 1.2, { p: { c: "#B08B70" }, blur: 2, desktopOnly: true }),
    ],
  },
];

/** Animation tuning shared by the hero timeline. */
export const ANIM = {
  bgDuration: 1.15,
  bgEase: "power4.inOut",
  cupOut: 0.8,
  cupIn: 1.25,
  cupInDelay: 0.32,
  cupEaseOut: "power3.in",
  cupEaseIn: "expo.out",
  letterStagger: 0.045,
  ingOut: 0.8,
  ingIn: 1.3,
  ingInDelay: 0.3,
  commitAt: 0.34,
  dragThreshold: 70,
  dragVelocity: 600,
  parallaxLerp: 0.07,
  tagline: "Every Sip, A Different World.",
} as const;

export const pad = (n: number) => String(n).padStart(2, "0");
