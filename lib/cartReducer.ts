import type { MenuItem } from "@/lib/menuData";

export type CartLine = {
  id: string;
  name: string;
  priceGhs: number;
  qty: number;
};

export type CartState = {
  lines: CartLine[];
};

export type CartAction =
  | { type: "ADD_ITEM"; item: MenuItem }
  | { type: "SET_QTY"; id: string; qty: number }
  | { type: "REMOVE_LINE"; id: string }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; lines: CartLine[] };

const STORAGE_KEY = "order-it-cart";

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.lines.find((l) => l.id === action.item.id);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.id === action.item.id ? { ...l, qty: l.qty + 1 } : l,
          ),
        };
      }
      return {
        lines: [
          ...state.lines,
          {
            id: action.item.id,
            name: action.item.name,
            priceGhs: action.item.priceGhs,
            qty: 1,
          },
        ],
      };
    }
    case "SET_QTY": {
      const qty = Math.max(0, Math.floor(action.qty));
      if (qty === 0) {
        return { lines: state.lines.filter((l) => l.id !== action.id) };
      }
      return {
        lines: state.lines.map((l) =>
          l.id === action.id ? { ...l, qty } : l,
        ),
      };
    }
    case "REMOVE_LINE":
      return { lines: state.lines.filter((l) => l.id !== action.id) };
    case "CLEAR":
      return { lines: [] };
    case "HYDRATE":
      return { lines: action.lines };
    default:
      return state;
  }
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.priceGhs * l.qty, 0);
}

export function persistCart(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* ignore */
  }
}

export function readStoredCart(): CartLine[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return null;
    return parsed.filter(
      (row): row is CartLine =>
        typeof row === "object" &&
        row !== null &&
        typeof (row as CartLine).id === "string" &&
        typeof (row as CartLine).name === "string" &&
        typeof (row as CartLine).priceGhs === "number" &&
        typeof (row as CartLine).qty === "number",
    );
  } catch {
    return null;
  }
}
