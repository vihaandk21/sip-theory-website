import { useEffect, useRef, useState } from "react";
import { CATEGORIES, MENU, money, type Category } from "../data/menu";
import { FLAVORS } from "../data/flavors";
import { useStore } from "../store";
import Cup from "./art/Cup";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Row({ i, id }: { i: number; id: string }) {
  const { goTo, openCustomizer } = useStore();
  const ref = useReveal<HTMLLIElement>();
  const item = MENU.find((m) => m.id === id)!;
  const f = FLAVORS[item.theme];
  const catLabel = CATEGORIES.find((c) => c.id === item.cat)!.label;
  return (
    <li
      ref={ref}
      className="reveal menu-row grid grid-cols-[64px_1fr_auto] items-center gap-x-4 gap-y-3 border-t border-[#1c130d]/15 py-5 md:grid-cols-[90px_1.4fr_1fr_90px_auto] md:gap-x-8"
      style={{ "--row": f.dark, "--row-ink": f.ink, transitionDelay: `${(i % 6) * 40}ms` } as React.CSSProperties}
    >
      <div
        className="cupbox grid h-16 w-16 place-items-center overflow-hidden rounded-full md:h-[84px] md:w-[84px]"
        style={{ background: `radial-gradient(circle at 50% 30%, ${f.mid}, ${f.dark})` }}
      >
        <Cup f={item.theme} mini className="h-[84%] w-auto" label="" />
      </div>

      <button
        onClick={() => goTo(item.theme)}
        className="text-left"
        aria-label={`${item.name} — view in the ${f.name} hero universe`}
      >
        <span className="font-serif-i block text-[26px] leading-tight md:text-[34px]">{item.name}</span>
        <span className="mt-1 block text-[14px] opacity-70">{item.blurb}</span>
      </button>

      <span className="col-start-2 text-[11px] font-bold uppercase tracking-[0.2em] opacity-60 md:col-start-auto">{catLabel}</span>

      <span className="font-display col-start-3 row-start-1 text-[26px] tracking-wide md:col-start-auto md:row-start-auto md:text-[30px]">{money(item.base)}</span>

      <div className="col-span-3 flex flex-wrap items-center gap-2 md:col-span-1 md:justify-end">
        <button
          onClick={() => goTo(item.theme)}
          className="rounded-full border border-current/35 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition hover:bg-current/10"
        >
          View world ↑
        </button>
        <button
          onClick={() => openCustomizer(item)}
          className="rounded-full bg-[#1c130d] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition hover:scale-[1.04]"
          aria-label={`Customize ${item.name}`}
        >
          Customize +
        </button>
      </div>
    </li>
  );
}

export default function Menu() {
  const [cat, setCat] = useState<Category | "all">("all");
  const list = MENU.filter((m) => cat === "all" || m.cat === cat);
  const head = useReveal<HTMLDivElement>();

  return (
    <section id="menu" className="relative bg-[#fbf5ec] px-5 py-24 text-[#1c130d] md:px-12 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <div ref={head} className="reveal flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.3em] opacity-60">The Menu · 14 drinks · demo prices</p>
            <h2 className="font-display text-[22vw] uppercase leading-[0.85] md:text-[11vw]">Pick a world</h2>
          </div>
          <p className="max-w-[360px] text-[16px] leading-relaxed opacity-75">
            Choose a drink and the hero travels to its universe. Or skip ahead and customize — size, milk, ice, sweetness and toppings.
          </p>
        </div>

        <div role="tablist" aria-label="Menu categories" className="mt-12 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className="chip" data-on={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 border-b border-[#1c130d]/15" key={cat}>
          {list.map((m, i) => (
            <Row key={m.id} id={m.id} i={i} />
          ))}
        </ul>
        <p className="mt-6 text-[13px] opacity-60">Prices and checkout are demonstration only — nothing here is a real order.</p>
      </div>
    </section>
  );
}
