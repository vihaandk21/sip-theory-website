import { useEffect, useState } from "react";
import { useStore } from "../store";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#ingredients", label: "Ingredients" },
  { href: "#story", label: "Story" },
  { href: "#join", label: "Join" },
];

export function scrollToId(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function Nav() {
  const { count, setBagOpen, goTo, active } = useStore();
  const [mode, setMode] = useState<"hero" | "glass" | "page">("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setMode(y < 30 ? "hero" : y < window.innerHeight * 0.85 ? "glass" : "page");
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const page = mode === "page";
  const style = page
    ? { color: "#1c130d", background: "rgba(251,245,236,.86)" }
    : { color: "var(--ink)", background: mode === "glass" ? "color-mix(in srgb, var(--dark) 55%, transparent)" : "transparent" };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-3 transition-[background,color,backdrop-filter] duration-500 md:px-12 md:py-4"
        style={{ ...style, backdropFilter: mode === "hero" ? "none" : "blur(14px)", WebkitBackdropFilter: mode === "hero" ? "none" : "blur(14px)" }}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            goTo(active);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5"
          aria-label="Sip Theory — back to top"
        >
          <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2" />
            <path d="M20 9 C25 16 29 20 29 24.5 C29 29 25 32 20 32 C15 32 11 29 11 24.5 C11 20 15 16 20 9Z" fill="currentColor" />
          </svg>
          <span className="font-display text-[20px] uppercase tracking-[0.14em]">Sip Theory</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(l.href);
              }}
              className="text-[13px] font-semibold uppercase tracking-[0.18em] opacity-85 transition hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setBagOpen(true)}
            aria-label={`Open shopping bag, ${count} item${count === 1 ? "" : "s"}`}
            className="relative flex h-11 items-center gap-2 rounded-full border border-current/40 px-4 text-[12px] font-bold uppercase tracking-[0.16em] transition hover:bg-current/10"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1 12H6L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="hidden sm:inline">Bag</span>
            <span
              key={count}
              className="grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px]"
              style={{ background: page ? "#1c130d" : "var(--ink)", color: page ? "#fff" : "var(--dark)" }}
            >
              {count}
            </span>
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-current/40 md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block h-[2px] w-5 bg-current" style={{ boxShadow: "0 6px 0 currentColor, 0 -6px 0 currentColor" }} />
          </button>
        </div>
      </header>

      {open && (
        <div className="fade-in fixed inset-0 z-[49] flex flex-col items-start justify-center gap-6 bg-[#130c08]/95 px-8 text-[#fbf5ec] backdrop-blur-md md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-[48px] uppercase tracking-wide"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                scrollToId(l.href);
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
