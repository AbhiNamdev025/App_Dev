import { create } from "zustand";

// Simple store for cart
export const useCartStore = create((set, get) => ({
  cart: [],
  wishlist: [],
  user: null, // User State
  token: null, // Auth Token

  setUser: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null, cart: [], wishlist: [] }),

  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item._id === product._id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item._id !== productId),
    })),
  incrementQuantity: (productId) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item._id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    })),
  decrementQuantity: (productId) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item._id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    })),
  clearCart: () => set({ cart: [] }),
  toggleWishlist: (product) =>
    set((state) => {
      const exists = state.wishlist.find((item) => item._id === product._id);
      if (exists) {
        return {
          wishlist: state.wishlist.filter((item) => item._id !== product._id),
        };
      }
      return { wishlist: [...state.wishlist, product] };
    }),
}));
