import { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import { products as ALL_PRODUCTS } from '../data/products';

export type CartItem = {
  productId: string;
  color: string;   // variant id
  storage: string; // storage size
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (idx: number) => void;
  updateQty: (idx: number, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  lastAdded: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    { productId: 'iphone-17-pro-max', color: 'cosmic-orange', storage: '512GB', qty: 1 },
    { productId: 'nothing-phone-3', color: 'black', storage: '256GB / 12GB RAM', qty: 1 },
  ]);
  const [lastAdded, setLastAdded] = useState(0);

  const add = useCallback((item: CartItem) => {
    setItems(prev => {
      const found = prev.findIndex(
        p => p.productId === item.productId && p.color === item.color && p.storage === item.storage
      );
      if (found >= 0) {
        return prev.map((p, i) => (i === found ? { ...p, qty: p.qty + item.qty } : p));
      }
      return [...prev, item];
    });
    setLastAdded(Date.now());
  }, []);

  const remove = useCallback((idx: number) => {
    setItems(prev => prev.filter((_, i) => i !== idx));
  }, []);

  const updateQty = useCallback((idx: number, qty: number) => {
    if (qty <= 0) {
      remove(idx);
      return;
    }
    setItems(prev => prev.map((p, i) => (i === idx ? { ...p, qty } : p)));
  }, [remove]);

  const clear = useCallback(() => setItems([]), []);

  const { count, subtotal } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const it of items) {
      const p = ALL_PRODUCTS.find(pp => pp.id === it.productId);
      if (!p) continue;
      const delta = p.storage.find(s => s.size === it.storage)?.delta ?? 0;
      count += it.qty;
      subtotal += (p.price + delta) * it.qty;
    }
    return { count, subtotal };
  }, [items]);

  return (
    <Ctx.Provider value={{ items, add, remove, updateQty, clear, count, subtotal, lastAdded }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be within CartProvider');
  return ctx;
};

export const formatKWD = (n: number) => {
  const s = n.toFixed(n < 10 ? 3 : n < 100 ? 2 : 0);
  return `${s} KD`;
};
