import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS } from "../data/products";

export interface CartItem {
  id: string;
  qty: number;
}

export interface Toast {
  id: number;
  text: string;
}

interface StoreValue {
  cart: CartItem[];
  count: number;
  subtotal: number;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  toasts: Toast[];
  pushToast: (text: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const STORAGE_KEY = "shiyu-roastery-cart";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => PRODUCTS.some((p) => p.id === item.id) && item.qty > 0
    );
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* 忽略存储异常 */
    }
  }, [cart]);

  const pushToast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  const addToCart = useCallback(
    (id: string, qty = 1) => {
      setCart((prev) => {
        const found = prev.find((item) => item.id === id);
        if (found) {
          return prev.map((item) =>
            item.id === id ? { ...item, qty: Math.min(item.qty + qty, 99) } : item
          );
        }
        return [...prev, { id, qty }];
      });
    },
    []
  );

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) return prev.filter((item) => item.id !== id);
      return prev.map((item) =>
        item.id === id ? { ...item, qty: Math.min(qty, 99) } : item
      );
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const { count, subtotal } = useMemo(() => {
    let c = 0;
    let s = 0;
    cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return;
      c += item.qty;
      s += product.price * item.qty;
    });
    return { count: c, subtotal: s };
  }, [cart]);

  const value: StoreValue = {
    cart,
    count,
    subtotal,
    addToCart,
    setQty,
    removeItem,
    clearCart,
    toasts,
    pushToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore 必须在 StoreProvider 内使用");
  return ctx;
}
