"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { CartItemCard } from "@/components/checkout/CartItemCard";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CartDrawer() {
  const { isCartDrawerOpen, setCartDrawerOpen, items, getTotalPrice, getTotalItems } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 z-[80] backdrop-blur-[2px]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl rounded-t-[48px] z-[90] flex flex-col max-h-[90vh] md:max-w-md md:mx-auto shadow-[0_-20px_50px_rgba(0,0,0,0.1)] border-t border-white/20"
          >
            {/* Drag Handle */}
            <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mt-4 mb-2" />

            {/* Header */}
            <div className="flex justify-between items-center px-8 pt-4 pb-6">
              <div className="flex flex-col">
                <h2 className="text-2xl font-black uppercase tracking-tighter italic">Your Bag</h2>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  {totalItems} items selected
                </span>
              </div>
              <button 
                onClick={() => setCartDrawerOpen(false)} 
                className="w-10 h-10 bg-gray-50 flex items-center justify-center rounded-full transition-all active:scale-90"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-grow overflow-y-auto px-6 py-2 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-[32px] flex items-center justify-center mb-6">
                    <ShoppingBag className="w-10 h-10 text-gray-200" />
                  </div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Your bag is empty</p>
                </div>
              ) : (
                <div className="flex flex-col space-y-2">
                  {items.map((item) => (
                    <CartItemCard key={`${item.id}-${item.selectedSize}`} item={item} />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-8 bg-white border-t border-gray-50 pb-12 space-y-6">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</span>
                  <span className="text-3xl font-black tracking-tighter italic">${totalPrice.toLocaleString()}</span>
                </div>
                
                <Link
                  href="/cart"
                  onClick={() => setCartDrawerOpen(false)}
                  className="w-full h-16 bg-black text-white rounded-[24px] flex items-center justify-center gap-3 font-bold text-lg active:scale-[0.98] transition-all shadow-xl shadow-black/10"
                >
                  Checkout Process
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
