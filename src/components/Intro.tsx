import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FLAVORS } from "../data/flavors";

interface Props {
  onReveal: () => void;
  onDone: () => void;
}

/** Short, skippable logo reveal. `onReveal` fires as the curtain starts lifting. */
export default function Intro({ onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.overflow = "hidden";
    let revealed = false;
    const reveal = () => {
      if (!revealed) {
        revealed = true;
        onReveal();
      }
    };
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.to(el, { autoAlpha: 0, duration: 0.3, delay: 0.5, onStart: reveal, onComplete: onDone });
        return;
      }
      const tl = gsap.timeline({ onComplete: onDone });
      tlRef.current = tl;
      tl.fromTo("[data-ring]", { strokeDashoffset: 302 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, 0)
        .fromTo("[data-drop]", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.7, ease: "back.out(2)" }, 0.55)
        .fromTo(".intro-ch", { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "power4.out" }, 0.45)
        .fromTo("[data-tag]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 1.15)
        .fromTo("[data-dots] i", { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.07, ease: "back.out(3)" }, 1.2)
        .addLabel("lift", 2.2)
        .call(reveal, undefined, "lift")
        .to("[data-content]", { y: -60, autoAlpha: 0, duration: 0.6, ease: "power3.in" }, "lift")
        .to(el, { yPercent: -100, duration: 1, ease: "power4.inOut" }, "lift+=0.1");
    }, el);
    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => {
    const tl = tlRef.current;
    if (!tl) return;
    gsap.to(tl, { time: tl.labels.lift, duration: 0.35, ease: "none", onComplete: () => void tl.play() });
  };

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#130c08] text-[#fbf5ec]" role="dialog" aria-label="Sip Theory intro">
      <div data-content className="flex flex-col items-center px-6 text-center">
        <svg viewBox="0 0 120 120" className="mb-6 h-24 w-24 md:h-32 md:w-32" fill="none" aria-hidden="true">
          <circle data-ring cx="60" cy="60" r="48" stroke="#fbf5ec" strokeWidth="2.5" strokeDasharray="302" strokeLinecap="round" transform="rotate(-90 60 60)" />
          <path data-drop d="M60 30 C72 48 82 58 82 70 C82 82 72 90 60 90 C48 90 38 82 38 70 C38 58 48 48 60 30Z" fill="#fbf5ec" />
          <path d="M50 70 C50 64 54 60 57 56" stroke="#130c08" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <h1 className="font-display flex text-[13vw] uppercase leading-none tracking-[0.02em] md:text-[8vw]" aria-label="Sip Theory">
          {[..."SIP THEORY"].map((c, i) => (
            <span key={i} className="inline-block overflow-hidden py-[0.1em] -my-[0.1em]" aria-hidden="true">
              <span className="intro-ch inline-block" style={{ width: c === " " ? "0.3em" : undefined }}>
                {c === " " ? "\u00A0" : c}
              </span>
            </span>
          ))}
        </h1>
        <p data-tag className="font-serif-i mt-4 text-[20px] opacity-90 md:text-[28px]">
          Every Sip, A Different World.
        </p>
        <div data-dots className="mt-6 flex gap-2" aria-hidden="true">
          {FLAVORS.map((f) => (
            <i key={f.id} className="block h-2.5 w-2.5 rounded-full" style={{ background: f.mid }} />
          ))}
        </div>
      </div>
      <button
        onClick={skip}
        className="absolute bottom-6 right-6 rounded-full border border-white/30 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/10 hover:text-white"
      >
        Skip intro
      </button>
    </div>
  );
}
