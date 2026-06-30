"use client";
import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from "react";
import type { Product } from "./data";

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}

export interface Toast {
  id: number;
  text: string;
  icon: string;
}

interface AppContextValue {
  cart: CartItem[];
  watchlist: number[];
  toasts: Toast[];
  addToCart: (product: Product, color: string, size?: string) => void;
  removeFromCart: (id: number, color: string, size?: string) => void;
  updateQuantity: (id: number, color: string, size: string | undefined, qty: number) => void;
  cartCount: number;
  cartTotal: number;
  toggleWatchlist: (id: number) => void;
  showToast: (text: string, icon?: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};

const itemKey = (id: number, color: string, size?: string) => `${id}-${color}-${size ?? ""}`;

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((text: string, icon = "✓") => {
    const id = Date.now() + Math.random();
    setToasts((p) => [...p, { id, text, icon }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  }, []);

  const addToCart = useCallback(
    (product: Product, color: string, size?: string) => {
      const k = itemKey(product.id, color, size);
      setCart((prev) => {
        const existing = prev.find((it) => itemKey(it.id, it.selectedColor, it.selectedSize) === k);
        if (existing) {
          return prev.map((it) =>
            itemKey(it.id, it.selectedColor, it.selectedSize) === k
              ? { ...it, quantity: it.quantity + 1 }
              : it
          );
        }
        return [...prev, { ...product, quantity: 1, selectedColor: color, selectedSize: size }];
      });
      showToast(`${product.name} added to cart`, "🛒");
    },
    [showToast]
  );

  const removeFromCart = useCallback((id: number, color: string, size?: string) => {
    setCart((prev) => prev.filter((it) => !(it.id === id && it.selectedColor === color && it.selectedSize === size)));
  }, []);

  const updateQuantity = useCallback(
    (id: number, color: string, size: string | undefined, qty: number) => {
      if (qty <= 0) {
        removeFromCart(id, color, size);
        return;
      }
      setCart((prev) =>
        prev.map((it) =>
          it.id === id && it.selectedColor === color && it.selectedSize === size
            ? { ...it, quantity: qty }
            : it
        )
      );
    },
    [removeFromCart]
  );

  const toggleWatchlist = useCallback(
    (id: number) => {
      setWatchlist((prev) => {
        if (prev.includes(id)) {
          showToast("Removed from watchlist", "📌");
          return prev.filter((x) => x !== id);
        }
        showToast("Added to watchlist", "📌");
        return [...prev, id];
      });
    },
    [showToast]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      cart, watchlist, toasts,
      addToCart, removeFromCart, updateQuantity,
      cartCount: cart.reduce((s, i) => s + i.quantity, 0),
      cartTotal: cart.reduce((s, i) => s + i.price * i.quantity, 0),
      toggleWatchlist, showToast,
    }),
    [cart, watchlist, toasts, addToCart, removeFromCart, updateQuantity, toggleWatchlist, showToast]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
