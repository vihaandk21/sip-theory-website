import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAVORS } from "../data/flavors";
import { useReveal } from "./Menu";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Flavour is a place. We imagined six of them — each with its own colour, light, weather and weight — so every sip feels like arriving somewhere new.";

const PRINCIPLES = [
  { n: "01", t: "One cup, six worlds", d: "The same cup, dressed in a different atmosphere each time. Swipe the hero and the whole room changes." },
  { n: "02", t: "Colour first", d: "Every flavour starts as a palette — three colours that decide the light, the type and the mood." },
  { n: "03", t: "Made to be played with", d: "Size, milk, ice, sweetness, toppings. Build it your way, then watch the price move." },
];

export default function Story() {
  const statement = useRef<HTMLParagraphElement>(null);
  const a = useReveal<HTMLDivElement>();

  useLayoutEffect(() => {
    const el = statement.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".w"),
        { opacity: 0.14 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="relative overflow-hidden bg-[#fbf5ec] px-5 py-24 text-[#1c130d] md:px-12 md:py-40">
      <div className="mx-auto max-w-[1280px]">
        <p className="mb-6 text-[12px] font-bold uppercase tracking-[0.3em] opacity-55">Brand story</p>
        <p ref={statement} className="font-serif-i max-w-[1100px] text-[38px] leading-[1.04] md:text-[84px]">
          {STATEMENT.split(" ").map((w, i) => (
            <span key={i} className="w inline-block pr-[0.22em]">
              {w}
            </span>
          ))}
        </p>

        <div className="mt-6 flex gap-2" aria-hidden="true">
          {FLAVORS.map((f) => (
            <span key={f.id} className="h-3 w-12 rounded-full" style={{ background: f.mid }} />
          ))}
        </div>

        <div ref={a} className="reveal mt-20 grid gap-10 md:mt-32 md:grid-cols-3 md:gap-12">
          {PRINCIPLES.map((p) => (
            <div key={p.n} className="border-t-2 border-[#1c130d] pt-5">
              <span className="font-display text-[22px] tracking-wide opacity-50">{p.n}</span>
              <h3 className="font-serif-i mt-2 text-[34px] leading-none">{p.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed opacity-70">{p.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 max-w-[640px] text-[13px] leading-relaxed opacity-55">
          Sip Theory is an original concept brand built as an interactive demonstration. The drinks, prices, bag and checkout are illustrative — no real orders, payments or sourcing, quality or health claims are made.
        </p>
      </div>
    </section>
  );
}
