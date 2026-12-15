import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAVORS, type SpriteKind, type SpriteProps } from "../data/flavors";
import Cup from "./art/Cup";
import { Sprite } from "./art/Sprites";
import { useReveal } from "./Menu";

gsap.registerPlugin(ScrollTrigger);

interface Note {
  k: SpriteKind;
  p?: SpriteProps;
  name: string;
  note: string;
}

// Tasting-note copy only — no sourcing, certification or health claims.
const NOTES: Note[][] = [
  [
    { k: "dust", p: { c: "#8EA85D" }, name: "Matcha powder", note: "Finely ground green tea. Grassy, a little sweet, savoury at the finish." },
    { k: "leaf", p: { a: "#2c5a34", b: "#9bbd6a" }, name: "Tea leaf", note: "The idea behind the powder — bright, vegetal and fresh." },
    { k: "splash", p: { c1: "#FBF9EC", c2: "#D4DDB4" }, name: "Milk", note: "Cold and silky, rounding off the green edges." },
    { k: "ice", name: "Ice", note: "Clear and crisp, so every sip stays cool." },
  ],
  [
    { k: "bean", name: "Coffee beans", note: "Toasted, cocoa-like and a little smoky." },
    { k: "cube", p: { c: "caramel" }, name: "Caramel cubes", note: "Buttery burnt-sugar sweetness that melts into the cup." },
    { k: "splash", p: { c1: "#FFF6E3", c2: "#E8C691" }, name: "Cream", note: "A soft cloud on top, slow to sink." },
    { k: "ribbon", p: { c1: "#F3B15E", c2: "#A5601E" }, name: "Caramel ribbon", note: "The glossy finish that runs down the cream." },
  ],
  [
    { k: "strawberry", name: "Strawberries", note: "Juicy and tart, crushed until the cup turns pink." },
    { k: "leaf", p: { a: "#2f7a3c", b: "#8fd06a" }, name: "Green leaves", note: "A fresh, leafy contrast to all that pink." },
    { k: "splash", p: { c1: "#FFF4F6", c2: "#F8B2C5" }, name: "Pink cream", note: "Whipped and sweet, with a berry blush." },
    { k: "drop", p: { c1: "#FFC7D5", c2: "#E94871" }, name: "Strawberry syrup", note: "Bright, glossy and deeply fruity." },
  ],
  [
    { k: "mango", name: "Mango", note: "Ripe, honeyed and sunny." },
    { k: "passion", name: "Passion fruit", note: "Sharp and aromatic, with crunchy seeds." },
    { k: "longleaf", p: { a: "#1f7a3f", b: "#86d36a" }, name: "Tropical leaves", note: "Palm-shade green around the edges of the glass." },
    { k: "drop", p: { c1: "#FFE98A", c2: "#F29A14" }, name: "Golden juice", note: "Poured over ice until it glows." },
  ],
  [
    { k: "blueberry", name: "Blueberries", note: "Jammy and deep, with a dusky bloom." },
    { k: "lavender", name: "Lavender", note: "A quiet floral note — just a whisper." },
    { k: "petal", p: { c1: "#F4ECFF", c2: "#B79AE5" }, name: "Petals", note: "Soft colour and a little perfume." },
    { k: "splash", p: { c1: "#D5C2F5", c2: "#7A59C0" }, name: "Purple liquid", note: "Shaken until the glass turns dusk." },
  ],
  [
    { k: "cube", p: { c: "choc" }, name: "Chocolate chunks", note: "Bittersweet and snappy, melting slowly." },
    { k: "dust", p: { c: "#6B432C" }, name: "Cocoa", note: "Dry, dark and a little earthy." },
    { k: "bean", name: "Coffee beans", note: "Deep roast that anchors the sweetness." },
    { k: "ribbon", p: { c1: "#7a4a2d", c2: "#2a150b" }, name: "Molten chocolate", note: "A slow, glossy pour to finish." },
  ],
];

const SPOTS = [
  { x: 4, y: 14, s: 24, speed: 0.9 },
  { x: 74, y: 6, s: 19, speed: 1.3 },
  { x: 80, y: 64, s: 25, speed: 0.7 },
  { x: 6, y: 66, s: 21, speed: 1.1 },
];

