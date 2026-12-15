import { useEffect, useRef, useState } from "react";
import { FLAVORS } from "../data/flavors";
import { ICE, MILKS, SIZES, SWEET, TOPPINGS, defaultConfig, money, unitPrice, type Config } from "../data/menu";
import { useStore } from "../store";
import Cup from "./art/Cup";

function useDialog(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const prev = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    el.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const f = el.querySelectorAll<HTMLElement>("button, input, [href], select, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

export { useDialog };

function Group({ title, children, hint }: { title: string; children: React.ReactNode; hint?: string }) {
  return (
    <fieldset className="mb-6 border-0 p-0">
      <legend className="mb-2.5 flex w-full items-baseline justify-between text-[11px] font-bold uppercase tracking-[0.22em] opacity-65">
        <span>{title}</span>
        {hint && <span className="font-medium normal-case tracking-normal">{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export default function Customizer() {
  const { customizing: item, closeCustomizer, addToCart, heroSize, setBagOpen } = useStore();
  if (!item) return null;
  return <Inner key={item.id} item={item} close={closeCustomizer} add={addToCart} size={heroSize} openBag={() => setBagOpen(true)} />;
}

function Inner({
  item,
  close,
  add,
  size,
  openBag,
}: {
  item: NonNullable<ReturnType<typeof useStore>["customizing"]>;
  close: () => void;
  add: ReturnType<typeof useStore>["addToCart"];
  size: Config["size"];
  openBag: () => void;
}) {
  const f = FLAVORS[item.theme];
  const [cfg, setCfg] = useState<Config>(() => defaultConfig(size));
  const ref = useDialog(close);
  const set = <K extends keyof Config>(k: K, v: Config[K]) => setCfg((c) => ({ ...c, [k]: v }));
  const tops = TOPPINGS.filter((t) => t.cats.includes(item.cat));
  const unit = unitPrice(item, cfg);
  const scale = SIZES.find((s) => s.id === cfg.size)!.scale;

  return (
    <div className="fade-in fixed inset-0 z-[90] flex items-end justify-center bg-black/60 backdrop-blur-sm md:items-center md:p-8" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`Customize ${item.name}`}
        className="pop-in grid max-h-[94svh] w-full max-w-[1020px] overflow-hidden rounded-t-[32px] bg-[#fbf5ec] text-[#1c130d] outline-none md:max-h-[90svh] md:grid-cols-[0.85fr_1fr] md:rounded-[36px]"
      >
        {/* themed stage */}
        <div
          className="relative hidden overflow-hidden md:block"
          style={{ background: `radial-gradient(ellipse at 50% 42%, color-mix(in srgb, ${f.mid} 80%, ${f.dark}), ${f.dark} 80%)`, color: f.ink }}
        >
          <div className="absolute left-7 top-7 text-[11px] font-bold uppercase tracking-[0.24em] opacity-80">{f.name} · No. {f.num}</div>
          <div className="font-display pointer-events-none absolute inset-x-0 top-[26%] text-center text-[19vw] leading-none opacity-90 md:text-[11vw]" style={{ color: f.type }} aria-hidden="true">
            {f.word}
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="h-[68%] transition-transform duration-500" style={{ transform: `scale(${scale})`, aspectRatio: "400 / 780" }}>
              <Cup f={item.theme} className="h-full w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.3)]" />
            </div>
          </div>
        </div>

        {/* options */}
        <div className="flex min-h-0 flex-col">
          <div className="flex items-start justify-between gap-4 px-6 pt-6 md:px-9 md:pt-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] opacity-55">Customize · demo</p>
              <h2 className="font-serif-i text-[34px] leading-none md:text-[44px]">{item.name}</h2>
              <p className="mt-2 text-[14px] opacity-70">{item.blurb}</p>
            </div>
            <button onClick={close} aria-label="Close customizer" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/20 text-xl leading-none transition hover:bg-black/5">
              ×
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-4 pt-6 md:px-9">
            <Group title="Size">
              {SIZES.map((s) => (
                <button key={s.id} className="chip" data-on={cfg.size === s.id} aria-pressed={cfg.size === s.id} onClick={() => set("size", s.id)}>
                  {s.label} · {s.oz}oz {s.add ? `(+${money(s.add)})` : ""}
                </button>
              ))}
            </Group>

            {item.milk ? (
              <Group title="Milk">
                {MILKS.map((m) => (
                  <button key={m.id} className="chip" data-on={cfg.milk === m.id} aria-pressed={cfg.milk === m.id} onClick={() => set("milk", m.id)}>
                    {m.label} {m.add ? `+${money(m.add)}` : ""}
                  </button>
                ))}
              </Group>
            ) : (
              <p className="mb-6 rounded-2xl bg-black/[.04] px-4 py-3 text-[13px] opacity-80">This drink is built on a fruit or tea base, so there are no milk options to choose.</p>
            )}

            <Group title="Ice">
              {ICE.map((m) => (
                <button key={m.id} className="chip" data-on={cfg.ice === m.id} aria-pressed={cfg.ice === m.id} onClick={() => set("ice", m.id)}>
                  {m.label}
                </button>
              ))}
            </Group>

            <Group title="Sweetness" hint={`${cfg.sweet}%`}>
              {SWEET.map((s) => (
                <button key={s} className="chip" data-on={cfg.sweet === s} aria-pressed={cfg.sweet === s} onClick={() => set("sweet", s)}>
                  {s}%
                </button>
              ))}
            </Group>

            <Group title="Toppings" hint="Pick any">
              {tops.map((t) => {
                const on = cfg.toppings.includes(t.id);
                return (
                  <button
                    key={t.id}
                    className="chip"
                    data-on={on}
                    aria-pressed={on}
                    onClick={() => set("toppings", on ? cfg.toppings.filter((x) => x !== t.id) : [...cfg.toppings, t.id])}
                  >
                    {on ? "✓ " : "+ "}
                    {t.label} {money(t.add)}
                  </button>
                );
              })}
            </Group>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-[#fbf5ec] px-6 py-4 md:px-9 md:py-5">
            <div className="flex items-center rounded-full border border-black/20" role="group" aria-label="Quantity">
              <button className="h-11 w-11 text-xl" aria-label="Decrease quantity" onClick={() => set("qty", Math.max(1, cfg.qty - 1))}>
                −
              </button>
              <span className="w-8 text-center font-bold" aria-live="polite">
                {cfg.qty}
              </span>
              <button className="h-11 w-11 text-xl" aria-label="Increase quantity" onClick={() => set("qty", Math.min(20, cfg.qty + 1))}>
                +
              </button>
            </div>
            <button
              className="flex h-12 flex-1 items-center justify-between gap-6 rounded-full px-7 text-[13px] font-bold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.02] md:flex-none"
              style={{ background: f.dark, color: f.ink }}
              onClick={() => {
                add(item, cfg);
                close();
                openBag();
              }}
            >
              <span>Add to bag</span>
              <span className="font-display text-[20px] tracking-wide">{money(unit * cfg.qty)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
