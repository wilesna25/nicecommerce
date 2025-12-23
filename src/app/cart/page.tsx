"use client";

import Link from "next/link";
import { ChevronLeft, ShoppingBag, ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { CartItemCard } from "@/components/checkout/CartItemCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { items, getTotalPrice, getTotalItems } = useCartStore();
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <main className="min-h-screen bg-[#FDFDFD] pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl px-6 py-5 flex items-center justify-between border-b border-gray-100/50">
        <Link href="/" className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="font-black text-xl tracking-tighter uppercase italic">My Bag</h1>
        <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
          {totalItems}
        </div>
      </header>

      <div className="px-6 py-8 max-w-2xl mx-auto">
        {items.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-24 h-24 bg-gray-50 rounded-[40px] flex items-center justify-center mb-8 rotate-12">
              <ShoppingBag className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-3xl font-black mb-4 tracking-tighter uppercase">Your bag is empty</h2>
            <p className="text-gray-500 mb-10 max-w-[280px] leading-relaxed">
              Looks like you haven't added anything to your bag yet. ✨ Let's fix that.
            </p>
            <Link 
              href="/"
              className="px-10 py-5 bg-black text-white rounded-[24px] font-bold active:scale-95 transition-all shadow-xl shadow-black/10 hover:shadow-black/20"
            >
              Start Exploring
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between items-end mb-2">
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">Items ({totalItems})</h2>
              </div>
              <div className="bg-white rounded-[40px] p-2 shadow-sm border border-gray-100/50">
                <AnimatePresence mode="popLayout">
                  {items.map((item, idx) => (
                    <motion.div
                      key={`${item.id}-${item.selectedSize}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <CartItemCard item={item} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Total Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100/50 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-medium">Subtotal</span>
                    <span className="font-bold text-gray-900">${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-medium flex items-center gap-2">
                      Shipping <Truck className="w-4 h-4" />
                    </span>
                    <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest bg-green-50 px-3 py-1 rounded-full">Free</span>
                  </div>
                </div>

                <div className="h-px bg-gray-50 w-full" />

                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Amount</span>
                    <p className="text-3xl font-black tracking-tighter">${totalPrice.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1">Secure Payment</span>
                    <div className="flex gap-1 justify-end">
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 py-2 bg-gray-50 rounded-2xl flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-lg">✨</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-tight">
                  Our personal shopper is ready to assist you if you have any questions before checkout!
                </p>
              </div>

              <Link
                href="/checkout"
                className="group relative w-full h-20 bg-black text-white rounded-[30px] flex items-center justify-center font-bold text-xl active:scale-[0.98] transition-all overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-3">
                  Proceed to Checkout <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <p className="text-center text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
                Taxes included • 30-day returns
              </p>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}

