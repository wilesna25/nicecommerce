"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { motion } from "framer-motion";

export default function SuccessPage() {
  const { clearCart } = useCartStore();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center space-y-8"
      >
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-black uppercase tracking-tighter">Payment Successful ✨</h1>
          <p className="text-gray-500">
            Thank you for your purchase! Your order is being processed and will be shipped soon.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-[32px] text-left">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">What's next?</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm">
              <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</div>
              <span>You will receive a confirmation email shortly.</span>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</div>
              <span>Our personal shopper is already packing your items.</span>
            </li>
          </ul>
        </div>

        <Link
          href="/"
          className="w-full h-16 bg-black text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          Back to Store <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </main>
  );
}

