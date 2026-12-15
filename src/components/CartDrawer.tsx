import { useState } from "react";
import { FLAVORS } from "../data/flavors";
import { ICE, MILKS, SIZES, TOPPINGS, findItem, money, unitPrice } from "../data/menu";
import { useStore } from "../store";
import Cup from "./art/Cup";
import { useDialog } from "./Customizer";
import { scrollToId } from "./Nav";

export default function CartDrawer() {
  const { bagOpen } = useStore();
  return bagOpen ? <Drawer /> : null;
}

function Drawer() {
  const { cart, cartDispatch, subtotal, count, setBagOpen } = useStore();
  const close = () => setBagOpen(false);
  const ref = useDialog(close);
  const [step, setStep] = useState<"bag" | "done">("bag");
  const [ref_] = useState(() => "ST-" + Math.random().toString(36).slice(2, 7).toUpperCase());

  return (
    <div className="fade-in fixed inset-0 z-[95] bg-black/55 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <aside
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="slide-in absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-[#fbf5ec] text-[#1c130d] shadow-2xl outline-none md:rounded-l-[32px]"
      >
        <div className="flex items-center justify-between px-6 pb-4 pt-6">
          <div>
            <h2 className="font-serif-i text-[34px] leading-none">{step === "bag" ? "Your bag" : "Demo checkout"}</h2>
            <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.2em] opacity-55">{count} item{count === 1 ? "" : "s"} · demonstration only</p>
          </div>
          <button onClick={close} aria-label="Close bag" className="grid h-10 w-10 place-items-center rounded-full border border-black/20 text-xl transition hover:bg-black/5">
            ×
          </button>
        </div>

        {step === "bag" && (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 pb-16 text-center">
                  <div className="font-display text-[54px] uppercase leading-none opacity-20">Empty</div>
                  <p className="max-w-[260px] text-[15px] opacity-70">Nothing here yet. Pick a world and build your first drink.</p>
                  <button
                    className="rounded-full bg-[#1c130d] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-white"
                    onClick={() => {
                      close();
                      setTimeout(() => scrollToId("#menu"), 60);
                    }}
                  >
                    Browse menu
                  </button>
                </div>
              ) : (
                <ul>
                  {cart.map((l) => {
                    const item = findItem(l.itemId);
                    const f = FLAVORS[item.theme];
                    const size = SIZES.find((s) => s.id === l.cfg.size)!;
                    const milk = item.milk ? MILKS.find((m) => m.id === l.cfg.milk)?.label : null;
                    const ice = ICE.find((i) => i.id === l.cfg.ice)?.label;
                    const tops = l.cfg.toppings.map((t) => TOPPINGS.find((x) => x.id === t)?.label).filter(Boolean);
                    const unit = unitPrice(item, l.cfg);
                    return (
                      <li key={l.key} className="flex gap-4 border-t border-black/10 py-5">
                        <div className="grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-full" style={{ background: `radial-gradient(circle at 50% 30%, ${f.mid}, ${f.dark})` }}>
                          <Cup f={item.theme} mini className="h-[84%] w-auto" label="" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-serif-i text-[22px] leading-tight">{item.name}</h3>
                            <span className="font-display text-[20px]">{money(unit * l.qty)}</span>
                          </div>
                          <p className="mt-1 text-[12.5px] leading-snug opacity-65">
                            {[`${size.label} ${size.oz}oz`, milk, `${ice} ice`, `${l.cfg.sweet}% sweet`, ...tops].filter(Boolean).join(" · ")}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-black/20">
                              <button className="h-9 w-9" aria-label={`Decrease ${item.name} quantity`} onClick={() => cartDispatch({ t: "qty", key: l.key, d: -1 })}>
                                −
                              </button>
                              <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                              <button className="h-9 w-9" aria-label={`Increase ${item.name} quantity`} onClick={() => cartDispatch({ t: "qty", key: l.key, d: 1 })}>
                                +
                              </button>
                            </div>
                            <button className="text-[12px] font-bold uppercase tracking-[0.14em] underline underline-offset-4 opacity-70 hover:opacity-100" onClick={() => cartDispatch({ t: "remove", key: l.key })}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-black/10 px-6 pb-6 pt-5">
                <div className="flex items-end justify-between">
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em] opacity-60">Subtotal</span>
                  <span className="font-display text-[34px] leading-none">{money(subtotal)}</span>
                </div>
                <p className="mt-1 text-[12px] opacity-55">Demo prices. No tax or shipping is calculated.</p>
                <button
                  className="mt-4 h-14 w-full rounded-full bg-[#1c130d] text-[13px] font-bold uppercase tracking-[0.16em] text-white transition hover:scale-[1.015]"
                  onClick={() => setStep("done")}
                >
                  Demo checkout
                </button>
              </div>
            )}
          </>
        )}

        {step === "done" && (
          <div className="flex min-h-0 flex-1 flex-col px-6 pb-6">
            <div className="flex-1 overflow-y-auto">
              <div className="rounded-[28px] bg-[#1c130d] p-6 text-[#fbf5ec]">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] opacity-60">Demo reference</p>
                <p className="font-display text-[44px] leading-none tracking-wide">{ref_}</p>
                <p className="mt-4 text-[15px] leading-relaxed opacity-85">
                  This is a demonstration checkout. <strong>No payment was taken and no order was placed or sent anywhere.</strong> In a real storefront this is where payment and fulfilment would begin.
                </p>
              </div>
              <ul className="mt-5 space-y-2 text-[14px]">
                {cart.map((l) => {
                  const item = findItem(l.itemId);
                  return (
                    <li key={l.key} className="flex justify-between gap-3">
                      <span>
                        {l.qty} × {item.name} <span className="opacity-55">({l.cfg.size})</span>
                      </span>
                      <span>{money(unitPrice(item, l.cfg) * l.qty)}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 flex justify-between border-t border-black/10 pt-4 text-lg font-bold">
                <span>Total (demo)</span>
                <span>{money(subtotal)}</span>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="h-12 flex-1 rounded-full border border-black/25 text-[12px] font-bold uppercase tracking-[0.14em]" onClick={() => setStep("bag")}>
                Back to bag
              </button>
              <button
                className="h-12 flex-1 rounded-full bg-[#1c130d] text-[12px] font-bold uppercase tracking-[0.14em] text-white"
                onClick={() => {
                  cartDispatch({ t: "clear" });
                  close();
                }}
              >
                Clear &amp; close
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
