import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { PRODUCTS } from '../data/products.js';

const CartContext = createContext(null);
const CART_KEY = 'novak-bag';

const lineKey = (id, size, color) => `${id}__${size}__${color}`;

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.id, action.size, action.color);
      const existing = state.find((l) => l.key === key);
      if (existing) {
        return state.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + 1, 9) } : l));
      }
      return [...state, { key, id: action.id, size: action.size, color: action.color, qty: 1 }];
    }
    case 'qty':
      return state
        .map((l) => (l.key === action.key ? { ...l, qty: Math.max(0, Math.min(action.qty, 9)) } : l))
        .filter((l) => l.qty > 0);
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function readStoredCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => PRODUCTS.some((p) => p.id === l.id)) : [];
  } catch (e) {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, readStoredCart);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch (e) { /* storage unavailable */ }
  }, [lines]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const detailed = useMemo(
    () => lines.map((l) => {
      const product = PRODUCTS.find((p) => p.id === l.id);
      const color = product.colors.find((c) => c.id === l.color) || product.colors[0];
      return { ...l, product, colorObj: color, total: product.price * l.qty };
    }),
    [lines]
  );

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = detailed.reduce((n, l) => n + l.total, 0);

  const addItem = useCallback((id, size, color) => {
    dispatch({ type: 'add', id, size, color });
    setToast({ id, size, color, at: Date.now() });
  }, []);

  const value = {
    lines: detailed, count, subtotal, isOpen, toast,
    addItem,
    setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
    removeItem: (key) => dispatch({ type: 'remove', key }),
    clear: () => dispatch({ type: 'clear' }),
    openCart: () => { setToast(null); setOpen(true); },
    closeCart: () => setOpen(false),
    dismissToast: () => setToast(null),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
