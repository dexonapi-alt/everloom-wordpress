import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  image: string;
  variant: string;
  unitPrice: number;
  quantity: number;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (item: Omit<CartItem, "key" | "quantity">, quantity: number) => void;
  setQuantity: (key: string, q: number) => void;
  remove: (key: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE = "everloom-cart-v1";

export function cartReducerAdd(items: CartItem[], item: Omit<CartItem, "key" | "quantity">, quantity: number) {
  const key = `${item.slug}::${item.variant}`;
  const existing = items.find((i) => i.key === key);
  if (existing) return items.map((i) => (i.key === key ? { ...i, quantity: Math.min(99, i.quantity + quantity) } : i));
  return [...items, { ...item, key, quantity }];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE, JSON.stringify(items));
  }, [items, loaded]);

  const add = useCallback<CartCtx["add"]>((item, quantity) => {
    setItems((prev) => cartReducerAdd(prev, item, quantity));
    setOpen(true);
  }, []);
  const setQuantity = useCallback((key: string, q: number) => {
    setItems((prev) => (q <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(99, q) } : i))));
  }, []);
  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), []);

  const value = useMemo(
    () => ({
      items,
      open,
      setOpen,
      add,
      setQuantity,
      remove,
      count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal: items.reduce((s, i) => s + i.quantity * i.unitPrice, 0),
    }),
    [items, open, add, setQuantity, remove],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
