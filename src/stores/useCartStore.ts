import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  isBottomSheetOpen: boolean;
  isCartDrawerOpen: boolean;
  selectedProduct: Product | null;
  addItem: (product: Product, size: string) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  setBottomSheetOpen: (open: boolean) => void;
  setCartDrawerOpen: (open: boolean) => void;
  setSelectedProduct: (product: Product | null) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isBottomSheetOpen: false,
      isCartDrawerOpen: false,
      selectedProduct: null,

      // ... existing methods ...
      addItem: (product, size) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => item.id === product.id && item.selectedSize === size
          );

          if (existingItemIndex !== -1) {
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex].quantity += 1;
            return { items: updatedItems, isCartDrawerOpen: true };
          }

          return {
            items: [...state.items, { ...product, selectedSize: size, quantity: 1 }],
            isCartDrawerOpen: true, // Auto-open cart when adding item
          };
        });
      },

      removeItem: (productId, size) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.id === productId && item.selectedSize === size)
          ),
        }));
      },

      updateQuantity: (productId, size, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId && item.selectedSize === size
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      setBottomSheetOpen: (open) => set({ isBottomSheetOpen: open }),

      setCartDrawerOpen: (open) => set({ isCartDrawerOpen: open }),

      setSelectedProduct: (product) => set({ selectedProduct: product }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

