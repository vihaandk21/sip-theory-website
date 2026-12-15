import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FLAVORS } from "./data/flavors";
import { findItem, unitPrice, type Config, type MenuItem, type SizeId } from "./data/menu";

export interface CartLine {
  key: string;
  itemId: string;
  cfg: Omit<Config, "qty">;
  qty: number;
}

type Action =
  | { t: "add"; line: CartLine }
  | { t: "qty"; key: string; d: number }
  | { t: "remove"; key: string }
  | { t: "clear" };

const KEY = "sip-theory-bag-v1";

function reducer(state: CartLine[], a: Action): CartLine[] {
  switch (a.t) {
    case "add": {
      const hit = state.find((l) => l.key === a.line.key);
      if (hit) return state.map((l) => (l.key === hit.key ? { ...l, qty: Math.min(20, l.qty + a.line.qty) } : l));
      return [...state, a.line];
    }
    case "qty":
      return state
        .map((l) => (l.key === a.key ? { ...l, qty: Math.min(20, l.qty + a.d) } : l))
        .filter((l) => l.qty > 0);
    case "remove":
      return state.filter((l) => l.key !== a.key);
    case "clear":
      return [];
  }
}

export const lineKey = (itemId: string, c: Omit<Config, "qty">) =>
  [itemId, c.size, c.milk, c.ice, c.sweet, [...c.toppings].sort().join("+")].join("|");

interface Ctx {
  /** the single active product state (index into FLAVORS) */
  active: number;
  commitActive: (i: number) => void;
  /** hero registers its navigation function here */
  goTo: (i: number, dir?: 1 | -1) => void;
  registerGoTo: (fn: (i: number, dir?: 1 | -1) => void) => void;
  heroSize: SizeId;
  setHeroSize: (s: SizeId) => void;
  cart: CartLine[];
  addToCart: (item: MenuItem, cfg: Config) => void;
  cartDispatch: React.Dispatch<Action>;
  count: number;
  subtotal: number;
  customizing: MenuItem | null;
  openCustomizer: (item: MenuItem) => void;
  closeCustomizer: () => void;
  bagOpen: boolean;
  setBagOpen: (b: boolean) => void;
  toast: string | null;
  overlayOpen: boolean;
}

const StoreCtx = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(StoreCtx);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [heroSize, setHeroSize] = useState<SizeId>("M");
  const [cart, cartDispatch] = useReducer(reducer, [], (): CartLine[] => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const goRef = useRef<(i: number, dir?: 1 | -1) => void>(() => {});
  const toastT = useRef<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable */
    }
  }, [cart]);

  // Global theme variables follow the single active product state.
  useEffect(() => {
    const f = FLAVORS[active];
    const r = document.documentElement.style;
    r.setProperty("--dark", f.dark);
    r.setProperty("--mid", f.mid);
    r.setProperty("--light", f.light);
    r.setProperty("--ink", f.ink);
    r.setProperty("--type", f.type);
    r.setProperty("--cta-bg", f.ctaBg);
    r.setProperty("--cta-fg", f.ctaFg);
  }, [active]);

  const goTo = useCallback((i: number, dir?: 1 | -1) => goRef.current(i, dir), []);
  const registerGoTo = useCallback((fn: (i: number, dir?: 1 | -1) => void) => {
    goRef.current = fn;
  }, []);

  const addToCart = useCallback((item: MenuItem, cfg: Config) => {
    const { qty, ...rest } = cfg;
    cartDispatch({ t: "add", line: { key: lineKey(item.id, rest), itemId: item.id, cfg: rest, qty } });
    setToast(`${qty} × ${item.name} added to your bag`);
    window.clearTimeout(toastT.current);
    toastT.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const count = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = cart.reduce((n, l) => n + unitPrice(findItem(l.itemId), l.cfg) * l.qty, 0);

  const value = useMemo<Ctx>(
    () => ({
      active,
      commitActive: setActive,
      goTo,
      registerGoTo,
      heroSize,
      setHeroSize,
      cart,
      addToCart,
      cartDispatch,
      count,
      subtotal,
      customizing,
      openCustomizer: setCustomizing,
      closeCustomizer: () => setCustomizing(null),
      bagOpen,
      setBagOpen,
      toast,
      overlayOpen: !!customizing || bagOpen,
    }),
    [active, goTo, registerGoTo, heroSize, cart, addToCart, count, subtotal, customizing, bagOpen, toast]
  );

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
