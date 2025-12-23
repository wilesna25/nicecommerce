"use client";

import Image from "next/image";
import { Plus, Bell, Clock } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/stores/useCartStore";
import { DropCountdown } from "./DropCountdown";
import { useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { setBottomSheetOpen, setSelectedProduct } = useCartStore();
  const [isReleased, setIsReleased] = useState(false);
  const [isNotified, setIsNotified] = useState(false);

  useEffect(() => {
    if (!product.releaseDate) {
      setIsReleased(true);
      return;
    }
    const target = product.releaseDate.seconds ? new Date(product.releaseDate.seconds * 1000) : new Date(product.releaseDate);
    setIsReleased(new Date() >= target);
  }, [product.releaseDate]);

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isReleased) {
      handleNotifyMe();
      return;
    }
    setSelectedProduct(product);
    setBottomSheetOpen(true);
  };

  const handleNotifyMe = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please sign in to join the waitlist ✨");
      return;
    }

    try {
      await addDoc(collection(db, "waitlist"), {
        productId: product.id,
        userId: user.uid,
        email: user.email,
        timestamp: serverTimestamp(),
      });
      setIsNotified(true);
      alert("You're on the list! We'll notify you as soon as it drops. ✨");
    } catch (err) {
      console.error("Waitlist error:", err);
    }
  };

  return (
    <div className="group relative flex flex-col gap-4">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-500">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 33vw"
          priority={priority}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
        />
        
        {/* Overlay for unreleased products */}
        {!isReleased && (
          <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
            <DropCountdown targetDate={product.releaseDate} onComplete={() => setIsReleased(true)} />
          </div>
        )}

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        
        <button
          onClick={handleAddClick}
          className={cn(
            "absolute bottom-4 right-4 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0",
            !isReleased ? "bg-black text-white" : "bg-white text-black"
          )}
        >
          {!isReleased ? (
            isNotified ? <Clock className="w-5 h-5" /> : <Bell className="w-5 h-5" />
          ) : (
            <Plus className="w-6 h-6" />
          )}
        </button>

        {!isReleased && (
          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full scale-90 origin-top-left font-black text-[10px] uppercase tracking-widest">
            Coming Soon
          </div>
        )}
        
        {isReleased && (
          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full scale-90 origin-top-left font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Quick Add
          </div>
        )}
      </div>

      <div className="flex flex-col px-2 space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-[13px] font-black text-gray-900 uppercase tracking-tight leading-tight max-w-[70%]">
            {product.name}
          </h3>
          <p className="text-sm font-black tracking-tighter">
            ${product.price.toLocaleString()}
          </p>
        </div>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          {product.category}
        </p>
      </div>
    </div>
  );
}

