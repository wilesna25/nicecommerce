"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SizeBottomSheet() {
  const { 
    isBottomSheetOpen, 
    setBottomSheetOpen, 
    selectedProduct, 
    setSelectedProduct,
    addItem 
  } = useCartStore();
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const handleClose = () => {
    setBottomSheetOpen(false);
    setSelectedSize(null);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  const handleConfirm = () => {
    if (selectedProduct && selectedSize) {
      addItem(selectedProduct, selectedSize);
      handleClose();
    }
  };

  if (!selectedProduct) return null;

  return (
    <AnimatePresence>
      {isBottomSheetOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-[2px]"
          />
          
          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-[70] px-6 pt-8 pb-10 md:max-w-md md:mx-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Select Size</h2>
              <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 mb-8">
              {Object.entries(selectedProduct.sizes).map(([size, stock]) => {
                const isOutOfStock = stock === 0;
                return (
                  <button
                    key={size}
                    disabled={isOutOfStock}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "h-12 border-2 rounded-xl flex items-center justify-center text-sm font-bold transition-all",
                      isOutOfStock ? "bg-gray-50 border-gray-100 text-gray-300 line-through" :
                      selectedSize === size 
                        ? "border-black bg-black text-white" 
                        : "border-gray-100 bg-white text-black hover:border-gray-300"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleConfirm}
              disabled={!selectedSize}
              className="w-full h-14 bg-black text-white rounded-2xl font-bold text-lg disabled:bg-gray-200 disabled:text-gray-400 active:scale-[0.98] transition-all"
            >
              Add to Bag
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

