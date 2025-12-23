"use client";

import { useCartStore } from "@/stores/useCartStore";
import { ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function FloatingCartButton() {
  const { getTotalItems, setCartDrawerOpen } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = mounted ? getTotalItems() : 0;

  return (
    <AnimatePresence>
      {mounted && totalItems > 0 && (
        <motion.div
          initial={{ scale: 0, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0, y: 20, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-28 right-6 z-40"
        >
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="group relative w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 active:shadow-inner transition-all"
          >
            {/* Animated Ring */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3] 
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-black/5 rounded-full"
            />
            
            <ShoppingBag className="w-7 h-7 text-black relative z-10 transition-transform group-hover:rotate-12" />
            
            {/* Counter Badge */}
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white shadow-sm z-20">
              {totalItems}
            </span>

            {/* Subtle Rotating Border */}
            <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
              <circle
                cx="32"
                cy="32"
                r="30"
                stroke="currentColor"
                strokeWidth="1"
                fill="transparent"
                className="text-gray-100"
              />
              <motion.circle
                cx="32"
                cy="32"
                r="30"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray="188.4"
                initial={{ strokeDashoffset: 188.4 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-black/10"
              />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
