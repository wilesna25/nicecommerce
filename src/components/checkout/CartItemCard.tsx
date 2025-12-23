"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/types";
import { useCartStore } from "@/stores/useCartStore";

interface CartItemCardProps {
  item: CartItem;
}

export function CartItemCard({ item }: CartItemCardProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-5 p-4 first:rounded-t-[32px] last:rounded-b-[32px] last:border-b-0 border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <div className="relative w-28 aspect-[3/4] rounded-[24px] overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm">
        <Image
          src={item.images[0]}
          alt={item.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
          sizes="112px"
        />
      </div>
      
      <div className="flex flex-col justify-between flex-grow py-2">
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-black text-gray-900 leading-tight uppercase tracking-tight">
              {item.name}
            </h3>
            <button 
              onClick={() => removeItem(item.id, item.selectedSize)}
              className="text-gray-300 p-1.5 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-2 py-0.5 rounded">Size {item.selectedSize}</span>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-4 bg-gray-100/50 rounded-2xl px-3 py-1.5 border border-gray-100">
            <button
              onClick={() => updateQuantity(item.id, item.selectedSize, Math.max(1, item.quantity - 1))}
              className="p-1 text-gray-400 hover:text-black transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
              className="p-1 text-gray-400 hover:text-black transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <p className="text-lg font-black tracking-tighter">${(item.price * item.quantity).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}