function Chapter({ i }: { i: number }) {
  const f = FLAVORS[i];
  const notes = NOTES[i];
  const flip = i % 2 === 1;
  const textRef = useReveal<HTMLDivElement>();
  return (
    <article data-chapter className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-12 md:py-28">
      <div className={`relative mx-auto aspect-square w-full max-w-[560px] ${flip ? "md:order-2" : ""}`}>
        <div
          data-blob
          className="absolute inset-[6%] rounded-full"
          style={{ background: `radial-gradient(circle at 40% 35%, ${f.mid}, ${f.dark} 72%)`, boxShadow: `0 40px 120px -30px ${f.dark}` }}
        />
        <div className="font-display absolute inset-x-0 top-[30%] text-center text-[19vw] leading-none opacity-90 md:text-[8vw]" style={{ color: f.type }} aria-hidden="true">
          {f.word}
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <div data-cupe className="h-[66%]" style={{ aspectRatio: "400 / 780" }}>
            <Cup f={i} className="h-full w-full drop-shadow-[0_24px_28px_rgba(0,0,0,.35)]" />
          </div>
        </div>
        {notes.map((n, k) => (
          <div
            key={n.name}
            data-speed={SPOTS[k].speed}
            className="pointer-events-none absolute"
            style={{ left: `${SPOTS[k].x}%`, top: `${SPOTS[k].y}%`, width: `${SPOTS[k].s}%`, aspectRatio: "1" }}
          >
            <Sprite k={n.k} p={n.p} className="h-full w-full" style={{ transform: `rotate(${k * 47 - 40}deg)`, filter: "drop-shadow(0 14px 16px rgba(0,0,0,.25))" }} />
          </div>
        ))}
      </div>

      <div ref={textRef} className="reveal">
        <p className="text-[12px] font-bold uppercase tracking-[0.3em]" style={{ color: f.mid }}>
          Chapter {f.num} · {f.name}
        </p>
        <h3 className="font-serif-i mt-3 text-[44px] leading-[0.95] md:text-[68px]">{f.tagline}</h3>
        <ul className="mt-8 space-y-5">
          {notes.map((n) => (
            <li key={n.name} className="flex items-start gap-4 border-t border-white/15 pt-5">
              <div className="h-12 w-12 shrink-0">
                <Sprite k={n.k} p={n.p} className="h-full w-full" />
              </div>
              <div>
                <h4 className="text-[17px] font-bold">{n.name}</h4>
                <p className="mt-0.5 text-[15px] leading-relaxed opacity-70">{n.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Editorial() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((ch) => {
        const st = { trigger: ch, start: "top bottom", end: "bottom top", scrub: 0.6 };
        ch.querySelectorAll<HTMLElement>("[data-speed]").forEach((n) => {
          const sp = parseFloat(n.dataset.speed || "1");
          gsap.fromTo(n, { yPercent: 40 * sp, rotation: -12 * sp }, { yPercent: -40 * sp, rotation: 12 * sp, ease: "none", scrollTrigger: st });
        });
        gsap.fromTo(ch.querySelector("[data-blob]"), { scale: 0.82 }, { scale: 1.03, ease: "none", scrollTrigger: st });
        gsap.fromTo(ch.querySelector("[data-cupe]"), { y: 60, rotation: -3 }, { y: -40, rotation: 3, ease: "none", scrollTrigger: st });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const words = ["MATCHA", "CARAMEL", "STRAWBERRY", "MANGO", "BERRY", "MOCHA"];
  return (
    <section ref={root} id="ingredients" className="relative bg-[#150d09] text-[#fbf5ec]">
      <div className="mx-auto max-w-[1280px] px-5 pt-24 md:px-12 md:pt-36">
        <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.3em] opacity-55">Ingredient editorial</p>
        <h2 className="font-display text-[22vw] uppercase leading-[0.85] md:text-[11vw]">What's inside <span className="font-serif-i normal-case text-[#E3EBCB]">each world</span></h2>
        <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed opacity-70">
          Six universes, built from a handful of ingredients each. These are tasting notes — how we imagine each flavour — not product claims.
        </p>
      </div>
      <div className="mt-16 overflow-hidden border-y border-white/10 py-5" aria-hidden="true">
        <div className="marquee font-display text-[44px] uppercase tracking-wide opacity-30">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="px-6">
              {w} <span className="text-[#BC8246]">✦</span>
            </span>
          ))}
        </div>
      </div>
      {FLAVORS.map((_, i) => (
        <Chapter key={i} i={i} />
      ))}
    </section>
  );
}
