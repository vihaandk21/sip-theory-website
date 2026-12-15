import { memo, useCallback, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ANIM, FLAVORS, pad } from "../data/flavors";
import { SIZES, findItem, money } from "../data/menu";
import { useStore } from "../store";
import Cup from "./art/Cup";
import { Sprite } from "./art/Sprites";

gsap.registerPlugin(Draggable);

const N = FLAVORS.length;
const LAYERS = ["back", "mid", "front"] as const;
const DRAG_FACTOR = { back: 0.25, type: 0.4, mid: 0.6, cup: 0.8, front: 1.15 };
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = gsap.utils.random;

/* -------------------------------------------------------------------------- */
/*  Static scene markup — rendered once, animated imperatively by GSAP         */
/* -------------------------------------------------------------------------- */

const Scenes = memo(function Scenes() {
  return (
    <>
      {/* backgrounds */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {FLAVORS.map((f, i) => (
          <div key={f.id} data-layer="bg" data-i={i} className="absolute inset-0 overflow-hidden">
            <div
              data-bgi
              className="absolute inset-[-8%]"
              style={{
                background: `radial-gradient(ellipse 58% 52% at 50% 46%, color-mix(in srgb, ${f.mid} 78%, ${f.dark}) 0%, color-mix(in srgb, ${f.mid} 30%, ${f.dark}) 46%, ${f.dark} 100%)`,
              }}
            />
            <div
              className="absolute left-1/2 top-[46%] aspect-square w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
              style={{ background: `radial-gradient(circle, ${f.light}, transparent 65%)` }}
            />
          </div>
        ))}
        <div className="grain absolute inset-0 opacity-[.22] mix-blend-soft-light" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.28) 120%)" }} />
      </div>

      {/* back ingredients */}
      <IngredientLayer layer="back" z="z-[1]" drag={DRAG_FACTOR.back} />

      {/* oversized typography */}
      <div data-dragl={DRAG_FACTOR.type} className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        {FLAVORS.map((f, i) => (
          <div key={f.id} data-layer="type" data-i={i} className="absolute left-0 right-0 h-full" style={{ top: "calc(var(--type-cy) - 50%)" }}>
            <div className="flex h-full items-center justify-center">
              <div data-typepar>
                <h2
                  data-word
                  className="font-display flex whitespace-nowrap uppercase"
                  style={{
                    fontSize: `min(${f.typeSize}vw, 44svh)`,
                    lineHeight: 1,
                    color: f.type,
                    letterSpacing: "0.012em",
                  }}
                >
                  {[...f.word].map((ch, k) => (
                    <span key={k} className="ch">
                      <span className="chi">{ch}</span>
                    </span>
                  ))}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* middle ingredients */}
      <IngredientLayer layer="mid" z="z-[3]" drag={DRAG_FACTOR.mid} />

      {/* cups */}
      <div data-dragl={DRAG_FACTOR.cup} className="pointer-events-none absolute inset-0 z-[4]">
        {FLAVORS.map((f, i) => (
          <div
            key={f.id}
            data-layer="cup"
            data-i={i}
            className="absolute left-0 right-0 flex justify-center"
            style={{ top: "calc(var(--cup-cy) - var(--cup-h) / 2)" }}
          >
            <div data-cupt className="relative" style={{ height: "var(--cup-h)", aspectRatio: "400 / 780" }}>
              <div
                data-shadow
                className="absolute bottom-[-3%] left-[6%] h-[7%] w-[88%] rounded-[50%]"
                style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,.5), rgba(0,0,0,0) 68%)", filter: "blur(6px)" }}
              />
              <div data-cuppar className="h-full w-full">
                <div data-cupfloat className="h-full w-full">
                  <Cup f={i} className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.28)]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* foreground ingredients */}
      <IngredientLayer layer="front" z="z-[5]" drag={DRAG_FACTOR.front} />

      {/* directional particle burst (positions animated per transition) */}
      <div data-burst className="pointer-events-none absolute inset-0 z-[6]" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} data-dot className={`absolute left-0 top-0 rounded-full opacity-0 ${i > 7 ? "max-md:hidden" : ""}`} />
        ))}
      </div>
    </>
  );
});

