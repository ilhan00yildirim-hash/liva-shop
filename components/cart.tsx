"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { slug: string; size: string; color: string; qty: number };
type Ctx = {
  items: CartItem[];
  add: (i: Omit<CartItem, "qty">) => void;
  setQty: (idx: number, qty: number) => void;
  clear: () => void;
  count: number;
};
const CartCtx = createContext<Ctx | null>(null);
const KEY = "liva-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {}
  }, []);
  const save = (next: CartItem[]) => { setItems(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const add: Ctx["add"] = (i) => {
    const idx = items.findIndex((x) => x.slug === i.slug && x.size === i.size && x.color === i.color);
    if (idx >= 0) save(items.map((x, n) => (n === idx ? { ...x, qty: Math.min(x.qty + 1, 10) } : x)));
    else save([...items, { ...i, qty: 1 }]);
  };
  const setQty: Ctx["setQty"] = (idx, qty) =>
    save(qty <= 0 ? items.filter((_, n) => n !== idx) : items.map((x, n) => (n === idx ? { ...x, qty: Math.min(qty, 10) } : x)));
  const clear = () => save([]);
  const count = items.reduce((s, x) => s + x.qty, 0);
  return <CartCtx.Provider value={{ items, add, setQty, clear, count }}>{children}</CartCtx.Provider>;
}

export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
};
