import { create } from "zustand";
import type { MenuItem } from "../types";

type CartState = {
  cart: MenuItem[];
  addToCart: (menu: MenuItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()((set) => ({
  cart: [],

  // 담기
  addToCart: (menu) =>
    set((state) => ({
      cart: [...state.cart, menu],
    })),

  // 빼기
  removeFromCart: (index) =>
    set((state) => ({
      cart: state.cart.filter((_, i) => i !== index),
    })),

  // 비우기
  clearCart: () => set({ cart: [] }),
}));

export const selectCartCount = (state: CartState) =>
  state.cart.length;

export const selectCartTotal = (state: CartState) =>
  state.cart.reduce((sum, menu) => sum + menu.price, 0);