function IngredientLayer({ layer, z, drag }: { layer: (typeof LAYERS)[number]; z: string; drag: number }) {
  return (
    <div data-dragl={drag} className={`pointer-events-none absolute inset-0 ${z}`} aria-hidden="true">
      {FLAVORS.map((f, i) => (
        <div key={f.id} data-layer={layer} data-i={i} className="absolute inset-0">
          {f.ingredients
            .filter((g) => g.layer === layer)
            .map((g, k) => (
              <div
                key={k}
                data-ing
                data-d={g.d}
                className={`absolute ${g.desktopOnly ? "max-md:hidden" : ""}`}
                style={{
                  left: `${g.x}%`,
                  top: `${g.y}%`,
                  width: `${g.s}vmin`,
                  height: `${g.s}vmin`,
                  marginLeft: `${-g.s / 2}vmin`,
                  marginTop: `${-g.s / 2}vmin`,
                }}
              >
                <div data-par className="h-full w-full">
                  <div data-float className="h-full w-full">
                    <Sprite
                      k={g.k}
                      p={g.p}
                      className="h-full w-full"
                      style={{
                        transform: `rotate(${g.r}deg)`,
                        filter: g.blur ? `blur(${g.blur}px)` : undefined,
                        opacity: g.k === "orb" ? 0.9 : undefined,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

export default function Hero({ ready }: { ready: boolean }) {
  const { active, commitActive, registerGoTo, heroSize, setHeroSize, openCustomizer, overlayOpen } = useStore();
  const root = useRef<HTMLElement>(null);
  const busy = useRef(true); // locked until the entrance finishes
  const cur = useRef(0); // synchronous source for the timeline; mirrors `active` once committed
  const lastDir = useRef<1 | -1>(1);
  const overlay = useRef(overlayOpen);
  overlay.current = overlayOpen;
  const pointer = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  const parCache = useRef<Record<number, { ing: { el: HTMLElement; d: number }[]; cup: HTMLElement | null; type: HTMLElement | null }>>({});
  const firstInfo = useRef(true);

  const q = useCallback(
    <T extends HTMLElement = HTMLElement>(layer: string, i: number) =>
      root.current!.querySelector<T>(`[data-layer="${layer}"][data-i="${i}"]`)!,
    []
  );

  /* ---------- initial states, idle floating, pointer parallax, drag ---------- */
  useLayoutEffect(() => {
    const el = root.current!;
    const reduce = prefersReduced();
    const ctx = gsap.context(() => {
      // hide inactive universes
      for (const layer of ["bg", "type", "cup", ...LAYERS]) {
        for (let i = 0; i < N; i++) if (i !== 0) gsap.set(q(layer, i), { autoAlpha: 0 });
      }
      // hold the active scene back until the intro is done
      gsap.set(q("cup", 0).querySelector("[data-cupt]"), { autoAlpha: 0 });
      gsap.set(q("type", 0).querySelectorAll(".chi"), { yPercent: 118 });
      gsap.set(el.querySelectorAll("[data-layer='back'][data-i='0'] [data-ing], [data-layer='mid'][data-i='0'] [data-ing], [data-layer='front'][data-i='0'] [data-ing]"), { autoAlpha: 0 });
      gsap.set(el.querySelectorAll("[data-ui]"), { autoAlpha: 0 });

      // idle float loops (independent per ingredient)
      if (!reduce) {
        el.querySelectorAll<HTMLElement>("[data-float]").forEach((n) => {
          const d = parseFloat((n.parentElement!.parentElement as HTMLElement).dataset.d || "1");
          gsap.to(n, {
            y: rand(-1, 1) * (8 + 10 * d),
            x: rand(-1, 1) * (4 + 6 * d),
            rotation: rand(-1, 1) * (4 + 6 * d),
            duration: rand(3.2, 6.5),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: rand(0, 2),
          });
        });
        el.querySelectorAll<HTMLElement>("[data-cupfloat]").forEach((n, i) => {
          const dur = 3.4 + (i % 3) * 0.3;
          gsap.fromTo(n, { y: -12, rotation: -1.6 }, { y: 12, rotation: 1.6, duration: dur, ease: "sine.inOut", yoyo: true, repeat: -1 });
          const sh = n.parentElement!.previousElementSibling as HTMLElement;
          gsap.fromTo(sh, { scaleX: 0.84, opacity: 0.65 }, { scaleX: 1.02, opacity: 1, duration: dur, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
      }

      // parallax cache per universe
      for (let i = 0; i < N; i++) {
        const ing: { el: HTMLElement; d: number }[] = [];
        for (const layer of LAYERS) {
          q(layer, i)
            .querySelectorAll<HTMLElement>("[data-ing]")
            .forEach((n) => ing.push({ el: n.querySelector<HTMLElement>("[data-par]")!, d: parseFloat(n.dataset.d || "1") }));
        }
        parCache.current[i] = {
          ing,
          cup: q("cup", i).querySelector<HTMLElement>("[data-cuppar]"),
          type: q("type", i).querySelector<HTMLElement>("[data-typepar]"),
        };
      }
      gsap.set(el.querySelectorAll("[data-cuppar]"), { transformPerspective: 900 });
    }, el);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      pointer.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    const tick = () => {
      if (reduce) return;
      const p = pointer.current;
      p.cx += (p.x - p.cx) * ANIM.parallaxLerp;
      p.cy += (p.y - p.cy) * ANIM.parallaxLerp;
      const c = parCache.current[cur.current];
      if (!c) return;
      for (const n of c.ing) gsap.set(n.el, { x: -p.cx * 26 * n.d, y: -p.cy * 18 * n.d });
      if (c.cup) gsap.set(c.cup, { rotationY: p.cx * 8, rotationX: -p.cy * 3, rotation: p.cx * 2, x: -p.cx * 8 });
      if (c.type) gsap.set(c.type, { x: p.cx * -20, y: p.cy * -8 });
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, [q]);

  /* ---------------------------- master transition ---------------------------- */
  const go = useCallback(
    (targetRaw: number, dirArg?: 1 | -1) => {
      const el = root.current;
      if (!el || busy.current) return;
      const target = ((targetRaw % N) + N) % N;
      const from = cur.current;
      if (target === from) return;
      const dir: 1 | -1 = dirArg ?? (target > from ? 1 : -1);
      busy.current = true;
      cur.current = target;
      lastDir.current = dir;
      const W = window.innerWidth;
      const reduce = prefersReduced();
      const nf = FLAVORS[target];

      const tl = gsap.timeline({
        onComplete: () => {
          // reset the outgoing universe so it can re-enter later
          gsap.set([q("bg", from), q("type", from), q("cup", from), ...LAYERS.map((l) => q(l, from))], { autoAlpha: 0 });
          gsap.set(q("bg", from).firstElementChild, { clearProps: "transform" });
          gsap.set(q("bg", target), { clearProps: "clipPath,zIndex" });
          gsap.set(q("bg", target).firstElementChild, { clearProps: "transform" });
          gsap.set(q("type", from).querySelectorAll(".chi, [data-word]"), { clearProps: "transform" });
          gsap.set(q("cup", from).querySelector("[data-cupt]"), { clearProps: "transform,opacity,visibility" });
          for (const l of LAYERS) gsap.set(q(l, from).querySelectorAll("[data-ing]"), { clearProps: "transform,opacity,visibility" });
          busy.current = false;
        },
      });

      // layers return from any drag offset
      tl.to(el.querySelectorAll("[data-dragl]"), { x: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" }, 0);
      tl.call(() => commitActive(target), undefined, reduce ? 0 : ANIM.commitAt);
      // info panel leaves in the swipe direction
      tl.to(el.querySelectorAll("[data-info]"), { autoAlpha: 0, x: -dir * 36, duration: 0.28, ease: "power2.in" }, 0);

      if (reduce) {
        gsap.set(q("bg", target), { autoAlpha: 1 });
        const ins = [q("type", target), q("cup", target), ...LAYERS.map((l) => q(l, target))];
        gsap.set(ins, { autoAlpha: 0 });
        gsap.set(q("bg", target), { zIndex: 2 });
        tl.fromTo(q("bg", target), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 0);
        tl.to(ins, { autoAlpha: 1, duration: 0.35 }, 0.1);
        tl.to([q("type", from), q("cup", from), ...LAYERS.map((l) => q(l, from))], { autoAlpha: 0, duration: 0.25 }, 0);
        return;
      }

      /* background reveal — directional clip wipe */
      const inBg = q("bg", target);
      const outBg = q("bg", from);
      gsap.set(inBg, { autoAlpha: 1, zIndex: 2, clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" });
      gsap.set(outBg, { zIndex: 1 });
      tl.to(inBg, { clipPath: "inset(0% 0% 0% 0%)", duration: ANIM.bgDuration, ease: ANIM.bgEase }, 0);
      tl.fromTo(inBg.firstElementChild, { xPercent: dir * 14, scale: 1.18 }, { xPercent: 0, scale: 1, duration: 1.7, ease: "power3.out" }, 0);
      tl.to(outBg.firstElementChild, { xPercent: -dir * 10, duration: ANIM.bgDuration, ease: "power2.inOut" }, 0);

      /* oversized type — masked letters + horizontal drift */
      const inType = q("type", target);
      const outType = q("type", from);
      gsap.set(inType, { autoAlpha: 1 });
      const stag = { each: ANIM.letterStagger, from: dir > 0 ? "start" : "end" } as const;
      tl.to(outType.querySelectorAll(".chi"), { yPercent: -112, xPercent: -dir * 40, duration: 0.62, stagger: stag, ease: "power3.in" }, 0);
      tl.to(outType.querySelector("[data-word]"), { x: -dir * W * 0.1, duration: 0.9, ease: "power2.in" }, 0);
      tl.fromTo(inType.querySelectorAll(".chi"), { yPercent: 112, xPercent: dir * 50 }, { yPercent: 0, xPercent: 0, duration: 1, stagger: stag, ease: "power4.out" }, 0.42);
      tl.fromTo(inType.querySelector("[data-word]"), { x: dir * W * 0.12 }, { x: 0, duration: 1.6, ease: "power3.out" }, 0.38);

      /* cups — current exits with momentum, next arrives from the opposite side */
      const outCup = q("cup", from).querySelector("[data-cupt]");
      const inCupG = q("cup", target);
      const inCup = inCupG.querySelector("[data-cupt]");
      gsap.set(inCupG, { autoAlpha: 1 });
      tl.to(outCup, { x: -dir * W * 0.78, rotation: -dir * 16, scale: 0.8, duration: ANIM.cupOut, ease: ANIM.cupEaseOut }, 0);
      tl.fromTo(inCup, { x: dir * W * 0.78, rotation: dir * 16, scale: 0.84, autoAlpha: 1 }, { x: 0, rotation: 0, scale: 1, duration: ANIM.cupIn, ease: ANIM.cupEaseIn }, ANIM.cupInDelay);

      /* ingredients — each with its own travel, spin and delay, driven by depth */
      for (const l of LAYERS) {
        const outG = q(l, from);
        const inG = q(l, target);
        gsap.set(inG, { autoAlpha: 1 });
        outG.querySelectorAll<HTMLElement>("[data-ing]").forEach((n) => {
          const d = parseFloat(n.dataset.d || "1");
          tl.to(n, { x: -dir * W * (0.4 + 0.5 * d), y: rand(-40, 40) * d, rotation: -dir * rand(40, 140) * d, scale: 0.7, autoAlpha: 0, duration: ANIM.ingOut, ease: "power2.in" }, rand(0, 0.18));
        });
        inG.querySelectorAll<HTMLElement>("[data-ing]").forEach((n) => {
          const d = parseFloat(n.dataset.d || "1");
          tl.fromTo(
            n,
            { x: dir * W * (0.45 + 0.55 * d), y: rand(-70, 70) * d, rotation: dir * rand(50, 170) * d, scale: 0.5, autoAlpha: 0 },
            { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: ANIM.ingIn * (1.15 - d * 0.18), ease: "power3.out" },
            ANIM.ingInDelay + rand(0, 0.3) + (1.6 - d) * 0.1
          );
        });
      }

      /* directional particle burst */
      const dots = el.querySelectorAll<HTMLElement>("[data-dot]");
      const small = W < 768;
      dots.forEach((dot, i) => {
        if (small && i > 7) return;
        const size = rand(4, 14);
        gsap.set(dot, { width: size, height: size, background: i % 3 ? nf.light : nf.mid, top: `${rand(14, 84)}%`, left: 0, x: dir * W * 1.05, opacity: 0 });
        const t0 = rand(0, 0.45);
        tl.to(dot, { x: -dir * W * 0.1, duration: rand(1.1, 1.9), ease: "power2.inOut" }, t0);
        tl.to(dot, { keyframes: { opacity: [0, 0.85, 0.85, 0], easeEach: "none" }, duration: 1.5, ease: "none" }, t0);
      });
    },
    [commitActive, q]
  );

  const next = useCallback(() => go(cur.current + 1, 1), [go]);
  const prev = useCallback(() => go(cur.current - 1, -1), [go]);

  // expose navigation (menu selection returns to the hero theme)
  useEffect(() => {
    registerGoTo((i, d) => {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
      go(i, d);
    });
  }, [go, registerGoTo]);

  /* ------------------------------ entrance ------------------------------ */
  useEffect(() => {
    if (!ready) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      const i = cur.current;
      const reduce = prefersReduced();
      const tl = gsap.timeline({ onComplete: () => (busy.current = false) });
      if (reduce) {
        tl.to(el.querySelectorAll("[data-ui], [data-ing], [data-cupt]"), { autoAlpha: 1, duration: 0.4 });
        tl.set(q("type", i).querySelectorAll(".chi"), { yPercent: 0 }, 0);
        return;
      }
      tl.from(q("bg", i).firstElementChild, { scale: 1.25, duration: 2, ease: "power3.out" }, 0);
      tl.to(q("type", i).querySelectorAll(".chi"), { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "power4.out" }, 0.15);
      tl.fromTo(q("cup", i).querySelector("[data-cupt]"), { y: 180, scale: 0.82, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.7, ease: "expo.out" }, 0.2);
      el.querySelectorAll<HTMLElement>(`[data-layer='back'][data-i='${i}'] [data-ing], [data-layer='mid'][data-i='${i}'] [data-ing], [data-layer='front'][data-i='${i}'] [data-ing]`).forEach((n) => {
        const d = parseFloat(n.dataset.d || "1");
        const side = parseFloat(n.style.left) > 50 ? 1 : -1;
        tl.fromTo(n, { x: side * 220 * d, y: rand(-60, 60), scale: 0.4, rotation: side * 60, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 1.6, ease: "power3.out" }, 0.45 + rand(0, 0.5));
      });
      tl.fromTo(el.querySelectorAll("[data-ui]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.8);
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  /* info panel re-enters from the swipe direction after the commit */
  useEffect(() => {
    if (firstInfo.current) {
      firstInfo.current = false;
      return;
    }
    const nodes = root.current!.querySelectorAll("[data-info]");
    gsap.fromTo(nodes, { autoAlpha: 0, x: lastDir.current * 40 }, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", overwrite: true });
  }, [active]);

  /* ------------------------------ drag / swipe ------------------------------ */
  useEffect(() => {
    const el = root.current!;
    const proxy = document.createElement("div");
    const layers = () => el.querySelectorAll<HTMLElement>("[data-dragl]");
    let t0 = 0;
    const d = Draggable.create(proxy, {
      type: "x",
      trigger: el,
      dragClickables: false,
      minimumMovement: 6,
      cursor: "grab",
      activeCursor: "grabbing",
      allowContextMenu: true,
      onPress() {
        t0 = performance.now();
      },
      onDragStart() {
        el.classList.add("is-dragging");
      },
      onDrag() {
        if (busy.current || prefersReduced()) return;
        layers().forEach((n) => gsap.set(n, { x: this.x * parseFloat(n.dataset.dragl || "0.5") * 0.6 }));
      },
      onRelease() {
        el.classList.remove("is-dragging");
        const dx = this.x;
        const quick = performance.now() - t0 < 280 && Math.abs(dx) > 30;
        gsap.set(proxy, { x: 0 });
        this.update();
        if (Math.abs(dx) > ANIM.dragThreshold || quick) {
          // dragging left (negative) = next, right = previous
          if (busy.current) return;
          dx < 0 ? go(cur.current + 1, 1) : go(cur.current - 1, -1);
        } else {
          gsap.to(layers(), { x: 0, duration: 0.7, ease: "elastic.out(1, 0.6)", overwrite: "auto" });
        }
      },
    });
    return () => d.forEach((x) => x.kill());
  }, [go]);

  /* ------------------------------- keyboard ------------------------------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const t = e.target as HTMLElement;
      if (overlay.current || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return;
      if (window.scrollY > window.innerHeight * 0.6) return;
      e.preventDefault();
      e.key === "ArrowRight" ? next() : prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  /* -------------------------------- render -------------------------------- */
  const f = FLAVORS[active];
  const item = findItem(f.menuId);
  const sizeAdd = SIZES.find((s) => s.id === heroSize)!.add;

  return (
    <section
      ref={root}
      id="top"
      aria-roledescription="carousel"
      aria-label="Flavour universes"
      className="hero relative h-[100svh] min-h-[620px] w-full cursor-grab overflow-hidden"
      style={{ touchAction: "pan-y" }}
    >
      <Scenes />

      <p className="sr-only" aria-live="polite">
        {f.name}, flavour {active + 1} of {N}
      </p>

      {/* brand line */}
      <p
        data-ui
        className="font-serif-i pointer-events-none absolute inset-x-0 top-[74px] z-10 text-center text-[15px] md:top-[88px] md:text-[22px]"
        style={{ color: "var(--ink)", opacity: 0.9 }}
      >
        Every Sip, A Different World.
      </p>

      {/* arrows */}
      <button data-ui onClick={prev} aria-label="Previous flavour" className="arrow left-3 md:left-8">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button data-ui onClick={next} aria-label="Next flavour" className="arrow right-3 md:right-8">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* bottom panel */}
      <div className="absolute inset-x-0 bottom-0 z-20 grid items-end gap-3 px-5 pb-5 md:grid-cols-[1fr_auto_1fr] md:gap-8 md:px-12 md:pb-9" style={{ color: "var(--ink)" }}>
        {/* product details */}
        <div data-ui className="order-1 max-w-[420px] md:order-1">
          <div data-info className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.22em] opacity-80">
            <span className="whitespace-nowrap">No. {f.num}</span>
            <span className="h-px w-8 shrink-0 bg-current opacity-60" />
            <span className="max-md:hidden">{f.tagline}</span>
          </div>
          <h1 data-info className="font-serif-i text-[34px] leading-none md:text-[54px]">
            {f.name}
          </h1>
          <p data-info className="mt-3 hidden max-w-[380px] text-[15px] leading-relaxed opacity-85 md:block">
            {f.desc}
          </p>
          <ul data-info className="mt-2 flex flex-wrap gap-2 md:mt-4">
            {f.notes.map((n) => (
              <li key={n} className="rounded-full border border-current/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-90">
                {n}
              </li>
            ))}
          </ul>
        </div>

        {/* order */}
        <div data-ui className="order-2 flex items-center justify-between gap-3 md:order-3 md:flex-col md:items-end md:justify-end md:gap-4">
          <div data-info className="text-left md:text-right">
            <div className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] opacity-75 md:block">{item.name} · demo price</div>
            <div className="font-display text-[30px] leading-none tracking-wide md:text-[44px]">{money(item.base + sizeAdd)}</div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <div role="radiogroup" aria-label="Cup size" className="flex rounded-full border border-current/40 p-1">
              {SIZES.map((s) => (
                <button
                  key={s.id}
                  role="radio"
                  aria-checked={heroSize === s.id}
                  aria-label={`${s.label}, ${s.oz} ounces`}
                  onClick={() => setHeroSize(s.id)}
                  className="size-btn"
                  data-on={heroSize === s.id}
                >
                  {s.id}
                </button>
              ))}
            </div>
            <button className="cta" onClick={() => openCustomizer(item)}>
              Order <span className="hidden md:inline">· Customize</span>
            </button>
          </div>
        </div>

        {/* thumbnails + progress */}
        <div data-ui className="order-3 flex flex-col items-center gap-2 md:order-2 md:gap-3">
          <div className="flex items-center gap-2 md:gap-3" role="group" aria-label="Choose flavour">
            {FLAVORS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => go(i)}
                aria-label={`Show ${t.name}`}
                aria-current={i === active}
                className="thumb"
                data-on={i === active}
                style={{ background: `radial-gradient(circle at 50% 35%, ${t.mid}, ${t.dark})` }}
              >
                <Cup f={i} mini className="h-[82%] w-auto" label="" />
              </button>
            ))}
          </div>
          <div className="flex w-full items-center gap-3 text-[12px] font-semibold tracking-[0.2em]">
            <span className="font-display text-[18px] tracking-[0.12em]" aria-label={`Flavour ${active + 1} of ${N}`}>
              {pad(active + 1)} <span className="opacity-60">/ {pad(N)}</span>
            </span>
            <span className="relative h-[2px] flex-1 overflow-hidden rounded bg-current/25">
              <span className="absolute inset-0 origin-left bg-current transition-transform duration-700 ease-out" style={{ transform: `scaleX(${(active + 1) / N})` }} />
            </span>
            <span className="hidden whitespace-nowrap text-[10px] uppercase opacity-70 md:inline">Drag · Swipe · ← →</span>
          </div>
        </div>
      </div>
    </section>
  );
}
