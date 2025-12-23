"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { SizeBottomSheet } from "@/components/product/SizeBottomSheet";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingCartButton } from "@/components/layout/FloatingCartButton";
import { ChatWidget } from "@/components/ui/ChatWidget";
import { useChatStore } from "@/stores/useChatStore";
import { Product } from "@/types";
import { useEffect } from "react";
import { motion } from "framer-motion";

// ... MOCK_PRODUCTS definition stays the same ...
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic Boxy Tee",
    description: "Premium cotton heavyweight tee with a boxy fit.",
    price: 45,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop"],
    category: "T-Shirts",
    sizes: { S: 10, M: 5, L: 0, XL: 2 },
    material: "100% Organic Heavyweight Cotton",
    occasions_of_use: ["Casual Streetwear", "Office Casual", "Minimalist Layering"],
    size_guide: { S: "90cm chest", M: "100cm chest", L: "110cm chest", XL: "120cm chest" },
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Wide Leg Denim",
    description: "Vintage wash wide leg denim jeans.",
    price: 120,
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop"],
    category: "Pants",
    sizes: { "30": 4, "32": 8, "34": 3 },
    material: "14oz Japanese Selvedge Denim",
    occasions_of_use: ["Evening Out", "Art Gallery Visit", "Weekend Brunch"],
    size_guide: { "30": "76cm waist", "32": "81cm waist", "34": "86cm waist" },
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Minimalist Hoodie",
    description: "Soft fleece hoodie with a clean aesthetic.",
    price: 85,
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop"],
    category: "Outerwear",
    sizes: { S: 2, M: 12, L: 15, XL: 8 },
    material: "Heavyweight French Terry Fleece",
    occasions_of_use: ["Lounge Wear", "Travel", "Outdoor Exercise"],
    size_guide: { S: "Relaxed fit", M: "Oversized fit", L: "Standard fit" },
    createdAt: new Date(),
  },
  {
    id: "4",
    name: "Canvas Tote Bag",
    description: "Durable canvas tote for daily essentials.",
    price: 30,
    images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop"],
    category: "Accessories",
    sizes: { OS: 50 },
    material: "12oz Recycled Cotton Canvas",
    occasions_of_use: ["Grocery Shopping", "Beach Day", "Everyday Carry"],
    size_guide: { OS: "40cm x 35cm x 10cm" },
    createdAt: new Date(),
  },
];

export default function Home() {
  const { setCurrentProduct } = useChatStore();

  useEffect(() => {
    setCurrentProduct(MOCK_PRODUCTS[0]);
  }, [setCurrentProduct]);

  return (
    <main className="min-h-screen bg-[#FDFDFD] pb-32 overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-2xl px-6 py-5 flex justify-between items-center border-b border-gray-100/50">
        <h1 className="text-2xl font-black tracking-tighter uppercase italic">NiceCommerce</h1>
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold">EN</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 pt-12 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full scale-90 -ml-1">
            <span className="text-[10px] font-black uppercase tracking-widest">New Drop</span>
          </div>
          <h2 className="text-6xl font-black leading-[0.9] tracking-tighter uppercase italic">
            Elegance <br /> In Motion
          </h2>
          <p className="text-gray-400 text-sm max-w-[260px] leading-relaxed font-medium">
            Discover our curated collection of minimalist essentials for the modern wardrobe.
          </p>
        </motion.div>
      </section>

      {/* Categories Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto px-6 pb-4 no-scrollbar">
        {["All", "T-Shirts", "Pants", "Outerwear", "Accessories"].map((cat, i) => (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            key={cat}
            className={`whitespace-nowrap px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
              i === 0 ? "bg-black text-white shadow-lg shadow-black/10" : "bg-white text-gray-400 border border-gray-100"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Product Grid */}
      <ProductGrid products={MOCK_PRODUCTS} />

      {/* Seasonal Promo */}
      <section className="px-6 py-12">
        <div className="relative h-64 bg-black rounded-[40px] overflow-hidden p-8 flex flex-col justify-end">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl" />
          <h3 className="text-white text-3xl font-black tracking-tighter uppercase italic leading-none mb-2">
            Personal <br /> Shopping ✨
          </h3>
          <p className="text-gray-400 text-xs font-medium mb-6">Let our AI expert find your perfect fit.</p>
          <button className="w-fit px-6 py-3 bg-white text-black rounded-2xl text-xs font-black uppercase tracking-widest active:scale-95 transition-all">
            Try Now
          </button>
        </div>
      </section>

      {/* Components */}
      <SizeBottomSheet />
      <CartDrawer />
      <FloatingCartButton />
      <ChatWidget />
      <BottomNav />
    </main>
  );
}
