import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id?: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  category?: string;
}

interface CartStore {
  items: CartItem[];
  isHydrated: boolean;

  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (name: string) => void;
  increaseQty: (name: string) => void;
  decreaseQty: (name: string) => void;
  clearCart: () => void;
  setHydrated: (state: boolean) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isHydrated: false,

      setHydrated: (state) => set({ isHydrated: state }),

      addToCart: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.name === item.name);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity: 1 }] };
        }),

      removeFromCart: (name) =>
        set((state) => ({
          items: state.items.filter((item) => item.name !== name),
        })),

      increaseQty: (name) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.name === name ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      decreaseQty: (name) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.name === name ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'eshop-cart',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
