"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  cartReducer,
  cartSubtotal,
  persistCart,
  readStoredCart,
  type CartLine,
  type CartState,
} from "@/lib/cartReducer";
import type { MenuItem } from "@/lib/menuData";

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotalGhs: number;
  addItem: (item: MenuItem) => void;
  setQty: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { lines: [] } satisfies CartState);
  const [drawerOpen, setDrawerOpen] = useState(false);
  /** Skip the first persist run so we never overwrite localStorage with [] before hydrate. */
  const skipNextPersist = useRef(true);

  useEffect(() => {
    const stored = readStoredCart();
    if (stored?.length) dispatch({ type: "HYDRATE", lines: stored });
  }, []);

  useEffect(() => {
    if (skipNextPersist.current) {
      skipNextPersist.current = false;
      return;
    }
    persistCart(state.lines);
  }, [state.lines]);

  const addItem = useCallback((item: MenuItem) => {
    dispatch({ type: "ADD_ITEM", item });
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    dispatch({ type: "SET_QTY", id, qty });
  }, []);

  const removeLine = useCallback((id: string) => {
    dispatch({ type: "REMOVE_LINE", id });
  }, []);

  const clear = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  const itemCount = useMemo(
    () => state.lines.reduce((n, l) => n + l.qty, 0),
    [state.lines],
  );

  const subtotalGhs = useMemo(() => cartSubtotal(state.lines), [state.lines]);

  const value = useMemo(
    () => ({
      lines: state.lines,
      itemCount,
      subtotalGhs,
      addItem,
      setQty,
      removeLine,
      clear,
      drawerOpen,
      setDrawerOpen,
    }),
    [
      state.lines,
      itemCount,
      subtotalGhs,
      addItem,
      setQty,
      removeLine,
      clear,
      drawerOpen,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
