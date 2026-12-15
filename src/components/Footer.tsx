import { useState } from "react";
import { FLAVORS } from "../data/flavors";
import { useStore } from "../store";
import { scrollToId } from "./Nav";
import { useReveal } from "./Menu";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "ok">("idle");
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="join" className="relative overflow-hidden bg-[#150d09] px-5 py-24 text-[#fbf5ec] md:px-12 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLAVORS.map((f, i) => (
          <div
            key={f.id}
            className="absolute rounded-full opacity-35 blur-3xl"
            style={{ width: "38vmax", height: "38vmax", background: f.mid, left: `${(i % 3) * 36 - 10}%`, top: `${i < 3 ? -30 : 30}%`, mixBlendMode: "screen" }}
          />
        ))}
      </div>
      <div ref={ref} className="reveal relative mx-auto max-w-[900px] text-center">
        <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.3em] opacity-60">Newsletter</p>
        <h2 className="font-display text-[20vw] uppercase leading-[0.88] md:text-[9vw]">Step into the next world</h2>
        <p className="mx-auto mt-5 max-w-[460px] text-[16px] leading-relaxed opacity-75">Occasional notes on new flavour universes. This form is a demo — nothing is stored or sent.</p>
        <form
          className="mx-auto mt-9 flex max-w-[560px] flex-col gap-3 sm:flex-row"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setState(/^\S+@\S+\.\S+$/.test(email) ? "ok" : "error");
          }}
        >
          <label className="sr-only" htmlFor="nl-email">
            Email address
          </label>
          <input
            id="nl-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setState("idle");
            }}
            placeholder="you@example.com"
            aria-invalid={state === "error"}
            aria-describedby="nl-msg"
            className="h-14 flex-1 rounded-full border border-white/25 bg-white/10 px-6 text-[16px] text-white outline-none backdrop-blur placeholder:text-white/50 focus:border-white/70"
          />
          <button className="h-14 rounded-full bg-[#fbf5ec] px-8 text-[13px] font-bold uppercase tracking-[0.16em] text-[#150d09] transition hover:scale-[1.04]">Join the list</button>
        </form>
        <p id="nl-msg" role="status" className="mt-4 min-h-6 text-[14px]">
          {state === "ok" && "Thanks — this is a demo, so nothing was saved or sent. Imagine a very nice email."}
          {state === "error" && <span className="text-[#ffb3c1]">Please enter a valid email address.</span>}
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  const { goTo } = useStore();
  return (
    <footer className="bg-[#0d0805] px-5 pb-10 pt-16 text-[#fbf5ec] md:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="font-display select-none text-[24vw] uppercase leading-[0.8] tracking-[0.01em] opacity-90 md:text-[15vw]" aria-hidden="true">
          Sip Theory
        </div>
        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <p className="font-serif-i max-w-[320px] text-[28px] leading-tight">Every Sip, A Different World.</p>
          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] opacity-50">Explore</h3>
            <ul className="space-y-2 text-[15px]">
              {[["#menu", "Menu"], ["#ingredients", "Ingredients"], ["#story", "Story"], ["#join", "Newsletter"]].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="opacity-80 hover:opacity-100" onClick={(e) => { e.preventDefault(); scrollToId(h); }}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] opacity-50">Six worlds</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
              {FLAVORS.map((f, i) => (
                <li key={f.id}>
                  <button className="flex items-center gap-2.5 opacity-80 hover:opacity-100" onClick={() => goTo(i)}>
                    <span className="h-3 w-3 rounded-full" style={{ background: f.mid }} />
                    {f.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 max-w-[760px] text-[12px] leading-relaxed opacity-45">
          © {new Date().getFullYear()} Sip Theory — an original concept brand and interactive demo. Prices, bag and checkout are for demonstration only; no payments are processed and no orders are placed. No sourcing, certification or health claims are made.
        </p>
      </div>
    </footer>
  );
}
